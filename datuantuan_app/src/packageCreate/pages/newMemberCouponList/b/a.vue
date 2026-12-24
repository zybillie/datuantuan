<template>
    <view>
        <v :class="'akd ' + (item.status === COUPON_STATUS.END ? 'had-end' : '')" v-for="(item, index) in list" :key="index">
            <v class="left">
                <v class="t">新人首单立减{{ item.couponAmountDesc }}元</v>
                <v class="ko hq8">有效期{{ item.duration }}天，{{ COUPON_USEFUL_ARR[item.usableRange].text }}</v>
                <v class="ko">领取进度{{ item.couponReceivedNum }}/{{ item.couponTotalNum }}</v>
            </v>

            <v class="right">
                <text class="had-end" v-if="item.status === COUPON_STATUS.END">已结束</text>
                <text @tap="handleClick" class="nr" :data-event-no="item.eventNo" :data-index="index" v-else-if="item.status === COUPON_STATUS.GOING">结束</text>
                <block v-else-if="item.isNotStart">
                    <text @tap="handleEdit" class="nr bhw" :data-event-no="item.eventNo" :data-index="index">修改</text>
                    <text @tap="handleClick" class="nr" :data-event-no="item.eventNo" :data-index="index">删除</text>
                </block>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var i = require('../../../c');
(0, e.p)({
    p: {
        list: [4, []]
    },
    d: {
        COUPON_STATUS: i.dB,
        COUPON_USEFUL_ARR: i.dC
    },
    m: {
        handleEdit(i) {
            var { index: t } = (0, e.g)(i);
            var d = this.list[t];
            this.t('onEdit', {
                data: d
            });
        },
        handleClick(i) {
            var { eventNo: t = '', index: d } = (0, e.g)(i);
            this.t('handleClick', {
                eventNo: t,
                index: d
            });
        }
    }
});
</script>
<style>
.akd {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 24rpx 24rpx 22rpx;
}
.akd:last-child {
    margin-bottom: 0;
}
.akd .left .t {
    color: #58595b;
    color: #151516;
    display: flex;
    font-size: 28rrpx;
    font-weight: 700;
    line-height: 40rpx;
    margin-bottom: 10rpx;
}
.akd .left .ko {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 32rpx;
    margin-top: 4rpx;
}
.akd .left .ko.hq8 {
    color: var(--theme-color-green, #07c160);
}
.akd .right {
    flex-direction: column;
}
.akd .right,
.akd .right .nr {
    align-items: center;
    display: flex;
    justify-content: center;
}
.akd .right .nr {
    background: #fff;
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    height: 48rpx;
    width: 120rpx;
}
.akd .right .nr.bhw {
    background: var(--theme-color-green, #07c160);
    border: none;
    color: #fff;
    margin-bottom: 10rpx;
}
.akd .right {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
</style>
