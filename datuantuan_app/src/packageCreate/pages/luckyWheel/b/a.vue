<template>
    <view>
        <v :class="'dct ' + (setted ? 'setted-card-wrap' : '')">
            <v class="baf title-class">奖品</v>
            <v
                class="a30"
                :style="item.couponCanTake === false && (item.prizeType === 1 || item.prizeType === 2) ? 'opacity: 0.5;' : ''"
                v-for="(item, index) in list"
                :key="index"
            >
                <v :class="'hpm ' + (index > 2 ? 'hpn' : '')">{{ item.prizeLevelText }}</v>

                <v class="bks">
                    <block v-if="item.prizeType === PRIZE_TYPE.coupon || item.prizeType === PRIZE_TYPE.full">
                        <v class="dh">
                            <text class="di">¥</text>
                            <text class="g5">{{ item.couponAmountYuan }}</text>
                        </v>
                        <v class="a8c" v-if="item.prizeType === PRIZE_TYPE.coupon">无门槛券</v>
                        <v class="a8c" v-else>满{{ item.couponMinAmountYuan }}可用</v>
                    </block>
                    <v class="j2" v-if="item.prizeType === PRIZE_TYPE.self || item.prizeType === PRIZE_TYPE.goods">{{ item.redeemName }}</v>
                </v>

                <v class="bkw">
                    <v class="dj">
                        <block v-if="item.prizeType === PRIZE_TYPE.self || item.prizeType === PRIZE_TYPE.goods">
                            共
                            <text>{{ item.totalQuantity }}</text>
                            份，已送出
                            <text>{{ item.wonQuantity || 0 }}</text>
                            份
                        </block>
                        <block v-else>
                            共
                            <text>{{ item.totalQuantity }}</text>
                            张，已送出
                            <text>{{ item.wonQuantity || 0 }}</text>
                            张
                        </block>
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
                    <v class="ct7 ct8" v-if="item.prizePics && item.prizePics.length">
                        <text>奖品图片:</text>
                        <v @tap.native="previewPrizePic($event, { pics: item.prizePics })" :data-pics="item.prizePics">查看图片</v>
                    </v>
                </v>

                <a
                    src="/static/packageCreate/pages/luckyWheel/b/wx/1c09.png"
                    vClass="hpo"
                    v-if="item.couponCanTake === false && (item.prizeType === 1 || item.prizeType === 2)"
                ></a>
            </v>
        </v>
        <v :class="'d_u ' + (setted ? 'hpp' : '')">
            <v class="baf title-class">抽奖次数设置</v>
            <v class="nd card-info-first">
                <v class="item">
                    <text>免费抽奖次数</text>
                    <text>{{ freeLotteryNumber }}次</text>
                </v>
                <v class="item">
                    <text>下单增加次数</text>
                    <text>下单1次，增加{{ orderAddNumber }}次</text>
                </v>
            </v>
        </v>
        <v :class="'d_u ' + (setted ? 'hpp' : '')">
            <v class="baf title-class">中奖限制</v>
            <v class="nd card-info-first">
                <v class="item">
                    <text>每位用户最多中奖次数</text>
                    <text>{{ prizeLimitNumber }}次</text>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var r = require('../../../c');
(0, e.p)({
    externalClasses: ['title-class'],
    b: [r.d5],
    p: {
        setted: [2, false],
        freeLotteryNumber: [0, ''],
        orderAddNumber: [0, ''],
        prizeLimitNumber: [0, '']
    }
});
</script>
<style>
.dct {
    background: #fff;
    padding-bottom: 32rpx;
}
.dct .baf {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    padding: 32rpx 32rpx 0rpx;
}
.dct .a30 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d043.png');
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 8rpx;
    box-shadow: 0 0 24rpx 0 rgba(0, 0, 0, 0.08);
    display: flex;
    height: 232rpx;
    margin: 24rpx auto 0;
    position: relative;
    width: 686rpx;
}
.dct .a30:first-child {
    margin-top: 0;
}
.dct .a30 .hpm {
    background: #ff6722;
    border-radius: 0 12rpx 0 12rpx;
    color: #fff;
    font-size: 24rpx;
    font-weight: 700;
    height: 36rpx;
    line-height: 36rpx;
    padding: 0 12rpx;
    position: absolute;
    right: 0;
    top: 0;
    z-index: 1;
}
.dct .a30 .hpm.hpn {
    background: #07c160;
}
.dct .a30 .bks {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 224rpx;
}
.dct .a30 .bks .dh {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 56rpx;
    height: 56rpx;
    line-height: 56rpx;
}
.dct .a30 .bks .dh .di {
    font-size: 36rpx;
    line-height: 36rpx;
    margin-right: 4rpx;
}
.dct .a30 .bks .a8c {
    color: #ff6722;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-top: 12rpx;
}
.dct .a30 .bks .j2 {
    word-wrap: break-word;
    color: #ff6722;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 52rpx;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    width: 144rpx;
    word-break: break-all;
}
.dct .a30 .bkw {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 32rpx;
}
.dct .a30 .bkw .dj {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 28rpx;
}
.dct .a30 .bkw .dj text {
    margin: 0 4rpx;
}
.dct .a30 .bkw .ct7 {
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 12rpx;
    max-width: 406rpx;
}
.dct .a30 .bkw .ct7 text:first-child {
    flex-shrink: 0;
    margin-right: 12rpx;
}
.dct .a30 .bkw .ct7 text:last-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dct .a30 .bkw .ct7:first-child {
    margin-top: 16rpx;
}
.dct .a30 .bkw .ct8 {
    display: flex;
    line-height: 40rpx;
    margin-top: 6rpx;
}
.dct .a30 .bkw .ct8 v,
.dct .a30 .bkw .ct8 view {
    display: flex;
}
.dct .a30 .bkw .ct8 v::after,
.dct .a30 .bkw .ct8 view::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b6d3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 40rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.dct .a30 .hpo {
    bottom: 0;
    height: 135rpx;
    position: absolute;
    right: 0;
    width: 180rpx;
}
.d_u {
    background-color: #fff;
    margin-top: 24rpx;
}
.d_u.hpp {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 0;
}
.d_u.hpp .baf {
    border-bottom: none;
    padding-bottom: 0;
}
.d_u .baf {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 28rpx;
}
.d_u .baf,
.d_u .nd {
    padding: 32rpx;
}
.d_u .nd .item {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    justify-content: space-between;
    line-height: 28rpx;
    margin-top: 24rpx;
}
.d_u .nd .item:first-child {
    margin-top: 0;
}
.d_u .nd .item text:first-child {
    color: #58595b;
}
</style>
