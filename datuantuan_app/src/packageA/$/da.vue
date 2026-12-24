<template>
    <view>
        <v class="t">
            <v class="ada" v-if="showStarActivityTag"></v>
            {{ item.activityTitle }}
        </v>
        <v class="q1" v-if="item.starTagServicePromiseVolist.length">
            <v class="q2">
                <v class="q3"></v>
                <v class="d4">服务承诺</v>
            </v>
            <v class="q4">
                <text v-for="(promiseItem, index) in item.starTagServicePromiseVolist" :key="index">· {{ promiseItem.guaranteeName }}</text>
            </v>
        </v>
        <v class="adb">
            <v class="add">
                <v class="ep">
                    <text class="di">￥</text>
                    <text>{{ item.goodsPriceYuan }}</text>
                </v>
            </v>
            <v class="aax" v-if="item.goodsCommissionPriceYuan">佣金¥{{ item.goodsCommissionPriceYuan }}</v>
            <v class="aax" v-if="item.isFreePricing">自由定价</v>
            <v class="adf" v-if="item.activityTagVo && item.activityTagVo.awardTagVo && item.activityTagVo.awardTagVo.isAward">
                <v class="e00">帮卖龙虎榜</v>
            </v>
            <v class="aax ade" v-if="item.activityTagVo.relatedMmpMoments && item.activityTagVo.relatedMmpMoments.typeId">素材</v>
        </v>
        <v class="adg">
            <v class="fj" v-for="(img, index) in item.goodsPicList" :key="index">
                <v class="e9">
                    <j externalClass="o8">
                        <a mode="aspectFill" resizeWidth="212" :src="img.picUrl" vClass="o8"></a>
                    </j>
                    <a :src="playIcon" vClass="ea" v-if="img.type === feedsImgDisplayType.VIDEO_COVER_NO_ICON && img.picUrl"></a>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        item: [3, {}],
        showStarActivityTag: [2, false]
    },
    d: {
        playIcon: (0, e.u)('wx/3138'),
        feedsImgDisplayType: e.a0
    }
});
</script>
<style>
.t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 40rpx;
    margin-top: 20rpx;
    max-width: 678rpx;
    overflow: hidden;
    padding-left: 24rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ada {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a24b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 36rpx;
    margin-right: 8rpx;
    position: relative;
    top: 3px;
    width: 98rpx;
}
.q1 {
    margin: 22rpx 0;
    padding-left: 24rpx;
}
.q1,
.q1 .q2 {
    align-items: center;
    display: flex;
}
.q1 .q2 {
    color: #07c160;
    font-size: 24rpx;
    line-height: 24rpx;
}
.q1 .q2 .q3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/eefa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.q1 .q4 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-left: 16rpx;
}
.adb {
    flex-wrap: wrap;
    margin-top: 12rpx;
    min-height: 44rpx;
    padding-left: 24rpx;
}
.adb,
.adb .add {
    align-items: center;
    display: flex;
}
.adb .add {
    flex-shrink: 0;
}
.adb .ep {
    color: #ff6722;
    font-size: 44rpx;
    font-weight: 600;
    line-height: 44rpx;
}
.adb .ep .di {
    font-size: 28rpx;
}
.adb .aax {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 4rpx;
    color: #fff;
    display: flex;
    flex-shrink: 0;
    font-size: 22rpx;
    height: 34rpx;
    justify-content: center;
    line-height: 22rpx;
    margin-left: 8rpx;
    margin-top: -4rpx;
    padding: 0 6rpx;
}
.adb .aax.ade {
    background: #fff;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
}
.adb .adf {
    align-items: center;
    background: rgba(255, 103, 34, 0.12);
    border-radius: 4rpx;
    color: #ff6722;
    display: flex;
    font-size: 22rpx;
    height: 34rpx;
    margin-left: 8rpx;
    margin-top: -4rpx;
    padding: 0 8rpx;
}
.adg {
    display: flex;
    padding: 16rpx 0 0 24rpx;
}
.adg .fj {
    margin-right: 10rpx;
    overflow: hidden;
    width: 212rpx;
}
.adg .fj:last-child {
    margin-right: 0;
}
.adg .fj .e9 {
    position: relative;
}
.adg .fj .e9 .o8 {
    border-radius: 8rpx;
    height: 212rpx;
    width: 212rpx;
}
.adg .fj .e9 .ea {
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
</style>
