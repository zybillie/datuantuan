<template>
    <view>
        <i @cancel="cancel" @confirm="submit" cancelText="再想想" confirmText="确认" contentClass="vu">
            <v class="vv">
                <v class="vw">确认发送红包？</v>
                <v class="vx" v-if="isExclusivePacket">红包将自动发送到团员的优惠账户</v>
                <v class="vx" v-else-if="showRange && rangeText">{{ rangeText }}，金额由{{ isFromMall ? '团长' : '官方' }}承担</v>
                <v class="vx" v-else>红包合计{{ totalAmount }}元，金额由{{ isFromMall ? '团长' : '官方' }}承担</v>
                <v class="dh">
                    <v class="vy" v-if="!isRandomRed">
                        <text class="dl">单个金额</text>
                        <text class="ka">{{ oneAmount }}</text>
                    </v>
                    <v class="vy">
                        <block v-if="isExclusivePacket">
                            <text class="dl">接收团员</text>
                            <text class="ka">{{ packetNum }}人</text>
                        </block>
                        <block v-else>
                            <text class="dl">红包个数</text>
                            <text class="ka">{{ packetNum }}个</text>
                        </block>
                    </v>
                    <v class="vy" v-if="isExclusivePacket && everyNumber">
                        <text class="dl">红包个数</text>
                        <text class="ka">每人{{ everyNumber }}个</text>
                    </v>
                    <v class="vy" v-if="couponRange">
                        <text class="dl">适用范围</text>
                        <text class="ka">
                            <block v-if="couponRange === COUPON_RANGE.ALL">全部团购可用</block>
                            <block v-else>指定团购可用</block>
                        </text>
                    </v>
                    <v class="vy">
                        <text class="dl">{{ isRandomRed ? '红包总额' : '合计' }}</text>
                        <text class="ka vz">¥{{ totalAmount }}</text>
                    </v>
                </v>
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../e/cl/b';
import a from '../../e/bv/e';
var e = require('./f8.js');
(0, require('../../c').p)({
    p: {
        oneAmount: [0, ''],
        packetNum: [0, ''],
        totalAmount: [0, ''],
        everyNumber: [0, ''],
        isFromMall: [2, false],
        isExclusivePacket: [2, false],
        isRandomRed: [2, false],
        showRange: [2, false],
        rangeText: [0, ''],
        couponRange: [0, '']
    },
    d: {
        COUPON_RANGE: e.C
    },
    m: {
        submit() {
            this.t('submit');
        },
        cancel() {
            this.t('cancel');
        }
    }
});
</script>
<style>
.vu {
    padding: 48rpx 0 32rpx !important;
}
.vu .vv {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
}
.vu .vw {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
}
.vu .vx {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
}
.vu .dh {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 32rpx;
    padding: 32rpx;
    width: 516rpx;
}
.vu .dh .vy {
    align-items: center;
    display: flex;
    margin-top: 24rpx;
}
.vu .dh .vy:first-child {
    margin-top: 0;
}
.vu .dh .vy text {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 28rpx;
    text-align: left;
}
.vu .dh .vy .dl {
    width: 160rpx;
}
.vu .dh .vy .ka {
    color: #151516;
    font-weight: 700;
}
.vu .dh .vy .vz {
    color: #ff6722;
}
</style>
