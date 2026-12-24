<template>
    <view>
        <r style="display: contents">
            <el :showHeader="codeDisabled" :showHomeTip="false" title="付款" :usePlace="!codeDisabled"></el>
            <v class="fqs" v-if="codeDisabled">
                <v class="fqt"></v>
                <v class="fqu">
                    <text>抱歉，该收款码已被停用</text>
                    <text>请咨询店长如何支付</text>
                </v>
                <v @tap.native.stop.prevent="forwardCaptain" class="fqv">去看更多好货</v>
            </v>
            <block v-else>
                <v class="bjo">
                    <v class="fqm">
                        <v class="ahj">
                            <v class="dl">付款给商家</v>
                            <v class="j2">
                                <text>{{ captainInfo.nickName }}</text>
                                <text v-if="codeDetail">（{{ codeDetail.codeName }}）</text>
                            </v>
                        </v>
                        <image class="a9k" :src="captainInfo.avatar"></image>
                    </v>
                    <v class="dh">
                        <v class="dl">金额</v>
                        <v class="g5">
                            <v class="di">¥</v>
                            <v class="fqn" v-if="paymentAmount">
                                <v class="dj">{{ paymentAmount }}</v>
                                <v class="h9"></v>
                            </v>
                            <v class="fqn" v-else>
                                <v class="h9"></v>
                            </v>
                        </v>
                        <v class="fqp" v-if="overLimit">单笔最多支付金额{{ limitAmount }}元</v>
                    </v>
                </v>
                <v class="fqq">
                    <v class="ezy" v-if="remark">{{ remark }}</v>
                    <v @tap.native.stop.prevent="handleRemark" class="fqr">{{ remark ? '修改' : '添加备注' }}</v>
                </v>
                <q4 @clearValue="clearValue" @setValue="setValue" @submit="payAmount" :canClick="canPay" :hasLogin="hasLogin"></q4>
            </block>
            <ct @close="closeRemarkDialog" @submit="submitRemark" :remark="remark" v-if="showRemarkDialog"></ct>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var t = require('../../$/a5');
