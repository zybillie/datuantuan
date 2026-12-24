<template>
    <view>
        <v class="hsg">
            <v class="left">
                <g externalClass="fj" mode="aspectFill" :src="item.displayImageList[0].picUrl || item.feedGoodsList[0].goodsCover || DEFAULT_GOODS_IMGS"></g>
                <v class="lj">易出单</v>
            </v>
            <v class="right hsi">
                <v class="aiz">{{ item.title }}</v>
                <v class="fuq">
                    <v class="hsj">¥</v>
                    {{ item.goodsMinPriceYuan }}
                    <block v-if="item.goodsMinPriceYuan !== item.goodsMaxPriceYuan">
                        <v>-</v>
                        <v class="hsj">¥</v>
                        {{ item.goodsMaxPriceYuan }}
                    </block>
                    <v class="hsk">佣金¥{{ item.goodsCommissionAmount || item.goodsCommissionPriceYuan }}</v>
                </v>
                <v class="c5z">
                    <v class="left buj">
                        <block v-if="!noFollow && item.participateCount">
                            <v class="b1l" v-if="item.followerList.length">
                                <j
                                    externalClass="a5o"
                                    :src="followerInfo.avatar"
                                    v-if="followIndex < 3"
                                    v-for="(followerInfo, followIndex) in item.followerList"
                                    :key="followIndex"
                                ></j>
                                <v class="a5o hsl"></v>
                            </v>
                            <v class="hsm buj">
                                <v class="yw">{{ item.participateCount }}</v>
                                人已跟团
                            </v>
                        </block>
                    </v>
                    <v @tap.native="handleCreateHelpSell($event, { activityNo: item.activityNo })" class="ea4" :data-activity-no="item.activityNo">一键帮卖</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var r = require('../../../../c');
(0, r.p)({
    b: [r.dQ],
    p: {
        item: [3, {}],
        noFollow: [2, false]
    },
    d: {
        DEFAULT_GOODS_IMGS: r.ar
    },
    m: {}
});
</script>
<style>
.buj,
.hsg {
    align-items: center;
    display: flex;
}
.hsg {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: center;
    min-width: 0;
    padding: 32rpx 0 30rpx;
}
.hsg:last-child {
    border: none;
}
.hsg .left {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    position: relative;
}
.hsg .lj {
    background-color: #ff6722;
    border-radius: 4rpx;
    color: #fff;
    font-size: 22rpx;
    left: -4rpx;
    line-height: 1;
    padding: 6rpx 8rpx;
    position: absolute;
    top: 4rpx;
}
.hsg .fj {
    border-radius: 8rpx;
    height: 170rpx;
    width: 170rpx;
}
.hsg .right {
    flex-grow: 1;
    min-width: 0;
}
.hsg .hsi {
    margin-left: 18rpx;
}
.hsg .aiz {
    font-size: 30rpx;
    line-height: 50rpx;
    margin-bottom: 8rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hsg .fuq {
    align-items: baseline;
    color: #ff6722;
    display: flex;
    font-size: 36rpx;
    line-height: 1;
    margin-bottom: 14rpx;
}
.hsg .hsj {
    font-size: 28rpx;
    font-weight: 700;
}
.hsg .hsk {
    font-size: 24rpx;
    font-weight: 400;
    margin-left: 4rpx;
}
.hsg .c5z {
    display: flex;
    justify-content: space-between;
}
.hsg .c5z .b1l {
    display: flex;
    margin-left: 16rpx;
    margin-right: 8rpx;
}
.hsg .c5z .a5o {
    background-color: red;
    border-radius: 50%;
    height: 52rpx;
    margin-left: -16rpx;
    position: relative;
    width: 52rpx;
}
.hsg .c5z .hsl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/99e0.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.hsg .c5z .hsm {
    color: #9c9c9c;
    font-size: 26rpx;
}
.hsg .c5z .yw {
    color: var(--theme-color-green, #07c160);
}
.hsg .c5z .ea4 {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex: 0;
    font-size: 28rpx;
    height: 60rpx;
    padding: 0 16rpx;
    white-space: nowrap;
}
</style>
