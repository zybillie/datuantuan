<template>
    <view>
        <v :class="'bow ' + (smallSize ? 'small-class' : '') + ' external-class'">
            <v @tap.native="changeMentionAddress" :class="'box ' + (addressInfoVo.siteName ? '' : 'g7b')">
                <v :class="'gp ' + (smallSize ? 'boy' : '')" v-if="!hideIcon"></v>
                <v class="boz">
                    <block v-if="addressInfoVo.siteName">
                        <v class="bo0" v-if="smallSize">
                            <text>{{ subActivityType === SUB_ACTIVITY_TYPE.COMMUNITY_PUBLIC ? '服务小区' : '自提点' }}：</text>
                            <text>{{ addressInfoVo.siteName }}</text>
                            <block v-if="subActivityType !== SUB_ACTIVITY_TYPE.COMMUNITY_PUBLIC">
                                <text>，{{ addressInfoVo.provinceName }}{{ addressInfoVo.cityName }}{{ addressInfoVo.districtName }}{{ addressInfoVo.shippingAddress }}</text>
                                <text>，{{ addressInfoVo.receiveName }} {{ addressInfoVo.mobile }}</text>
                            </block>
                        </v>
                        <block v-else>
                            <v class="bo1">
                                <text>{{ subActivityType === SUB_ACTIVITY_TYPE.COMMUNITY_PUBLIC ? '服务小区' : '自提点' }}：</text>
                                <text :class="subActivityType === SUB_ACTIVITY_TYPE.COMMUNITY_PUBLIC ? 'yw' : ''">{{ addressInfoVo.siteName }}</text>
                            </v>
                            <block v-if="subActivityType !== SUB_ACTIVITY_TYPE.COMMUNITY_PUBLIC">
                                <v class="bo2">{{ addressInfoVo.provinceName }}{{ addressInfoVo.cityName }}{{ addressInfoVo.districtName }}{{ addressInfoVo.shippingAddress }}</v>
                                <v class="bo3" v-if="addressInfoVo.receiveName || addressInfoVo.mobile">{{ addressInfoVo.receiveName }} {{ addressInfoVo.mobile }}</v>
                            </block>
                        </block>
                        <v class="bo4" v-if="addressInfoVo.distance > 100000">距你超过100km，请确认自提点无误</v>
                        <v class="bo4" v-else-if="addressInfoVo.distanceStr">
                            <block v-if="addressInfoVo.isClosestSite">
                                <text>距离最近</text>
                                <text class="fl"></text>
                            </block>
                            {{ addressInfoVo.distanceStr }}
                        </v>
                    </block>
                    <v class="bo5" v-else>
                        <block v-if="subActivityType === SUB_ACTIVITY_TYPE.COMMUNITY_PUBLIC">
                            <v class="v4">请选择服务小区</v>
                            <v class="bo6">未选择小区</v>
                        </block>
                        <v class="v4" v-else>选择自提点后跟团</v>
                    </v>
                </v>
                <v class="ev"></v>
            </v>
            <block v-if="addressInfoVo.tip || addressInfoVo.showProgress">
                <v class="h9"></v>
                <v class="gn">
                    <v class="fq" v-if="addressInfoVo.showProgress">
                        <v class="bbe">
                            <v class="bo9" :style="'width: ' + addressInfoVo.progressPercent + '%'"></v>
                        </v>
                        <v class="bo_">{{ addressInfoVo.progressDesc }}</v>
                    </v>
                    <v class="bo-" v-if="addressInfoVo.tip && addressInfoVo.showProgress"></v>
                    <v class="lq" v-if="addressInfoVo.tip">
                        请注意：
                        <text>{{ addressInfoVo.tip }}</text>
                    </v>
                </v>
            </block>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    externalClasses: ['external-class'],
    p: {
        addressInfoVo: [3, {}],
        subActivityType: [1, e.S.NORMAL],
        useGrayTheme: [2, false],
        hideIcon: [2, false],
        smallSize: [2, false]
    },
    d: {
        SUB_ACTIVITY_TYPE: e.S
    },
    m: {
        changeMentionAddress() {
            this.t('changeMentionAddress');
        }
    }
});
</script>
<style>
.bow .box {
    align-items: center;
    display: flex;
    overflow: hidden;
    padding: 28rpx 32rpx;
    position: relative;
}
.bow .box .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/56f1.png.slim.png');
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 16rpx;
    width: 48rpx;
}
.bow .box .gp,
.bow .box .gp.boy {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.bow .box .gp.boy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/eeb6.png.slim.png');
    height: 36rpx;
    margin-right: 8rpx;
    width: 36rpx;
}
.bow .box .boz {
    flex-grow: 1;
    overflow: hidden;
}
.bow .box .boz .bo0 {
    color: #151516;
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    line-height: calc(36rpx * var(--ktt-font-scale, 1));
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 590rpx;
}
.bow .box .boz .bo1 {
    color: #151516;
    font-size: calc(32rpx * var(--ktt-font-scale, 1));
    font-weight: 700;
    line-height: calc(44rpx * var(--ktt-font-scale, 1));
}
.bow .box .boz .bo1 .yw {
    color: var(--theme-color-green, #07c160);
}
.bow .box .boz .bo2 {
    color: #151516;
}
.bow .box .boz .bo2,
.bow .box .boz .bo3 {
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    line-height: calc(40rpx * var(--ktt-font-scale, 1));
    margin-top: 8rpx;
}
.bow .box .boz .bo3 {
    color: #9c9c9c;
}
.bow .box .boz .bo4 {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 24rpx;
    line-height: 36rpx;
    margin-top: 8rpx;
}
.bow .box .boz .bo4 .fl {
    background-color: rgba(0, 0, 0, 0.03);
    height: 20rpx;
    margin: 0 16rpx;
    width: 1px;
}
.bow .box .boz .bo5 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    width: 100%;
}
.bow .box .boz .bo5 .v4 {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
}
.bow .box .boz .bo5 .bo6 {
    color: #ff6722;
    font-size: 30rpx;
    line-height: 1;
}
.bow .box .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5941.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 32rpx;
    margin-left: 16rpx;
    width: 32rpx;
}
.bow .h9 {
    background-color: rgba(0, 0, 0, 0.03);
    height: 1px;
    margin-left: 96rpx;
}
.bow .gn {
    color: #58595b;
    overflow: hidden;
    padding: 26rpx 32rpx 26rpx 96rpx;
    width: 100%;
}
.bow .gn .fq {
    align-items: center;
    display: flex;
}
.bow .gn .fq .bbe {
    background-color: #ececec;
    border-radius: 14rpx;
    height: 16rpx;
    margin-right: 8rpx;
    overflow: hidden;
    position: relative;
    width: 300rpx;
}
.bow .gn .fq .bbe .bo9 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 14rpx;
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
}
.bow .gn .fq .bo_ {
    color: #ff6722;
    font-size: 28rpx;
    line-height: 1;
}
.bow .gn .bo- {
    height: 20rpx;
    width: 100%;
}
.bow .gn .lq {
    color: #ff6722;
    font-size: 28rpx;
    line-height: 40rpx;
}
.bow .gn .lq text {
    color: #9c9c9c;
}
</style>
