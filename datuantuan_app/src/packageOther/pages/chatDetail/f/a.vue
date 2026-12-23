<template>
    <view>
        <v class="hvm">
            <v class="left">
                <v class="t">团长还未回复？</v>
                <v class="dl">点击订阅，团长回复及时通知，消息不遗漏！</v>
            </v>
            <v @tap.native.stop.prevent="handleSubscribe" :class="'btn ' + (isSubscribed ? 'fzk' : 'hvo')">{{ isSubscribed ? '已' : '' }}订阅</v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        isSubscribed: [2, false]
    },
    d: {},
    lifetimes: {
        attached() {}
    },
    m: {
        handleSubscribe() {
            this.isSubscribed || this.t('subscribe');
        }
    }
});
</script>
<style>
.hvm {
    align-items: center;
    background: #fff;
    border-radius: 8px;
    display: flex;
    justify-content: space-between;
    margin: 0 auto;
    padding: 32rpx;
    width: 702rpx;
}
.hvm .left {
    display: flex;
    flex-direction: column;
}
.hvm .left .t {
    color: #151516;
    font-size: 30rpx;
    line-height: 38rpx;
    margin-bottom: 16rpx;
}
.hvm .left .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
}
.hvm .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 48rpx;
    justify-content: center;
    line-height: 26rpx;
    position: relative;
    width: 110rpx;
}
.hvm .btn.hvo::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2279.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 18rpx;
    margin-right: 4rpx;
    width: 18rpx;
}
.hvm .btn.fzk {
    opacity: 0.5;
}
</style>
