<template>
    <view>
        <v class="hnq">
            <v class="hnr" v-if="isReset">设置会员规则可参考以下分布</v>
            <block v-else>
                <v class="t">{{ step === 1 ? '1、设置成长值' : '2、设置会员等级权益' }}</v>
                <v class="dl" v-if="step === 1">{{ staticsList && staticsList.length > 0 ? '设置团员成长值获得方式，可参考消费金额分布' : '设置团员订阅、下单可获得的成长值' }}</v>
                <v class="dl" v-else-if="step === 2 && !canRecommend">设置等级数量、门槛和折扣</v>
                <v class="dl" v-else>根据成长值分布，设置等级数量、门槛和折扣</v>
            </block>
            <v class="hns" v-if="!(step === 2 && !canRecommend) && staticsList && staticsList.length > 0">
                <v class="j2">{{ step === 1 ? '我的团员消费金额分布' : '我的团员成长值分布' }}</v>
                <v class="gk" v-if="!showFour || index < 4" v-for="(item, index) in staticsList" :key="index">
                    <v class="hnt">
                        <v class="g5" v-if="step === 1">{{ item.priceInterval }}</v>
                        <v class="g5" v-else>{{ item.groupValueInterval }}</v>
                        <v class="gq">{{ item.ratio }}%</v>
                    </v>

                    <v class="hnu">
                        <v class="hnv" :style="'width: ' + allWidth + 'rpx'">
                            <v :class="'bp5 __' + ('vip-' + item.memberLevel)" :style="'width: ' + item.progressWidth + 'rpx'" v-if="canRecommend"></v>
                            <v
                                class="bp5"
                                :style="'background-color: ' + (item.minOrderAmount === 0 ? '#FF8650' : '#40CC83') + '; width: ' + item.progressWidth + 'rpx'"
                                v-else
                            ></v>
                        </v>
                        <v class="dj">{{ item.numbers }}人</v>
                    </v>
                </v>
                <block v-if="staticsList.length > 4">
                    <v @tap.native.stop.prevent="showMore" class="dp-" v-if="showFour">
                        <text>查看更多</text>
                        <v class="x1"></v>
                    </v>
                    <v @tap.native.stop.prevent="showMore" class="dp-" v-else>
                        <text>收起</text>
                        <image class="zt"></image>
                    </v>
                </block>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        isReset: [2, false],
        step: [1, 1],
        allWidth: [1, 452],
        staticsList: [4, []],
        canRecommend: [2, true]
    },
    d: {
        showFour: true
    },
    m: {
        showMore() {
            this.s({
                showFour: !this.showFour
            });
        }
    }
});
</script>
<style>
.hnq {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    margin-top: 24rpx;
    width: 100%;
}
.hnq .hnr {
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
    margin-bottom: 24rpx;
    padding-left: 24rpx;
    width: 100%;
}
.hnq .hnr,
.hnq .t {
    color: #151516;
    margin-top: 32rpx;
}
.hnq .t {
    font-size: 34rpx;
    font-weight: 500;
    height: 34rpx;
    line-height: 34rpx;
}
.hnq .dl {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
    margin-bottom: 24rpx;
    margin-top: 16rpx;
}
.hnq .hns {
    background: rgba(0, 0, 0, 0.04);
    border-radius: 8rpx;
    margin-bottom: 32rpx;
    padding: 0 32rpx;
    width: 686rpx;
}
.hnq .hns .j2 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
    margin-bottom: 32rpx;
    margin-top: 40rpx;
}
.hnq .hns .gk {
    margin-bottom: 44rpx;
}
.hnq .hns .gk .hnt {
    align-items: center;
    display: flex;
}
.hnq .hns .gk .hnt .g5 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
}
.hnq .hns .gk .hnt .gq {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
    line-height: 26rpx;
    margin-left: 16rpx;
}
.hnq .hns .gk .hnu {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.hnq .hns .gk .hnu .hnv {
    background: rgba(0, 0, 0, 0.04);
    overflow: hidden;
}
.hnq .hns .gk .hnu .hnv,
.hnq .hns .gk .hnu .hnv .bp5 {
    border-radius: 8rpx;
    height: 16rpx;
}
.hnq .hns .gk .hnu .hnv .bp5.__vip--1 {
    background: linear-gradient(135deg, #cacaca, #b4b4b4);
}
.hnq .hns .gk .hnu .hnv .bp5.__vip-0 {
    background: linear-gradient(135deg, #9cb1ba, #8b9da6);
}
.hnq .hns .gk .hnu .hnv .bp5.__vip-1 {
    background: linear-gradient(135deg, #7accaa, #4dbf8f);
}
.hnq .hns .gk .hnu .hnv .bp5.__vip-2 {
    background: linear-gradient(135deg, #7ac5cc, #49aeb8);
}
.hnq .hns .gk .hnu .hnv .bp5.__vip-3 {
    background: linear-gradient(135deg, #8fa8cc, #698dbf);
}
.hnq .hns .gk .hnu .hnv .bp5.__vip-4 {
    background: linear-gradient(135deg, #9a95cc, #7973bf);
}
.hnq .hns .gk .hnu .hnv .bp5.__vip-5 {
    background: linear-gradient(135deg, #b095cc, #9973bf);
}
.hnq .hns .gk .hnu .hnv .bp5.__vip-6 {
    background: linear-gradient(135deg, #d49bcf, #c777c0);
}
.hnq .hns .gk .hnu .hnv .bp5.__vip-7 {
    background: linear-gradient(135deg, #d998ad, #cc708f);
}
.hnq .hns .gk .hnu .hnv .bp5.__vip-8 {
    background: linear-gradient(135deg, #db9f9a, #cf7972);
}
.hnq .hns .gk .hnu .hnv .bp5.__vip-9 {
    background: linear-gradient(135deg, #e6b08a, #d99362);
}
.hnq .hns .gk .hnu .hnv .bp5.__vip-10 {
    background: linear-gradient(135deg, #f2ca79, #e6ab45);
}
.hnq .hns .gk .hnu .dj {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
    line-height: 26rpx;
}
.hnq .hns .dp- {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-bottom: 32rpx;
}
.hnq .hns .dp- text {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
    line-height: 26rpx;
    margin-right: 8rpx;
}
.hnq .hns .dp- .x1 {
    border-right: 2rpx solid #9c9c9c;
    margin-bottom: 10rpx;
    transform: rotate(135deg);
}
.hnq .hns .dp- .x1,
.hnq .hns .dp- .zt {
    border-top: 2rpx solid #9c9c9c;
    height: 16rpx;
    width: 16rpx;
}
.hnq .hns .dp- .zt {
    border-left: 2rpx solid #9c9c9c;
    transform: rotate(45deg);
}
</style>
