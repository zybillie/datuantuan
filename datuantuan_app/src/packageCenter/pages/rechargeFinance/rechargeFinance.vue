<template>
    <view>
        <r style="display: contents">
            <el usePlace title="支付"></el>
            <v class="c35">
                <v class="dbd">{{ chargeTips }}</v>
                <v class="gk">
                    <v class="bfw">支付金额</v>
                    <v class="g5">
                        <text class="gp">￥</text>
                        <input
                            @input="changeAmount"
                            :class="'ep ' + (amount ? 'clv' : '')"
                            :disabled="!!refundChargeInfo"
                            placeholder="请输入"
                            placeholderClass="aam"
                            type="digit"
                            :value="amount"
                        />
                    </v>
                    <v class="c8o">
                        <text class="cw-">需要支付手续费{{ chargeAmountYuan }}元</text>
                    </v>
                </v>
                <v @tap.native="submitAmount" class="lf">{{ chargeBtnText }}</v>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var n = require('../../../c');
var e = require('../../$/a5');
var a = require('../../c');
var r = require('../../$/i9');
(0, e.p)({
    pageProperties: a.cA,
    data: {
        amount: '',
        allAmount: 0,
        allAmountYuan: '0',
        chargeAmount: 0,
        chargeAmountYuan: '0',
        ticket: '',
        refundChargeInfo: null,
        chargeTips: '需等支付资金到账后，手动进行订单退款',
        chargeBtnText: '确定'
    },
    onLoad: (0, n._)(function () {
        var that = this;
        var { use_ticket: e } = that.$query;
        return (0, n.d)(
            function () {
                if (e) {
                    return (0, n.a8)(that.getTicket());
                }
            },
            function () {
                that.submitAmount = (0, n.t)(that.submitAmount, 1000);
                that.$eventChannel.once('chargeMoneyForRefund', (n) => {
                    var { refundChargeInfo: e } = n;
                    var { amount: a, service_fee_amount: r, chargeTips: u, chargeBtnText: i } = e || {};
                    var o = {
                        refundChargeInfo: e,
                        amount: a ? a / 100 : '',
                        chargeAmountYuan: r ? r / 100 : '',
                        allAmount: Math.ceil(a / 0.994)
                    };
                    if (u) {
                        o.chargeTips = u;
                    }
                    if (i) {
                        o.chargeBtnText = i;
                    }
                    that.setData(o);
                });
            }
        );
    }),
    getTicket: (0, n._)(function () {
        var that = this;
        that.$showLoading();
        return (0, n.G)(
            (0, n.o)(
                function () {
                    return (0, n.f)(that.$baseRequest(t({}, a.cB)), function (t) {
                        that.$hideLoading();
                        if (t && t.result) {
                            that.setData({
                                ticket: t.result
                            });
                        }
                    });
                },
                function () {
                    that.$hideLoading();
                }
            )
        );
    }),
    changeAmount(t) {
        var n = t.detail.value;
        this.setData(
            {
                amount: n
            },
            () => {
                this.computedAmount(n);
            }
        );
    },
    clearAmount() {
        this.setData({
            amount: '',
            allAmount: 0,
            allAmountYuan: '0',
            chargeAmount: 0,
            chargeAmountYuan: '0'
        });
    },
    submitAmount: (0, n._)(function () {
        var that = this;
        var { amount: r, allAmount: u, ticket: i, refundChargeInfo: o } = that;
        var c = '';
        if (!that.isComputing) {
            var s = Math.round(100 * parseFloat(r, 10)) || 0;
            /^\d+(\.\d{1,2})?$/.test(r) ? (s > 5000000 ? (c = '支付金额不能大于5万') : (s < 1 || u < 1) && (c = '支付金额不能小于1分')) : (c = '请输入正确金额');
            if (c)
                (0, n.h)({
                    title: c,
                    icon: 'none'
                });
            else if (!that.submiting) {
                that.submiting = true;
                that.$showLoading();
                var m = null;
                return (0, n.d)(
                    function () {
                        if (!o) {
                            return (0, n.f)(
                                (0, n.b)(
                                    t(
                                        t({}, a.cC),
                                        {},
                                        {
                                            data: {
                                                ticket: i,
                                                top_up_amount: that.allAmount,
                                                page_sn: that.pageProperties.page_sn || ''
                                            }
                                        }
                                    )
                                ).catch((t) => {
                                    var e = t.errorMsg || '充值失败，请稍后重试';
                                    (0, n.h)({
                                        title: e,
                                        icon: 'none'
                                    });
                                    return t;
                                }),
                                function (t) {
                                    m = (t.result || {}).topUpOrderSn;
                                }
                            );
                        }
                        m = (0, n.k)(o, 'top_up_order_sn');
                    },
                    function () {
                        return m
                            ? (0, n.f)(
                                  that
                                      .prepay({
                                          orderSn: m
                                      })
                                      .catch((t) => {}),
                                  function (a) {
                                      if (!(a = a || false)) {
                                          that.$hideLoading();
                                          (0, n.h)({
                                              title: '预支付失败，请重试',
                                              icon: 'none'
                                          });
                                          return void (that.submiting = false);
                                      }
                                      uni.requestPayment(
                                          t(
                                              t({}, a),
                                              {},
                                              {
                                                  success: (t) => {
                                                      that.$hideLoading();
                                                      that.submiting = false;
                                                      (0, n.dy)(
                                                          o
                                                              ? {
                                                                    delta: 2
                                                                }
                                                              : {}
                                                      );
                                                  },
                                                  fail: (t) => {
                                                      that.$hideLoading();
                                                      that.submiting = false;
                                                      (0, n.aJ)({
                                                          name: 'requestPayment fail',
                                                          msg: JSON.stringify(t)
                                                      });
                                                  }
                                              }
                                          )
                                      );
                                  }
                              )
                            : (that.$hideLoading(), void (that.submiting = false));
                    }
                );
            }
        }
    }),
    prepay: (0, n._)(function (t) {
        var e;
        var { orderSn: a } = t;
        return (0, n.n)(
            (0, n.o)(
                function () {
                    return (0, n.f)(
                        (0, n.b)({
                            url: r.p.url,
                            method: r.p.method,
                            params: {
                                pay_app_id: n.aC.newPayAppId,
                                order_sn: a,
                                parent_order_sn: a,
                                version: 3
                            }
                        }),
                        function (t) {
                            t.timeStamp = t.timeStamp + '';
                            e = t;
                        }
                    );
                },
                function () {
                    return (0, n.a8)((0, n.cP)(1000));
                }
            ),
            function () {
                return e;
            }
        );
    }),
    computedAmount(t) {
        if (/^\d+(\.\d{1,2})?$/.test(t)) {
            var e = Math.round(100 * parseFloat(t, 10)) || 0;
            if (e && !(e <= 0)) {
                var a;
                var r;
                this.isComputing = true;
                r = (a = Math.ceil(e / 0.994)) - e;
                var u = n.N.price(a, 100);
                var i = n.N.price(r, 100);
                this.setData(
                    {
                        allAmount: a,
                        chargeAmount: r,
                        allAmountYuan: u,
                        chargeAmountYuan: i
                    },
                    () => {
                        this.isComputing = false;
                    }
                );
            }
        }
    }
});
</script>
<style>
page {
    background: #f5f5f5;
}
v,
view {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
.c35 {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.c35 .dbd {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 70rpx;
    padding-left: 24rpx;
    width: 100vw;
}
.c35 .gk {
    background: #fff;
    width: 100%;
}
.c35 .gk .bfw {
    color: #151516;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 96rpx;
    padding: 0 32rpx;
}
.c35 .gk .g5 {
    align-items: center;
    display: flex;
    height: 128rpx;
    padding: 0 32rpx;
    position: relative;
}
.c35 .gk .g5 .gp {
    font-weight: 700;
}
.c35 .gk .g5 .ep,
.c35 .gk .g5 .gp {
    color: #151516;
    font-size: 72rpx;
    line-height: 128rpx;
}
.c35 .gk .g5 .ep {
    height: 128rpx;
    margin-left: 16rpx;
    width: 500rpx;
}
.c35 .gk .g5 .ep.clv {
    font-weight: 700;
}
.c35 .gk .c8o {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 26rpx;
    height: 96rpx;
    padding: 0 32rpx;
}
.c35 .gk .c8o .cw- {
    color: #58505b;
}
.c35 .lf {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 32rpx;
    width: 702rpx;
}
.aam {
    color: #9c9c9c;
    font-size: 72rpx;
    font-weight: 400;
}
</style>
