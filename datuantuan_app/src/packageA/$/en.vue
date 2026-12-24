<template>
    <view>
        <c @close="close" :showClose="false">
            <v class="a0t">
                <v @tap.native.stop.prevent="close" class="g0"></v>
                <block v-if="!isSubscribed && needGoToMpSubscribe">
                    <v class="t">订阅公众号+主播，下单更方便</v>
                    <v class="dd">订阅后第一时间推送消息哦</v>
                </block>
                <block v-else-if="isSubscribed && needGoToMpSubscribe">
                    <v class="t">关注公众号，下单更方便</v>
                    <v class="dd">关注后第一时间推送消息哦</v>
                </block>
                <block v-else>
                    <v class="t">订阅主播，下单更方便</v>
                    <v class="dd">订阅后第一时间推送信息哦</v>
                </block>
                <v @tap.native="subscribeLive" class="btn">我知道了，去订阅</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        isSubscribed: [2, false],
        needGoToMpSubscribe: [2, false]
    },
    d: {},
    m: {
        close() {
            this.t('close');
        },
        subscribeLive() {
            this.t('subscribeLive');
        }
    }
});
</script>
<style>
.a0t {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-bottom: 32rpx;
    position: relative;
    width: 590rpx;
}
.a0t .g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b4e4.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    border: 24rpx solid transparent;
    box-sizing: initial;
    height: 24rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 24rpx;
}
.a0t .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    height: 34rpx;
    line-height: 34rpx;
    margin-top: 52rpx;
}
.a0t .dd {
    color: #58595b;
    font-size: 32rpx;
    font-weight: 400;
    height: 32rpx;
    line-height: 32rpx;
    margin-top: 44rpx;
}
.a0t .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    margin-top: 66rpx;
    width: 526rpx;
}
</style>
