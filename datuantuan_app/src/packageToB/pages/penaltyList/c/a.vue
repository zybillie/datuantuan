<template>
    <view>
        <v :class="'h7s item-wrap-class ' + (item.showDateStr ? '' : 'h73')">
            <v class="h7t">
                <v class="h7u">承诺发货时间：{{ item.promiseShippingTimeStr }}</v>
                <v class="h7u">实际发货时间：{{ item.shippingTimeStr }}</v>
            </v>
            <v class="h7v">
                <v class="h7w">扣款时间：{{ item.deductionTimeStr }}</v>
                <v class="h7x">
                    <v class="h7y">
                        <v class="h7z">跟团号：{{ item.orderInfo.participateNo }}</v>
                        <v @tap.native="goToOrderDetailB" class="h70">
                            <v class="d4">查看订单详情</v>
                        </v>
                    </v>
                    <v class="h71">{{ item.orderInfo.activityTitle }}</v>
                </v>
            </v>
            <v class="h72">扣款¥{{ item.penaltyAmount / 100 }}</v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../e/bv/e';
var r = require('../../../../c');
require('../../../../n/bh/a');
(0, r.p)({
    externalClasses: ['item-wrap-class'],
    p: {
        item: [3],
        index: Number,
        trackingInfo: [
            3,
            {},
            function (r) {
                if (r && r.orderCard) {
                    this.s({
                        trackingData: r.orderCard
                    });
                }
            }
        ]
    },
    d: {
        trackingData: {}
    },
    m: {
        emptyFunction() {},
        nR() {
            var { trackingInfo: e } = this;
            var a = (0, r.k)(e, 'orderCard.orderCardEle');
            if (a) {
                this.$impr({
                    page_el_sn: a
                });
            }
        },
        goToOrderDetailB() {
            if (this.item.orderInfo.parentOrderSn) {
                (0, r.O)({
                    url: r.L.orderDetailB,
                    params: {
                        order_sn: this.item.orderInfo.parentOrderSn
                    }
                });
            }
        }
    }
});
</script>
<style>
.h7s {
    background: #fff;
    border-radius: 16rpx;
    height: 388rpx;
    margin: 0 24rpx;
    position: relative;
}
.h7s .h7t {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: column;
    height: 134rpx;
    justify-content: center;
    margin-left: 24rpx;
}
.h7s .h7t .h7u {
    color: #58595b;
    height: 28rpx;
    margin-top: 16rpx;
}
.h7s .h7t .h7u,
.h7s .h7v .h7w {
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
}
.h7s .h7v .h7w {
    color: #9c9c9c;
    margin-left: 25rpx;
    margin-top: 22rpx;
}
.h7s .h7v .h7x {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 152rpx;
    margin: 24rpx;
    padding: 32rpx 24rpx;
}
.h7s .h7v .h7y {
    display: flex;
    justify-content: space-between;
}
.h7s .h7v .h7y .h7z {
    color: #58595b;
}
.h7s .h7v .h7y .h70,
.h7s .h7v .h7y .h7z {
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
}
.h7s .h7v .h7y .h70 {
    color: #9c9c9c;
    display: flex;
    position: relative;
    text-align: right;
}
.h7s .h7v .h7y .h70 .d4 {
    margin-right: 5rpx;
}
.h7s .h7v .h7y .h70::after {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/84d4.png') no-repeat;
    background-size: 100%auto;
    content: '';
    display: inline-block;
    height: 26rpx;
    width: 14rpx;
}
.h7s .h7v .h71 {
    color: #58595b;
    height: 28rpx;
    line-height: 28rpx;
    margin-top: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
}
.h7s .h72,
.h7s .h7v .h71 {
    font-size: 28rpx;
    font-weight: 400;
}
.h7s .h72 {
    background: rgba(255, 103, 34, 0.08);
    border-radius: 200rpx 0 0 200rpx;
    color: #ff6722;
    display: flex;
    height: 56rpx;
    justify-content: center;
    line-height: 56rpx;
    padding: 0 24rpx;
    position: absolute;
    right: 0rpx;
    text-align: center;
    top: 40rpx;
}
.h7s.h73 {
    margin-top: 16rpx;
}
</style>
