<template>
    <view>
        <v class="idd" v-if="inited">
            <v class="baf">
                <v class="a6j">
                    <v>使用凭证</v>
                    <v class="bai" v-if="isShiJuanBao && couponStatus === COUPON_STATUS.TO_BE_USED && hasCoupon && couponCode && shijuanbaoInfo.showCountDown">
                        <cx @end="rk" :endTime="shijuanbaoInfo.expireAt" externalClass="kd"></cx>
                        <text>后更新</text>
                    </v>
                </v>
                <v class="ecr">请及时兑换核销，兑换后的权益问题需联系团长处理</v>
            </v>
            <v class="bki" v-if="couponStatus === COUPON_STATUS.TO_BE_USED">
                <block v-if="hasCoupon">
                    <v class="bar" v-if="qrcode">
                        <v class="bap" v-if="isKttCode">
                            <v>请提醒商家使用</v>
                            <v class="at3"></v>
                            <v class="a4t">微信扫一扫</v>
                            <v>核销</v>
                        </v>
                        <a :src="qrcode" vClass="cjw"></a>
                    </v>
                    <v class="bat" v-if="numberVoucher">
                        <v class="bau">核销码：</v>
                        <v class="ide">
                            <text>{{ numberVoucher }}</text>
                            <v class="idf"></v>
                            <v @tap.native="handleCopy($event, { code: numberVoucher })" class="ga" :data-code="numberVoucher">
                                <v class="a1u">复制</v>
                            </v>
                        </v>
                    </v>
                    <block v-else-if="couponCode">
                        <block v-if="isShiJuanBao">
                            <v class="idj" v-if="shijuanbaoInfo.showCountDown">
                                <v class="bau">券码：</v>
                                <v class="bal">{{ couponCode }}</v>
                                <v @tap.native="handleCopy" class="ga">
                                    <v class="a1u">复制</v>
                                </v>
                            </v>
                            <v class="idh" v-else>
                                <v class="cx"></v>
                                <v class="dl">券码已过期，请刷新重新获取</v>
                                <v @tap.native="rj" class="aix">刷新</v>
                            </v>
                        </block>
                        <v class="bat" v-else>
                            <v class="bau">券码：</v>
                            <v class="ide">
                                <text>{{ couponCode }}</text>
                                <v class="idf"></v>
                                <v @tap.native="handleCopy" class="ga">
                                    <v class="a1u">复制</v>
                                </v>
                            </v>
                        </v>
                    </block>
                    <v class="ej-" v-if="expireTimeStr">{{ expireTimeStr }}后过期</v>
                </block>
                <v class="idh" v-else>
                    <v class="idi"></v>
                    <v class="dl">券码生成中</v>
                    <v @tap.native="sh" class="aix" v-if="!autoRefreshing && canRefresh">刷新</v>
                </v>
            </v>
            <v class="bki" v-else>
                <v class="bat b" v-if="couponCode">
                    <v class="bau">券码：</v>
                    <v class="ide">
                        <text>{{ couponCode }}</text>
                    </v>
                </v>
                <v :class="!couponCode ? 'idg' : 'b2w'">{{ COUPON_STATUS_DESC[couponStatus] }}</v>
            </v>
            <v class="der">
                <c6
                    :appointmentTime="orderInfo.appointmentTime"
                    :appointmentType="LOCAL_LIFE_COUPON_APPOINTMENT_TYPE.ORDER_C_DETAIL"
                    externalClass="idk"
                    :parentOrderSn="orderInfo.parentOrderSn"
                ></c6>
            </v>
        </v>
    </view>
</template>

