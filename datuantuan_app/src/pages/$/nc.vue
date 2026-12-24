<template>
    <view>
        <v class="hcw">
            <v class="hcz"></v>
            <v class="t">兑换成功</v>
            <v class="dd">转发到群聊，通知团长你已兑换，尽快发货</v>
            <button @tap="gotoShare" class="b-" openType="share">分享到群聊</button>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    m: {
        gotoShare() {
            this.t('gotoShare');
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
    padding: 12rpx 0 0;
    position: relative;
}
.hcw .hcz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8eda.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    margin: 0 auto;
    width: 108rpx;
}
.hcw .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    padding: 32rpx 0;
}
.hcw .dd,
.hcw .t {
    text-align: center;
}
.hcw .dd {
    color: #58595b;
    font-size: 28rpx;
    padding: 0 32rpx;
}
.hcw .b- {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    margin: 48rpx 32rpx 12rpx;
}
</style>
