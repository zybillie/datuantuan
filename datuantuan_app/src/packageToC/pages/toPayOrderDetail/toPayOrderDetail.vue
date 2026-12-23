<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" :title="isClosed ? '已关闭' : '待支付'"></el>
            <v class="g8c" v-if="fetchSuccess">
                <v class="cg8">
                    <v class="awl">
                        <v class="am6">{{ isClosed ? '已关闭' : '待支付' }}</v>
                        <v class="g8d" v-if="!isClosed">
                            请在
                            <v class="time-counter">
                                <cx @end="autoCloseOrder" :endTime="orderInfo.payTimeout" externalClass="kd"></cx>
                            </v>
                            内完成支付
                        </v>
                    </v>
                    <v class="awm">
                        <v :class="'cob ' + (isClosed ? '' : 'g8e') + ' '"></v>
                    </v>
                </v>
                <v class="bf4"></v>
                <r6 :canRemark="false" :messageInfo="messageInfo" :orderInfo="orderInfo"></r6>
                <v class="bf4"></v>
                <r7 :orderInfo="orderInfo" :showCall="false"></r7>
                <v class="bf4"></v>
                <block v-if="orderInfo.applicationInfoList && orderInfo.applicationInfoList.length > 0">
                    <v class="btk">
                        <gt :applicationInfoList="orderInfo.applicationInfoList"></gt>
                    </v>
                    <v class="bf4"></v>
                </block>
                <vp
                    :localServiceInfo="orderInfo.localServiceInfo"
                    splitLineColor="#f5f5f5"
                    splitLinePosition="bottom"
                    v-if="orderInfo.displayType === DISPLAY_TYPE.localLifeServer && orderInfo.localServiceInfo"
                ></vp>
                <vn @sync="syncUserInfo" :orderInfo="orderInfo"></vn>
                <v class="bf4"></v>
                <block v-if="customPaymentList && customPaymentList.length > 0">
                    <f2 @change="bN" :paymentList="customPaymentList" :trackingInfo="tracking"></f2>
                    <v class="bf4"></v>
                </block>
                <v @tap.native.stop.prevent="handleCloseOrder" class="fp">
                    <e @onImpr="closeOrderBtnImpr" observerClass="ca2"></e>
                    <v class="close-text">关闭订单</v>
                </v>
                <v class="bf4"></v>
                <v class="fe">
                    <v :class="'d_w ' + (isClosed ? 'a3h' : '')">
                        <v @tap.native.stop.prevent="handleSubmit" class="eyx">
                            <v class="al2">￥{{ orderInfo.orderAmountStr }}</v>
                            <v class="g8f">立即支付</v>
                        </v>
                    </v>
                    <t></t>
                </v>
                <v class="a4-"></v>
            </v>
            <t></t>
            <an id="_wxModal"></an>
            <c1 @close="aV" @confirm="handleSelectReason" :show="orderCloseReasonPanelVisible"></c1>
            <c @close="hideBackDialog" closeType="inner" :showClose="false" v-if="backDialogVisible">
                <v class="g8g">
                    <v class="t">本订单尚未支付，是否要保留订单?</v>
                    <v class="lq">您可稍后返回快团团完成支付</v>
                    <v @tap.native.stop.prevent="holdOrderAndBack" class="btn g8h">保留订单并退出</v>
                    <v @tap.native.stop.prevent="closeOrderAndBack" class="btn fp">关闭订单</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var r = require('../../../c');
