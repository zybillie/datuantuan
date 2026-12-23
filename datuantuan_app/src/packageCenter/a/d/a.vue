<template>
    <view>
        <v class="ctl">
            <v class="item">
                <v class="dl">适用范围</v>
                <v @tap.native="handleChangeRange" class="ctm" data-option="all">
                    <m :select="couponRange === COUPON_RANGE.ALL"></m>
                    <v class="bw_">全部团购可用</v>
                </v>
                <v @tap.native="handleChangeRange" class="ctn" data-option="part">
                    <m :select="couponRange === COUPON_RANGE.PART"></m>
                    <v class="bw_">指定团购可用</v>
                </v>
            </v>
            <v class="item" v-if="couponRange === COUPON_RANGE.PART">
                <v class="dl">适用团购</v>
                <v @tap.native="handleSelectActivity" class="cto">
                    <v class="h7" v-if="couponActivity">{{ couponActivity.activityTitle }}</v>
                    <block v-else>请选择团购</block>
                </v>
            </v>
        </v>
    </view>
</template>

<style></style>
