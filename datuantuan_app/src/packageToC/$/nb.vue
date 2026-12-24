<template>
    <view>
        <v class="hcw">
            <v class="hcz"></v>
            <v class="t">支付完成</v>
            <v class="dd">好物大家一起买，赶快分享到群聊喊你的小伙伴一起来购买吧</v>
            <button class="b-" openType="share">分享到群聊</button>
            <v @tap.native="goOrderDetail" class="hc0">查看订单详情</v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    m: {
        goOrderDetail() {
            this.t('goOrderDetail');
        }
    }
});
</script>
<style>
button,
button::after {
    border: none;
}
.hcw {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 48rpx 44rpx 40rpx;
    position: relative;
}
.hcw .hcz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8eda.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 96rpx;
    margin: 0 auto;
    width: 96rpx;
}
.hcw .t {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 24rpx;
}
.hcw .dd,
.hcw .t {
    text-align: center;
}
.hcw .dd {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 16rpx;
}
.hcw .b- {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    margin-top: 40rpx;
    width: 100%;
}
.hcw .hc0 {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 24rpx;
    text-align: center;
}
</style>
