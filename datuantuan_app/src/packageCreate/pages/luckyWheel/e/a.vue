<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="hpq">
                <v class="dnc">
                    <text class="t">设置奖品预览(仅团长可见)</text>
                </v>
                <v class="ak3">
                    <v class="bc" v-for="(item, index) in list" :key="index">
                        <v class="c_a">
                            <v class="hpr">{{ item.prizeLevelText }}</v>
                            <v class="t" v-if="item.prizeType === PRIZE_TYPE.coupon">无门槛券：{{ item.couponAmountYuan }}元</v>
                            <v class="t" v-else-if="item.prizeType === PRIZE_TYPE.full">满减券：满{{ item.couponMinAmountYuan }}减{{ item.couponAmountYuan }}</v>
                            <v class="t" v-else-if="item.prizeType === PRIZE_TYPE.self || item.prizeType === PRIZE_TYPE.goods">{{ item.redeemName }}</v>
                        </v>

                        <v class="ct7">
                            <text>奖品数量:</text>
                            <text v-if="item.prizeType === PRIZE_TYPE.self || item.prizeType === PRIZE_TYPE.goods">
                                共{{ item.totalQuantity }}份，已送出{{ item.wonQuantity || 0 }}份
                            </text>
                            <text v-else>共{{ item.totalQuantity }}张，已送出{{ item.wonQuantity || 0 }}张</text>
                        </v>

                        <v class="ct7">
                            <text>中奖概率:</text>
                            <text>{{ item.winRate }}%</text>
                        </v>

                        <v class="ct7" v-if="item.couponDurationDays">
                            <text>使用期限:</text>
                            <text>中奖后{{ item.couponDurationDays }}天内</text>
                        </v>

                        <v class="ct7" v-if="item.redeemDays">
                            <text>兑换期限:</text>
                            <text>中奖后{{ item.redeemDays }}天内</text>
                        </v>

                        <v class="ct7" v-if="item.redeemWxId">
                            <text>兑换微信:</text>
                            <text>{{ item.redeemWxId }}</text>
                        </v>

                        <block v-if="item.prizeType === PRIZE_TYPE.goods">
                            <v class="ct7">
                                <text>兑换方式:</text>
                                <text>团长自行发货</text>
                            </v>
                            <v class="ct7">
                                <text>物流方式:</text>
                                <text>{{ expressText }}</text>
                            </v>
                        </block>

                        <v class="ct7 hps" v-if="item.prizePics && item.prizePics.length">
                            <text>奖品图片:</text>
                            <v @tap.native="previewPrizePic($event, { pics: item.prizePics })" class="m4" :data-pics="item.prizePics">
                                <a :src="item.prizePics[0].url" vClass="bm"></a>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var r = require('../../../c');
(0, e.p)({
    b: [r.d5],
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.hpq {
    background-color: #fff;
    border-radius: 16rpx;
    width: 580rpx;
}
.dnc {
    padding: 48rpx 32rpx 24rpx;
    text-align: center;
}
.dnc .t {
    font-size: 34rpx;
    line-height: 46rpx;
}
.ak3 {
    padding: 0 32rpx 40rpx;
}
.bc {
    margin-top: 32rpx;
}
.bc:first-child {
    margin-top: 0;
}
.bc .c_a {
    margin-bottom: 12rpx;
}
.bc .c_a,
.bc .c_a .hpr {
    align-items: center;
    display: flex;
}
.bc .c_a .hpr {
    border: 1px solid rgba(255, 103, 34, 0.5);
    border-radius: 4rpx;
    color: #ff6722;
    flex-shrink: 0;
    font-size: 22rpx;
    height: 34rpx;
    justify-content: center;
    line-height: 1;
    margin-right: 12rpx;
    width: 82rpx;
}
.bc .c_a .t {
    flex-grow: 1;
    max-width: 414rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bc .ct7 {
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 38rpx;
    max-width: 516rpx;
}
.bc .ct7 text:first-child {
    flex-shrink: 0;
    margin-right: 12rpx;
}
.bc .ct7 text:last-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bc .hps {
    padding-top: 4rpx;
}
.bc .hps .m4 {
    border-radius: 8rpx;
    height: 80rpx;
    margin-top: 6rpx;
    overflow: hidden;
    position: relative;
    width: 80rpx;
}
.bc .hps .m4::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.bc .hps .m4 .bm {
    height: 80rpx;
    width: 80rpx;
}
.t {
    color: #151516;
    font-weight: 700;
}
</style>
