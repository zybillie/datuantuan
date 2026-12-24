<template>
    <view>
        <c useDefaultBg :showClose="false">
            <v class="v2" v-if="type === 'push'">
                <v class="apm"></v>
                <v class="t">推单成功</v>
                <v class="h1">
                    <v>供货商已收到采购信息，</v>
                    <v>您可选择采购订单去结算并支付</v>
                </v>
                <v @tap.native="handleComplete" class="lm">完成</v>
                <v @tap.native="goPurchaseList" class="aqa">查看采购订单</v>
            </v>
            <v class="v2" v-else-if="type === 'purchase'">
                <v class="apm"></v>
                <v class="t">提交成功</v>
                <v class="h1">
                    <v>结算单提交成功，</v>
                    <v>待供货商确认后再支付</v>
                </v>
                <v @tap.native="handleComplete" class="lm">完成</v>
                <v @tap.native="goHasPurchaseList" class="aqa">查看结算单</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        type: [0, '']
    },
    d: {},
    lifetimes: {},
    m: {
        handleComplete() {
            this.t('complete');
        },
        goPurchaseList() {
            this.t('goPurchaseList');
        },
        goHasPurchaseList() {
            this.t('goHasPurchaseList');
        }
    }
});
</script>
<style>
.v2 {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 48rpx 32rpx 36rpx;
}
.v2 .apm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/123b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 112rpx;
    margin-bottom: 32rpx;
    width: 112rpx;
}
.v2 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-bottom: 20rpx;
}
.v2 .h1 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-bottom: 48rpx;
    text-align: center;
}
.v2 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-bottom: 12rpx;
}
.v2 .aqa,
.v2 .lm {
    text-align: center;
    width: 100%;
}
.v2 .aqa {
    color: #58595b;
    font-size: 26rpx;
    line-height: 50rpx;
}
</style>