<script>
import cx from '../../../../../e/0/a';
import c6 from '../../../../../e/ch/b/b';
import __wtu_imp_a from '../../../../../e/bv/e';
var e = require('../../../../../@babel/runtime/w');
var o = require('../../../../../c');
(0, o.p)({
    p: {
        orderInfo: [
            3,
            {},
            function () {
                this.reset();
            }
        ]
    },
    d: {
        COUPON_STATUS_DESC: o.fz,
        COUPON_STATUS: o.ex,
        LOCAL_LIFE_COUPON_APPOINTMENT_TYPE: o.df,
        inited: false,
        hasCoupon: false,
        couponStatus: o.ex.TO_BE_USED,
        qrcode: '',
        couponCode: '',
        numberVoucher: '',
        expireTimeStr: '',
        isKttCode: false,
        isShiJuanBao: false,
        shijuanbaoInfo: {},
        canRefresh: false,
        autoRefreshing: false
    },
    leftAutoLoadTime: 5,
    reloading: false,
    lifetimes: {
        attached() {
            this.rj = (0, o.t)(this.rj, 1000);
        }
    },
    m: {
        reset() {
            var { inited: t, orderInfo: r } = this;
            var n = (0, o.k)(this.orderInfo, 'subOrderList[0].voucherList[0]');
            var i = (0, o.k)(this.orderInfo, 'afterSalesStatus');
            var a = (0, o.k)(this.orderInfo, 'shippingStatus');
            var d = t
                ? {}
                : {
                      inited: true
                  };
            if (!r.isOrderCancel && !r.isFullRefund && !n) {
                var s = [1, 2].includes(i) ? o.ex.REFUNDED : o.ex.TO_BE_USED;
                var u = 0 === i && a === o.d9.NONE;
                this.s(
                    e(
                        e({}, d),
                        {},
                        {
                            canRefresh: u,
                            couponStatus: s,
                            hasCoupon: !!n,
                            couponCode: '',
                            numberVoucher: '',
                            expireTimeStr: '',
                            isKttCode: false,
                            isShiJuanBao: false,
                            qrcode: ''
                        }
                    )
                );
                return void (!t && u && this.Z9());
            }
            var f = (0, o.eq)(n, r);
            this.s(e(e({}, d), f));
            this.loadCouponQrcode(f);
        },
        loadCouponQrcode: (0, o._)(function (e) {
            var that = this;
            var { orderInfo: r } = that;
            return (0, o.f)(o.ew.call(that, e, r.parentOrderSn), function (e) {
                that.s({
                    qrcode: e
                });
            });
        }),
        handleCopy(e) {
            var { code: t } = (0, o.g)(e);
            var { couponCode: r } = this;
            var n = t || r;
            if (n) {
                (0, o.P)({
                    data: n
                });
            }
        },
        Z9: (0, o._)(function () {
            var e = false;
            var that = this;
            that.leftAutoLoadTime = 5;
            that.s({
                autoRefreshing: true
            });
            return (0, o.n)(
                (0, o.eT)(
                    function () {
                        return !e && that.leftAutoLoadTime > 0;
                    },
                    void 0,
                    function () {
                        if (that.canRefresh && !that.hasCoupon) {
                            return (0, o.f)((0, o.cP)(2000), function () {
                                that.leftAutoLoadTime--;
                                return (0, o.f)(that.Z_(), function (o) {
                                    var { failed: t } = o || {};
                                    if (t) {
                                        e = true;
                                    }
                                });
                            });
                        }
                        e = true;
                    }
                ),
                function () {
                    that.s({
                        autoRefreshing: false
                    });
                }
            );
        }),
        sh() {
            this.Z_(true);
        },
        rj() {
            this.Z_(true, false);
        },
        Z_: (0, o._)(function (e, t) {
            if (void 0 === e) {
                e = false;
            }
            if (void 0 === t) {
                t = true;
            }
            var that = this;
            var { orderInfo: n, canRefresh: i } = that;
            if (!that.reloading && (!t || i)) {
                that.reloading = true;
                if (e) {
                    that.$showLoading({
                        delay: 10
                    });
                }
                return (0, o.f)(o.ey.call(that, n.parentOrderSn, n), function (o) {
                    that.reloading = false;
                    if (e) {
                        that.$hideLoading();
                    }
                    if (!o) {
                        return {
                            failed: true
                        };
                    }
                    that.s(o);
                    that.loadCouponQrcode(o);
                });
            }
        }),
        rk() {
            this.s({
                'shijuanbaoInfo.showCountDown': false
            });
        }
    }
});
</script>
<style>
.idd {
    background-color: #fff;
    line-height: 1;
    width: 100%;
}
.idd .baf {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
    width: 100%;
}
.idd .baf .a6j {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    justify-content: space-between;
}
.idd .baf .a6j,
.idd .baf .a6j .bai {
    align-items: center;
    display: flex;
    line-height: 1;
}
.idd .baf .a6j .bai {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
}
.idd .baf .a6j .bai .kd,
.idd .baf .ecr {
    font-size: 24rpx;
}
.idd .baf .ecr {
    color: #58595b;
    line-height: 1;
    margin-top: 16rpx;
}
.idd .bki {
    padding: 34rpx 32rpx 32rpx;
    width: 100%;
}
.idd .bki .bap {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9ec6.png.slim.png');
    color: #151516;
    display: flex;
    font-size: 28rpx;
    height: 96rpx;
    justify-content: center;
    margin: 0 auto 20rpx;
    padding-bottom: 14rpx;
    width: 516rpx;
}
.idd .bki .bap,
.idd .bki .bap .at3 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.idd .bki .bap .at3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b806.png.slim.png');
    height: 34rpx;
    margin: 0 4rpx 0 12rpx;
    width: 32rpx;
}
.idd .bki .bap .a4t {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    margin-right: 12rpx;
}
.idd .bki .bar {
    margin: 0 auto 38rpx;
    padding-top: 12rpx;
}
.idd .bki .bar .cjw {
    display: block;
    height: 256rpx;
    margin: 0 auto;
    width: 256rpx;
}
.idd .bki .bat {
    border-top: 2rpx dashed rgba(0, 0, 0, 0.06);
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    line-height: 36rpx;
    overflow: hidden;
    padding-top: 28rpx;
}
.idd .bki .bat .bau {
    flex-shrink: 0;
    white-space: nowrap;
}
.idd .bki .bat .ide {
    flex-grow: 1;
    word-break: break-all;
}
.idd .bki .bat text {
    color: #151516;
}
.idd .bki .bat .idf {
    display: inline-block;
    height: 1px;
    width: 8rpx;
}
.idd .bki .bat .ga {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    display: inline-block;
    height: 36rpx;
    width: 72rpx;
}
.idd .bki .bat .ga .a1u {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 100%;
    justify-content: center;
    line-height: 1;
    width: 100%;
}
.idd .bki .bat.b text {
    text-decoration: line-through;
}
.idd .bki .b2w,
.idd .bki .ej- {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 12rpx;
}
.idd .bki .idg {
    color: #58595b;
    font-size: 28rpx;
    padding-bottom: 6rpx;
    position: relative;
}
.idd .bki .idh {
    align-items: center;
    display: flex;
    padding: 4rpx 0 6rpx;
    position: relative;
}
.idd .bki .idh .cx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ee63.png.slim.png');
}
.idd .bki .idh .cx,
.idd .bki .idh .idi {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    width: 40rpx;
}
.idd .bki .idh .idi {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9657.png.slim.png');
}
.idd .bki .idh .dl {
    color: #151516;
    flex-grow: 1;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    margin-left: 16rpx;
}
.idd .bki .idh .aix {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    line-height: 1;
    width: 100rpx;
}
.idj {
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 36rpx;
}
.idj .bau {
    flex-shrink: 0;
    white-space: nowrap;
}
.idj .bal {
    color: #151516;
    flex-grow: 1;
    word-break: break-all;
}
.idj .ga {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 42rpx;
    margin-left: 24rpx;
    margin-top: -2rpx;
    width: 76rpx;
}
.idj .ga .a1u {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    font-weight: 400;
    height: 100%;
    justify-content: center;
    line-height: 1;
    width: 100%;
}
.der {
    background: #fff;
    padding: 0 32rpx;
    position: relative;
    width: 100%;
}
.idk {
    border-top: 2rpx solid #f5f5f5;
    margin: 0;
    padding: 32rpx 0;
}
</style>
