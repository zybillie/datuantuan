<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="recordItem" v-if="false">
            <v class="kx">
                <v class="left">
                    <text class="ky" :style="'font-size: ' + (ownSellRecord.rankNo > 9999 ? 20 : ownSellRecord.rankNo > 999 ? 24 : 28) + 'rpx'">{{ ownSellRecord.rankNo }}</text>
                    <a :src="ownSellRecord.avatar" vClass="h"></a>
                    <text class="kz j2">{{ ownSellRecord.nickname }}</text>
                    <text class="kz" v-if="true">(我自己)</text>
                </v>
                <v class="right">
                    <block v-if="ownSellRecord.sellAmount > 0">
                        <text class="dl">已帮卖</text>
                        <v class="g5">￥{{ ownSellRecord.sellAmount }}</v>
                    </block>
                    <text class="dl" v-else>正在帮卖</text>
                </v>
            </v>
        </block>
        <v class="kt">帮卖团长排行</v>
        <v class="kv">
            <v class="ku" v-if="ownSellRecord.userNo && hasHelpSell">
                <!-- parse <template is="recordItem" :data="{item:ownSellRecord,isSelf:true}"></template> -->
                <block name="recordItem">
                    <v class="kx">
                        <v class="left">
                            <text class="ky" :style="'font-size: ' + (ownSellRecord.rankNo > 9999 ? 20 : ownSellRecord.rankNo > 999 ? 24 : 28) + 'rpx'">
                                {{ ownSellRecord.rankNo }}
                            </text>
                            <a :src="ownSellRecord.avatar" vClass="h"></a>
                            <text class="kz j2">{{ ownSellRecord.nickname }}</text>
                            <text class="kz" v-if="true">(我自己)</text>
                        </v>
                        <v class="right">
                            <block v-if="ownSellRecord.sellAmount > 0">
                                <text class="dl">已帮卖</text>
                                <v class="g5">￥{{ ownSellRecord.sellAmount }}</v>
                            </block>
                            <text class="dl" v-else>正在帮卖</text>
                        </v>
                    </v>
                </block>
            </v>
            <block v-if="recordList.length">
                <v class="kw" v-for="(item, index) in recordList" :key="index">
                    <!-- parse <template is="recordItem" :data="{item:item}"></template> -->
                    <block name="recordItem" v-if="false">
                        <v class="kx">
                            <v class="left">
                                <text class="ky" :style="'font-size: ' + (ownSellRecord.rankNo > 9999 ? 20 : ownSellRecord.rankNo > 999 ? 24 : 28) + 'rpx'">
                                    {{ ownSellRecord.rankNo }}
                                </text>
                                <a :src="ownSellRecord.avatar" vClass="h"></a>
                                <text class="kz j2">{{ ownSellRecord.nickname }}</text>
                                <text class="kz" v-if="true">(我自己)</text>
                            </v>
                            <v class="right">
                                <block v-if="ownSellRecord.sellAmount > 0">
                                    <text class="dl">已帮卖</text>
                                    <v class="g5">￥{{ ownSellRecord.sellAmount }}</v>
                                </block>
                                <text class="dl" v-else>正在帮卖</text>
                            </v>
                        </v>
                    </block>
                </v>
            </block>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        recordList: [4, []],
        ownSellRecord: [3, {}],
        hasHelpSell: [2, false]
    },
    d: {},
    m: {}
});
</script>
<style>
.kt {
    background: #fff;
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
    margin-top: 24rpx;
    padding: 40rpx 32rpx;
}
.ku {
    background: rgba(7, 193, 96, 0.07);
    margin-bottom: 24rpx;
    padding: 16rpx 0;
}
.kv {
    padding-bottom: 24rpx;
}
.kv,
.kw {
    background: #fff;
}
.kw {
    margin-top: 16rpx;
}
.kw:first-child {
    margin-top: 0;
}
.kx {
    justify-content: space-between;
    padding: 0 32rpx 0 26rpx;
}
.kx,
.kx .left {
    align-items: center;
    display: flex;
}
.kx .left {
    flex: 1 0 auto;
    justify-content: flex-start;
    margin-right: 16rpx;
}
.kx .left .ky {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    height: 40rpx;
    line-height: 40rpx;
    text-align: center;
    width: 80rpx;
}
.kx .left .h {
    border-radius: 4rpx;
    height: 40rpx;
    width: 40rpx;
}
.kx .left .j2 {
    margin-left: 8rpx;
    max-width: 314rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.kx .left .kz {
    color: #58595b;
}
.kx .left .kz,
.kx .right {
    font-size: 28rpx;
    font-weight: 400;
    height: 40rpx;
    line-height: 40rpx;
}
.kx .right {
    color: #9c9c9c;
    overflow: hidden;
}
.kx .right .g5 {
    color: #ff793d;
    float: right;
    margin-left: 8rpx;
    max-width: 168rpx;
    overflow: hidden;
}
@import '@/activityAsy/a/ba.css';
</style>
