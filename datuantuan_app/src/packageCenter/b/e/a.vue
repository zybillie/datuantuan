<template>
    <view>
        <v :class="'bc item-class ' + (item.prizeType === LUCKY_DRAWING_PRIZE_TYPE.CUSTOM ? 'ct_' : 'ct9')">
            <v class="left">
                <block v-if="showController.isCoupon({ prizeType: item.prizeType, LUCKY_DRAWING_PRIZE_TYPE: LUCKY_DRAWING_PRIZE_TYPE })">
                    <v class="dh" :style="'font-size: ' + fontSize + 'rpx;'">
                        <text class="di" :style="'font-size: ' + subFontSize + 'rpx;'">¥</text>
                        <text class="g5">{{ item.couponDiscountAmountYuan }}</text>
                    </v>
                    <v class="a8c" v-if="showController.isNormalCoupon({ prizeType: item.prizeType, LUCKY_DRAWING_PRIZE_TYPE: LUCKY_DRAWING_PRIZE_TYPE })">无门槛券</v>
                    <v class="a8c" v-else>满{{ item.couponMinAmountYuan }}可用</v>
                </block>
                <v class="j2" v-else>{{ item.customPrizeName }}</v>
                <v class="ct6" v-if="item.prizeLevel">{{ item.prizeLevel }}</v>
            </v>
            <v class="dd">
                <v class="dj">
                    共
                    <text>{{ item.totalQuantity }}</text>
                    份
                    <block v-if="showWinCount">
                        ，已送出
                        <text>{{ item.winQuantity }}</text>
                        份
                    </block>
                    <block v-else-if="item.winRateDecimal">，中奖率{{ item.winRateDecimal }}%</block>
                </v>
                <v class="ct7" v-if="item.couponDurationDays">
                    <text>使用期限:</text>
                    <text>中奖后{{ item.couponDurationDays }}天内</text>
                </v>
                <v class="ct7" v-else-if="item.redeemDays">
                    <text>兑换期限:</text>
                    <text>中奖后{{ item.redeemDays }}天内</text>
                </v>
                <v class="ct7" v-if="item.redeemWx">
                    <text>兑换微信:</text>
                    <text>{{ item.redeemWx }}</text>
                </v>
                <v class="ct7 ct8" v-if="item.prizePics && item.prizePics.length">
                    <text>奖品图片:</text>
                    <v @tap.native="previewPrizePic">查看图片</v>
                </v>
            </v>
            <v class="right">
                <slot name="right"></slot>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var e = require('../../../c');
var t = require('../../c');
(0, e.p)({
    options: {
        multipleSlots: true
    },
    externalClasses: ['item-class'],
    p: {
        item: [
            3,
            {},
            function (e) {
                var { baseFontSize: t } = this;
                var i = (e.couponDiscountAmountYuan || 0).toString().length;
                var s = Math.max(i - 3, 0);
                this.s({
                    fontSize: t - 6 * s,
                    subFontSize: Math.ceil(0.66 * t) - 4 * s
                });
            }
        ],
        showWinCount: [2, false],
        baseFontSize: [1, 56]
    },
    d: {
        LUCKY_DRAWING_PRIZE_TYPE: t.L,
        fontSize: 56,
        subFontSize: 36
    },
    m: {
        previewPrizePic() {
            var {
                item: { prizePics: e = [] }
            } = this;
            e = e.map((e) => e.url);
            uni.previewImage({
                current: e[0],
                urls: e
            });
        }
    }
});
</script>
<style>
.bc,
.bc .left {
    display: flex;
}
.bc .left {
    align-items: center;
    color: #6a4f3d;
    flex-direction: column;
    flex-shrink: 0;
    justify-content: center;
    position: relative;
    width: 208rpx;
}
.bc .left .dh {
    font-family: ktt-number;
    font-size: 56rpx;
    height: 56rpx;
    line-height: 56rpx;
}
.bc .left .dh .di {
    font-size: 36rpx;
    line-height: 36rpx;
    margin-right: 4rpx;
}
.bc .left .ct6 {
    background: #ffe4d7;
    border-radius: 10rpx 0 10rpx 0;
    color: #ff6722;
    font-weight: 700;
    height: 36rpx;
    left: 0;
    line-height: 36rpx;
    position: absolute;
    top: 0;
    width: 96rpx;
}
.bc .left .a8c,
.bc .left .ct6 {
    font-size: 24rpx;
    text-align: center;
}
.bc .left .a8c {
    line-height: 28rpx;
    margin-top: 16rpx;
    white-space: nowrap;
    width: 92%;
}
.bc .left .a8c,
.bc .left .j2 {
    overflow: hidden;
    text-overflow: ellipsis;
}
.bc .left .j2 {
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 48rpx;
    max-width: 144rpx;
    white-space: normal;
    word-break: break-all;
}
.bc .dd {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: center;
    padding: 0 20rpx;
}
.bc .dd .dj {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 28rpx;
}
.bc .dd .dj text {
    margin: 0 4rpx;
}
.bc .dd .ct7 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 12rpx;
}
.bc .dd .ct7:first-child {
    margin-top: 16rpx;
}
.bc .dd .ct7 {
    display: flex;
    max-width: 350rpx;
}
.bc .dd .ct7 text:first-child {
    flex-shrink: 0;
    margin-right: 12rpx;
}
.bc .dd .ct7 text:last-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bc .dd .ct8 {
    display: flex;
    line-height: 40rpx;
    margin-top: 6rpx;
}
.bc .dd .ct8 v,
.bc .dd .ct8 view {
    display: flex;
}
.bc .dd .ct8 v::after,
.bc .dd .ct8 view::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b6d3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 40rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.bc .right {
    flex-shrink: 0;
}
.ct9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9705.png.slim.png');
    height: 180rpx;
}
.ct9,
.ct_ {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    width: 686rpx;
}
.ct_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1306.png.slim.png');
    height: 196rpx;
}
</style>