require('../../../n/bh/a');
var r = require('../../c');
var n = require('../../$/e4');
var i = require('../../$/i6');
var o = require('../../$/i9');
var s = require('../../$/jq');
var u = require('../../$/jp');
var c = require('../../$/a2');
var p = (0, a._)(function (e) {
    var t;
    var { orderSn: r, type: s, useNewPay: u = true, appId: c } = e;
    return (
        !!r &&
        (0, a.n)(
            (0, a.o)(
                function () {
                    return (0, a.f)(
                        (0, a.b)({
                            url: s === n.O.MULTI ? i.c.url : o.p.url,
                            method: o.p.method,
                            noErrorToast: true,
                            params: {
                                pay_app_id: c || (u ? a.aC.newPayAppId : a.aC.payAppId),
                                order_sn: r,
                                parent_order_sn: r,
                                version: 3
                            }
                        }),
                        function (e) {
                            e.timeStamp = e.timeStamp + '';
                            t = e;
                        }
                    );
                },
                function (e) {
                    var { error: t = {}, error_payload: r } = e || {};
                    var n =
                        (r && r.view_object && r.view_object.title) || (!t.errorCode && t.errorMsg ? '请求异常，请重试' : null) || a.gK[t.errorCode] || t.errorMsg || '系统错误';
                    (0, a.aJ)({
                        name: 'prepay fail',
                        e: e
                    });
                    (0, a.h)({
                        title: n,
                        icon: 'none'
                    });
                    return (0, a.a8)((0, a.cP)(1000));
                }
            ),
            function () {
                return t;
            }
        )
    );
});
var d = (0, a._)(function (t) {
    var { createOrderRes: r, useNewPay: n = true, appId: i, prePaySuccess: o, paySuccess: s, payComplete: u, fail: c } = t;
    var { parentOrderSn: d, createType: m } = r || {};
    return d
        ? (0, a.f)(
              p({
                  orderSn: d,
                  type: m,
                  useNewPay: n,
                  appId: i
              }).catch((e) => {}),
              function (t) {
                  (t = t || false)
                      ? (o && o(t),
                        uni.requestPayment(
                            e(
                                e({}, t),
                                {},
                                {
                                    success: (e) => {
                                        if (s) {
                                            s(e);
                                        }
                                    },
                                    fail: (e) => {
                                        (0, a.aJ)({
                                            name: 'requestPayment fail',
                                            msg: JSON.stringify(e)
                                        });
                                        if (c) {
                                            c('PAY');
                                        }
                                    },
                                    complete: (e) => {
                                        if (u) {
                                            u(e);
                                        }
                                    }
                                }
                            )
                        ))
                      : c && c('PRE_PAY');
              }
          )
        : ((0, a.aJ)({
              name: 'payForOrder params err',
              msg: 'no parentOrderSn'
          }),
          void (c && c('PARAM_ERR')));
});
(0, t.p)({
    pageProperties: r.s,
    data: {
        paymentAmount: '',
        captainInfo: {},
        hasLogin: false,
        codeDisabled: false,
        remark: '',
        canPay: false,
        overLimit: false
    },
    onLoad: (0, a._)(function (e) {
        var that = this;
        var { scene: r = '' } = e;
        var n = decodeURIComponent(r).slice(2);
        that.ticket = n;
        return (0, a.f)(that.querySceneInfo(), function () {
            that.getLimitInfo();
            that.getCodeDetail();
            return (0, a.a8)(that.getOwnerInfo());
        });
    }),
    onSignInComplete() {
        var e = !!(0, a.eS)();
        this.hasLogin = e;
        this.setData({
            hasLogin: e
        });
    },
    getLimitInfo: (0, a._)(function () {
        var that = this;
        return (0, a.f)((0, a.bg)().getConfig(), function (t) {
            var r = (0, a.k)(t, 'payCodeLimit') || {};
            var n = (0, a.k)(r, 'limit.enable');
            if (r && n) {
                var i = (0, a.k)(r, 'limit.max');
                that.setData({
                    limitAmount: i
                });
            }
        });
    }),
    setValue(e) {
        var { value: a } = e.detail;
        var { paymentAmount: t } = this;
        this.setData(
            {
                paymentAmount: t + String(a) || ''
            },
            () => {
                this.checkCanPay();
            }
        );
    },
    checkCanPay() {
        var { paymentAmount: e, limitAmount: a } = this;
        if (a) {
            var t = Math.round(100 * parseFloat(e || 0, 10)) || 0;
            var r = false;
            var n = false;
            if (t > 0 && t <= 100 * a) {
                r = true;
            }
            if (t >= 100 * a) {
                n = true;
            }
            this.setData({
                canPay: r,
                overLimit: n
            });
        } else {
            this.setData({
                canPay: !!e
            });
        }
    },
    clearValue() {
        var { paymentAmount: e } = this;
        if (e.length > 0) {
            var a = e.slice(0, e.length - 1);
            this.setData({
                paymentAmount: a || ''
            });
        }
        this.checkCanPay();
    },
    payAmount: (0, a._)(function () {
        var t = false;
        var that = this;
        return (0, a.d)(
            function () {
                if (!(0, a.eS)()) {
                    return (0, a.f)(
                        (0, c.u)({
                            scene: 'payScan'
                        }),
                        function () {
                            (0, a.eS)() || (t = true);
                        }
                    );
                }
            },
            function (i) {
                var o = false;
                if (t) {
                    return i;
                }
                var { paymentAmount: s, remark: u, limitAmount: c } = that;
                var p = c || 50000;
                var m = Math.round(100 * parseFloat(s || 0, 10)) || 0;
                var f = '';
                /^\d+(\.\d{1,2})?$/.test(s)
                    ? m > 100 * p
                        ? (f = '付款金额不能大于' + p)
                        : m < 1
                        ? (f = '付款金额不能小于1分')
                        : (that.ticket && that.hasLogin) || (f = '支付失败，请重新扫码支付')
                    : (f = '请输入正确金额');
                if (f)
                    (0, a.h)({
                        title: f,
                        icon: 'none'
                    });
                else if (!that.paying) {
                    that.$showLoading();
                    return (0, a.d)(
                        function () {
                            if (!that.ownerUserNo) {
                                return (0, a.f)(that.querySceneInfo(), function (e) {
                                    e ||
                                        (that.$hideLoading(),
                                        (0, a.h)({
                                            title: '支付失败，请重新扫码支付',
                                            icon: 'none'
                                        }),
                                        (o = true));
                                });
                            }
                        },
                        function (t) {
                            if (o) {
                                return t;
                            }
                            var i = that.ownerUserNo;
                            that.paying = true;
                            return (0, a.f)(
                                (0, a.b)(
                                    e(
                                        e({}, r.t),
                                        {},
                                        {
                                            data: {
                                                payment_amount: m,
                                                buyer_memo: u,
                                                pay_code: that.payCode,
                                                user_no: i,
                                                page_sn: that.pageProperties.page_sn || ''
                                            }
                                        }
                                    )
                                ).catch((e) => e),
                                function (e) {
                                    var t = (e.result || {}).paymentOrderSn;
                                    return t
                                        ? (0, a.a8)(
                                              d({
                                                  createOrderRes: {
                                                      parentOrderSn: t
                                                  },
                                                  paySuccess: () => {
                                                      that.paying = false;
                                                      that.setData({
                                                          paymentAmount: '',
                                                          remark: ''
                                                      });
                                                      that.checkCanPay();
                                                      that.$hideLoading();
                                                      that.forwardCaptain();
                                                  },
                                                  fail: () => {
                                                      that.paying = false;
                                                      that.$hideLoading();
                                                      (0, a.h)({
                                                          title: '支付失败',
                                                          icon: 'none'
                                                      });
                                                  }
                                              })
                                          )
                                        : ((that.paying = false),
                                          that.$hideLoading(),
                                          void (0, a.h)({
                                              title: '支付失败',
                                              icon: 'none'
                                          }));
                                }
                            );
                        }
                    );
                }
            }
        );
    }),
    forwardCaptain() {
        (0, a.O)({
            url: a.L.captain,
            params: {
                user_no: this.ownerUserNo
            }
        });
    },
    handleRemark() {
        this.setData({
            showRemarkDialog: true
        });
    },
    submitRemark(e) {
        var { remark: t } = (0, a.g)(e);
        this.setData({
            remark: t
        });
        this.$showToast({
            title: '新增成功'
        });
    },
    closeRemarkDialog() {
        this.setData({
            showRemarkDialog: false
        });
    },
    querySceneInfo: (0, a._)(function () {
        var that = this;
        var r = that.ticket;
        if (r) {
            return (0, a.f)(
                (0, a.b)(
                    e(
                        e({}, s.q),
                        {},
                        {
                            noErrorToast: true,
                            data: {
                                ticket: r
                            }
                        }
                    )
                ).catch((e) => {
                    (0, a.aJ)({
                        e: e,
                        msg: 'querySceneInfo fail'
                    });
                }),
                function (e) {
                    var r = (0, a.k)(e, 'shareUserNo');
                    var n = (0, a.k)(e, 'extra.ownerUserNo');
                    var i = (0, a.k)(e, 'extra.payCode');
                    that.ownerUserNo = n || r;
                    that.payCode = i;
                    if (that.ownerUserNo) {
                        return that.ownerUserNo;
                    }
                }
            );
        }
        (0, a.h)({
            title: '请重新扫码支付',
            icon: 'none'
        });
    }),
    getOwnerInfo: (0, a._)(function () {
        var that = this;
        var r = that.ownerUserNo;
        if (r) {
            return (0, a.f)(
                (0, a.b)(
                    e(
                        e({}, u.p),
                        {},
                        {
                            data: {
                                userNo: r
                            }
                        }
                    )
                ).catch({}),
                function (e) {
                    if (e && e.result) {
                        that.setData({
                            captainInfo: e.result
                        });
                    }
                }
            );
        }
    }),
    getCodeDetail() {
        if (this.payCode) {
            this.$baseRequest(
                e(
                    e({}, r.h),
                    {},
                    {
                        data: {
                            codeNo: this.payCode
                        }
                    }
                )
            )
                .then((e) => {
                    if (e && e.result) {
                        var a = e.result;
                        this.setData({
                            codeDetail: a,
                            codeDisabled: a.status === r.j.DISABLE
                        });
                    }
                })
                .catch(() => {});
        }
    }
});
</script>
<style>
.bjo .fqm {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 42rpx 40rpx 0 60rpx;
}
.bjo .fqm .ahj .dl {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    height: 36rpx;
    line-height: 36rpx;
}
.bjo .fqm .ahj .j2 {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
    height: 36rpx;
    line-height: 36rpx;
    margin-top: 8rpx;
}
.bjo .fqm .a9k {
    border-radius: 8rpx;
    height: 96rpx;
    width: 96rpx;
}
.bjo .dh {
    background: #fff;
    border-radius: 24rpx 24rpx 0 0;
    margin-top: 42rpx;
    min-height: 860rpx;
    padding: 46rpx 60rpx 0;
    width: 100%;
}
.bjo .dh .dl {
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
}
.bjo .dh .g5 {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    margin-top: 32rpx;
    padding-bottom: 24rpx;
}
.bjo .dh .g5 .di {
    color: #151516;
    font-family: PingFangSC-Semibold, PingFang SC;
    font-size: 80rpx;
    font-weight: 600;
    height: 80rpx;
    line-height: 80rpx;
}
.bjo .dh .g5 .fqn {
    align-items: center;
    display: flex;
    margin-left: 16rpx;
}
.bjo .dh .g5 .fqn .h9 {
    animation: linePay 1s step-start infinite;
    background: #07c160;
    border-radius: 2rpx;
    height: 80rpx;
    margin-left: 4rpx;
    width: 4rpx;
}
.bjo .dh .g5 .dj {
    color: #151516;
    font-family: PingFangSC-Semibold, PingFang SC;
    font-size: 80rpx;
    font-weight: 600;
    height: 80rpx;
    line-height: 80rpx;
}
.bjo .dh .fqp {
    color: #e02e24;
    font-size: 28rpx;
    padding-top: 16rpx;
}
.fqq {
    align-items: center;
    bottom: 520rpx;
    bottom: calc(520rpx + constant(safe-area-inset-bottom));
    bottom: calc(520rpx + env(safe-area-inset-bottom));
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    left: 0;
    line-height: 1;
    position: fixed;
    right: 0;
    width: 100%;
}
.fqq .ezy {
    margin-right: 16rpx;
}
.fqq .fqr {
    color: #576b95;
}
.fqs {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    height: 100vh;
    justify-content: center;
}
.fqs .fqt {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fe3c.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 260rpx;
    width: 260rpx;
}
.fqs .fqu {
    color: #9c9c9c;
    flex-direction: column;
    font-size: 28rpx;
    line-height: 40rpx;
}
.fqs .fqu,
.fqs .fqv {
    align-items: center;
    display: flex;
}
.fqs .fqv {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 30rpx;
    height: 80rpx;
    justify-content: center;
    margin-top: 48rpx;
    width: 244rpx;
}
@keyframes linePay {
    0% {
        opacity: 1;
    }
    50% {
        opacity: 0;
    }
    100% {
        opacity: 1;
    }
}
</style>