var a = require('../../$/a5');
require('../../../n/bh/a');
var t = require('../../$/u');
var n = require('../../$/lh');
var o = require('../../$/lf');
var i = require('../../c');
var s = require('../../$/hg');
var d = require('../../$/je');
var c = {
    closeOrderBtn: 4965739,
    goPayBtn: 4965738,
    closeOrderReason: 4965817,
    customPaymentSelector: 5169744,
    customFriendPayBtn: 5169748,
    customWechatPayBtn: 5169746
};
(0, a.p)({
    pageProperties: i.al,
    mixins: [r.gp, t.a],
    pageNumber: 1,
    data: {
        orderInfo: {},
        orderSn: '',
        fetchSuccess: false,
        $gray: {},
        isClosed: false,
        backDialogVisible: false,
        needPaySecurityNotice: false,
        tracking: c,
        DISPLAY_TYPE: r.bG
    },
    onLoad() {},
    onShow() {},
    onSignIn: (0, r._)(function () {
        var that = this;
        var a = that.$query.order_sn;
        that.orderSn = a;
        that.setData({
            orderSn: a
        });
        return (0, r.a8)(that.loadOrderInfo());
    }),
    onUnload() {},
    initPaySecurityNotice: (0, r._)(function (a) {
        var that = this;
        return (0, r.f)(
            that
                .$baseRequest(
                    e(
                        e({}, d.c),
                        {},
                        {
                            data: {
                                activityNo: a
                            }
                        }
                    )
                )
                .catch((e) => {}),
            function (e) {
                if (e && e.result && false === e.result.hasOrderBefore) {
                    that.setData({
                        needPaySecurityNotice: true
                    });
                }
            }
        );
    }),
    loadOrderInfo: (0, r._)(function () {
        var that = this;
        var { $scene: t = '' } = getApp();
        return (0, r.f)(
            that
                .$baseRequest(
                    e(
                        e({}, i.am),
                        {},
                        {
                            noDataLog: true,
                            data: {
                                parent_order_sn: that.orderSn,
                                source_scene: t
                            }
                        }
                    )
                )
                .catch((e) => ({})),
            function (e) {
                var t = (0, r.k)(e, 'result.order');
                var n = (0, r.k)(e, 'result.payMethodInfo.payMethodList') || [];
                if (t) {
                    that.setData(
                        {
                            fetchSuccess: true,
                            orderInfo: (0, r.ec)(t)
                        },
                        (0, r._)(function () {
                            return (0, r.f)(that.initPaySecurityNotice(t.activityNo), function () {
                                that.handleAfterLoadOrder();
                            });
                        })
                    );
                    if (n) {
                        that.bP(n);
                    }
                } else {
                    that.handleErrorOrder();
                }
            }
        );
    }),
    handleAfterLoadOrder() {
        if (this.$query.pull_up_pay) {
            setTimeout(() => {
                this.doPay();
            }, 0);
        }
    },
    handleErrorOrder() {
        (0, r.h)({
            title: '订单已关闭'
        });
        var e = getCurrentPages() || [];
        e.pop();
        if (e.length > 0) {
            (0, r.dy)();
        } else {
            (0, r.dz)({
                url: r.L.complexOrderList,
                params: {
                    page_type: 'c'
                }
            });
        }
    },
    handleSubmit() {
        this.$click({
            page_el_sn: c.goPayBtn,
            extParams: e({}, this.getPayTrackingInfo())
        });
        this.doPay();
    },
    doPay: (0, r._)(function () {
        var e = false;
        var that = this;
        var { orderSn: t, orderInfo: i, isClosed: d, needPaySecurityNotice: c } = that;
        if (!d && !that.paying) {
            return (0, r.d)(
                function () {
                    if (c) {
                        that.setData({
                            needPaySecurityNotice: false
                        });
                        return (0, r.f)(
                            that.$showModal({
                                content: '支付后资金将进入对方账户，请确认对方信息后支付',
                                cancelText: '取消',
                                confirmText: '去支付',
                                isInPage: true
                            }),
                            function (r) {
                                r.confirm || (e = true);
                            }
                        );
                    }
                },
                function (d) {
                    var c = false;
                    return e
                        ? d
                        : (0, r.d)(
                              function () {
                                  if (i.hasCombinedPayment) {
                                      return (0, r.f)(
                                          that.$showModal({
                                              content: '该订单的关联订单会一并支付',
                                              cancelText: '取消',
                                              confirmText: '确认',
                                              isInPage: true
                                          }),
                                          function (e) {
                                              e.confirm || (c = true);
                                          }
                                      );
                                  }
                              },
                              function (e) {
                                  var d = false;
                                  if (c) {
                                      return e;
                                  }
                                  that.paying = true;
                                  var { payMethod: u, appId: l } = that.selectedPaymentInfo || {};
                                  return (0, r.d)(
                                      function () {
                                          if (u === s.P.FRIEND_PAY) {
                                              return (0, r.f)(
                                                  new o.F({
                                                      orderSn: t
                                                  }).forwardInviteFriendPay(r.dz),
                                                  function () {
                                                      that.paying = false;
                                                      d = true;
                                                  }
                                              );
                                          }
                                      },
                                      function (e) {
                                          if (d) {
                                              return e;
                                          }
                                          var o = new n.W({
                                              orderSn: i.paySn,
                                              createType: i.createOrderType,
                                              useNewPay: true,
                                              appId: l
                                          });
                                          return (0, r.G)(
                                              (0, r.o)(
                                                  function () {
                                                      return (0, r.f)(o.start(), function () {
                                                          that.paying = false;
                                                          i.gamePlaySn
                                                              ? that.forwardGroupDetail()
                                                              : setTimeout(() => {
                                                                    (0, r.dz)({
                                                                        url: r.L.orderDetail,
                                                                        params: {
                                                                            order_sn: t
                                                                        }
                                                                    });
                                                                }, 300);
                                                          r.J.trigger('payResult', {
                                                              result: true
                                                          });
                                                      });
                                                  },
                                                  function () {
                                                      that.paying = false;
                                                  }
                                              )
                                          );
                                      }
                                  );
                              }
                          );
                }
            );
        }
    }),
    handleSelectReason(e) {
        var { reason: a } = (0, r.g)(e);
        this.doCloseOrder(a);
        this.aV();
    },
    doCloseOrder: (0, r._)(function (e) {
        if (void 0 === e) {
            e = {};
        }
        var that = this;
        var { orderSn: t } = that;
        return (0, r.f)(that._aW(t), function (r) {
            if (r) {
                that.autoCloseOrder();
                var t = {
                    reason_type: e.id || 0,
                    reason_desc: e.desc || ''
                };
                that.$click({
                    page_el_sn: c.closeOrderReason,
                    extParams: t
                });
            }
        });
    }),
    handleCloseOrder() {
        var { isClosed: e } = this;
        e ||
            (this.$click({
                page_el_sn: c.closeOrderBtn
            }),
            this.aU());
    },
    autoCloseOrder() {
        this.setData({
            isClosed: true
        });
    },
    syncUserInfo(e) {
        var { userInfo: a } = (0, r.g)(e);
        if (a && a.avatar) {
            var { orderInfo: t } = this;
            t.avatar = a.avatar;
            t.nickName = a.nickName;
            this.setData({
                orderInfo: t
            });
        }
    },
    handleBack() {
        var { isClosed: e } = this;
        e
            ? (0, r.dy)()
            : this.setData({
                  backDialogVisible: true
              });
    },
    holdOrderAndBack() {
        this.hideBackDialog();
        (0, r.dy)();
    },
    closeOrderAndBack: (0, r._)(function () {
        var that = this;
        return (0, r.f)(that.doCloseOrder(), function () {
            that.hideBackDialog();
            setTimeout(() => {
                (0, r.dy)();
            }, 300);
        });
    }),
    hideBackDialog() {
        this.setData({
            backDialogVisible: false
        });
    },
    closeOrderBtnImpr() {
        this.$impr({
            page_el_sn: c.closeOrderBtn
        });
    },
    forwardGroupDetail() {
        var { orderInfo: e } = this;
        var a = (0, r.k)(e, 'subOrderList.0') || {};
        (0, r.O)({
            url: r.L.groupBuyDetail,
            params: {
                order_group_sn: e.gamePlaySn,
                order_sn: this.orderSn,
                collection_activity_no: e.activityNo,
                target_goods_ids: a && a.goodsId,
                sku_id: a && a.skuId
            }
        });
    }
});
</script>
<style>
.g8c {
    line-height: 1;
}
.g8c,
.g8c .bf4 {
    background-color: #f5f5f5;
}
.g8c .bf4 {
    height: 24rpx;
}
.g8c .cg8 {
    align-items: center;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    padding: 0 36rpx;
}
.g8c .cg8 .awl {
    padding-left: 10rpx;
}
.g8c .cg8 .awl .am6 {
    font-size: 48rpx;
    font-weight: 700;
    line-height: 48rpx;
}
.g8c .cg8 .awl .g8d {
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 24rpx;
}
.g8c .cg8 .awl .g8d .kd {
    color: #ff6722;
    font-weight: 700;
}
.g8c .cg8 .awm .cob {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0611.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 200rpx;
    width: 200rpx;
}
.g8c .cg8 .awm .g8e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a54b.png.slim.png');
}
.g8c .btk {
    padding: 32rpx;
}
.g8c .btk,
.g8c .fp {
    background-color: #fff;
}
.g8c .fp {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
    position: relative;
}
.g8c .fp .ca2 {
    height: 80rpx !important;
    left: 0;
    position: absolute;
    top: 0;
    width: 1px !important;
}
.g8c .fe {
    background-color: #fff;
    bottom: 0;
    color: #58595b;
    left: 0;
    position: fixed;
    right: 0;
}
.g8c .fe .d_w {
    display: flex;
    height: 108rpx;
}
.g8c .fe .d_w.a3h {
    opacity: 0.3;
}
.g8c .fe .d_w .eyx {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: center;
}
.g8c .fe .d_w .eyx .al2 {
    font-family: ktt-number;
    font-size: 36rpx;
    font-weight: 700;
}
.g8c .fe .d_w .eyx .g8f {
    font-size: 34rpx;
    margin-top: 4rpx;
}
.g8c .a4- {
    height: 108rpx;
}
.g8g {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    line-height: 1;
    padding: 32rpx 32rpx 48rpx;
    width: 580rpx;
}
.g8g .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-top: 16rpx;
    text-align: center;
    width: 400rpx;
}
.g8g .lq {
    color: #58595b;
    font-size: 30rpx;
    margin-top: 20rpx;
}
.g8g .btn {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
.g8g .g8h {
    margin-top: 40rpx;
}
.g8g .fp {
    margin-top: 24rpx;
}
</style>
