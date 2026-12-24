<template>
    <view>
        <i wxModal cancelText="取消" confirmText="确认" contentClass="apj" id="acceptConfirmModal">
            <v class="t">确认采纳该条晒单吗？</v>
            <v class="h1">采纳后其他团员将在团购详情中看到此条晒单</v>
            <v @tap.native="toggleCouponSelect" class="apk" v-if="awardCouponYuan">
                <m :select="couponSelected"></m>
                <v class="apl">
                    同时发放
                    <text class="g5">{{ awardCouponYuan }}元无门槛红包</text>
                    奖励
                </v>
            </v>
        </i>
        <i wxModal contentClass="apj" id="batchAcceptConfirmModal">
            <v class="t">确认采纳这些晒单吗？</v>
            <v class="h1">采纳后其他团员将在团购详情中看到这些晒单</v>
            <v @tap.native="toggleCouponSelect" class="apk" v-if="awardCouponYuan">
                <m :select="couponSelected"></m>
                <v class="apl">
                    同时发放
                    <text class="g5">{{ awardCouponYuan }}元无门槛红包</text>
                    奖励
                </v>
            </v>
        </i>
    </view>
</template>

<style></style>
