<template>
    <view>
        <c useDefaultBg @close="close" closeType="inner" styles="width:580rpx;height:478rpx;">
            <v class="o">
                <v class="apm"></v>
                <v class="t">{{ useAward ? '奖励发放成功' : '采纳成功' }}</v>
                <v class="h1">{{ useAward ? '转发到群聊，让团员查看该晒单' : '转发到群聊告诉大家' }}</v>
                <button class="b-" :data-info="shareInfo" openType="share">立即转发</button>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        useAward: [2, false],
        shareInfo: [3, {}]
    },
    d: {},
    m: {
        close() {
            this.t('close');
        },
        share() {
            this.t('share');
        }
    }
});
</script>
<style>
button,
button::after {
    border: none;
    margin: 0;
}
.o {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding-top: 56rpx;
}
.o .apm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6b1a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    margin-bottom: 32rpx;
    width: 108rpx;
}
.o .t {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
    margin-bottom: 20rpx;
}
.o .h1 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-bottom: 48rpx;
}
.o .b- {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 516rpx;
}
</style>
