<template>
    <view>
        <v :class="'gm ' + (item.aggregateStatus === ORDER_STATUS.CANCEL ? 'ant' : '')">
            <v class="adb" v-if="item.subActivityType !== 9">
                <v>商品总价</v>
                <v class="bn5">¥{{ item.goodsAmount }}</v>
            </v>
            <v class="adb an0" v-if="item.subActivityType === 9 && item.acgCAncelTotal">
                <v class="an2">
                    <v class="an1">已取消商品金额</v>
                </v>
                <v class="an1">-{{ item.acgCAncelTotal }}件，¥{{ item.acgCancelAmountYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantFullReductionDiscountYuan > 0">
                <v class="an2">
                    <v class="anu an3"></v>
                    <v>满减优惠</v>
                </v>
                <v class="an1">-¥{{ item.merchantFullReductionDiscountYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantMultiDiscountYuan > 0">
                <v class="an2">
                    <v class="anv an3"></v>
                    <v>多件多折</v>
                </v>
                <v class="an1">-¥{{ item.merchantMultiDiscountYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantMemberDiscountYuan > 0">
                <v class="an2">
                    <v class="anw an3"></v>
                    <v>会员折扣</v>
                    <v v-if="item.activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">(帮卖团长承担)</v>
                </v>
                <v class="an1">-¥{{ item.merchantMemberDiscountYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantFirstOrderDiscountYuan > 0">
                <v class="an2">
                    <v class="any an3"></v>
                    <v>新人立减</v>
                    <v v-if="item.activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">(帮卖团长承担)</v>
                </v>
                <v class="an1">-¥{{ item.merchantFirstOrderDiscountYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantAssistOrderDiscount > 0">
                <v class="an2">
                    <v class="any an3"></v>
                    <v>助力优惠</v>
                    <v v-if="item.activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">(帮卖团长承担)</v>
                </v>
                <v class="an1">-¥{{ item.merchantAssistOrderDiscountYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantNoThresholdCoupon > 0">
                <v class="an2">
                    <v class="anz an3"></v>
                    <v>无门槛券</v>
                    <v v-if="item.activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">(帮卖团长承担)</v>
                </v>
                <v class="an1">-¥{{ item.merchantNoThresholdCouponYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantGoodsCoupon > 0">
                <v class="an2">
                    <v class="anz an3"></v>
                    <v>无门槛券</v>
                    <v v-if="item.activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">(帮卖团长承担)</v>
                </v>
                <v class="an1">-¥{{ item.merchantGoodsCouponYuan }}</v>
            </v>
            <v class="adb" v-if="item.merchantFullReductionCoupon > 0">
                <v class="an2">
                    <v class="anz an3"></v>
                    <v>满减券</v>
                    <v v-if="item.activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">(帮卖团长承担)</v>
                </v>
                <v class="an1">-¥{{ item.merchantFullReductionCouponYuan }}</v>
            </v>
            <v class="adb" v-if="item.shippingAmountYuan > 0">
                <v>运费</v>
                <v>¥{{ item.shippingAmountYuan }}</v>
            </v>
            <v class="adb" v-if="item.serviceAmountStr > 0">
                <v>运费</v>
                <v>¥{{ item.serviceAmountStr }}</v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../bv/e';
var T = require('../../c');
(0, T.p)({
    p: {
        item: [3, {}]
    },
    d: {
        ORDER_STATUS: T.U,
        ACTIVITY_TYPE: T.cm
    }
});
</script>
<style></style>
