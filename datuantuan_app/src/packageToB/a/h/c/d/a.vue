<template>
    <view>
        <v>
            <v class="abd">
                <v :class="'abe ' + (subOrder.cancelStatus === suborderCancelStatus.CANCELLED ? 'ant' : '')" v-for="(subOrder, index) in item.subOrderList" :key="index">
                    <v class="d0">
                        {{ subOrder.goodsName }}
                        <text v-if="subOrder.goodsSpecification">({{ subOrder.goodsSpecification }})</text>
                        <text class="bn5">+{{ subOrder.goodsNumber }}件</text>
                        <text class="gg4" v-if="item.aggregateStatus !== ORDER_STATUS.CANCEL && subOrder.alreadyCancelNumber">
                            已取消
                            <text v-if="subOrder.cancelStatus === suborderCancelStatus.PRESERVED">{{ subOrder.alreadyCancelNumber }}件</text>
                        </text>
                    </v>

                    <v class="gg5">￥{{ subOrder.goodsAmountYuan }}</v>
                </v>
            </v>
            <v class="fl"></v>
            <v class="adb">
                <v class="bn5">商品金额</v>
                <v class="bn5">￥{{ item.goodsAmount }}</v>
            </v>
            <v class="adb" v-if="item.merchantFullReductionDiscountYuan > 0">
                <v class="bn5 an1">满减优惠</v>
                <v class="bn5 an1">-￥{{ item.merchantFullReductionDiscountYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantMultiDiscountYuan > 0">
                <v class="bn5 an1">多件多折</v>
                <v class="bn5 an1">-￥{{ item.merchantMultiDiscountYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantMemberDiscountYuan > 0">
                <v class="bn5 an1">会员折扣</v>
                <v class="bn5 an1">-￥{{ item.merchantMemberDiscountYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantFirstOrderDiscountYuan > 0">
                <v class="bn5 an1">新人立减</v>
                <v class="bn5 an1">-￥{{ item.merchantFirstOrderDiscountYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantAssistOrderDiscount > 0">
                <v class="bn5 an1">助力优惠</v>
                <v class="bn5 an1">-￥{{ item.merchantAssistOrderDiscountYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantNoThresholdCoupon > 0">
                <v class="bn5 an1">无门槛券</v>
                <v class="bn5 an1">-￥{{ item.merchantNoThresholdCouponYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantFullReductionCoupon > 0">
                <v class="bn5 an1">满减券</v>
                <v class="bn5 an1">-￥{{ item.merchantFullReductionCouponYuan }}</v>
            </v>
            <v class="adb" v-if="item.shippingAmountYuan > 0">
                <v class="bn5">运费</v>
                <v class="bn5">￥{{ item.shippingAmountYuan }}</v>
            </v>
            <v class="adb" v-if="item.serviceAmountStr > 0">
                <v class="bn5">运费</v>
                <v class="bn5">￥{{ item.serviceAmountStr }}</v>
            </v>
            <v class="abg">
                <v class="alo">{{ item.payTimeStr }}</v>
                <v class="abh">已团{{ item.totalGoodsQuantity }}件</v>
                <v class="h2l">共计￥{{ item.orderAmount }}</v>
                <v class="h37" v-if="item.platformDiscountYuan > 0">含平台补贴{{ item.platformDiscountYuan }}元</v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../../e/bv/e';
var e = require('../../../../../c');
(0, e.p)({
    p: {
        item: [3, {}]
    },
    d: {
        suborderCancelStatus: void 0,
        ORDER_STATUS: e.U
    }
});
</script>
<style>
.abe {
    align-items: flex-end;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    margin-bottom: 12rpx;
}
.abe.ant text,
.abe.ant v,
.abe.ant view {
    color: #9c9c9c !important;
}
.d0 {
    flex: 1;
    text-align: left;
    word-break: break-all;
}
.d0,
.d0 .gg4 {
    line-height: 36rpx;
}
.d0 .gg4 {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-left: 4rpx;
}
.d0 .bn5 {
    color: #151516 !important;
    font-weight: 700 !important;
    margin-left: 1px;
}
.fl {
    background: rgba(0, 0, 0, 0.03);
    height: 1px;
    margin: 24rpx 0;
}
.abg {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    line-height: 1;
    margin-top: 20rpx;
}
.abg .h37 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 12rpx;
    text-align: right;
    width: 100%;
}
.adb {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 16rpx;
}
.adb .bn5 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
}
.adb .an1 {
    color: #ff6722;
}
.bn5 {
    color: #58595b;
}
.alo {
    color: #9c9c9c;
    flex: 1;
    font-size: 24rpx;
    line-height: 1;
}
.h2l {
    font-weight: 700;
    margin-left: 10rpx;
}
</style>
