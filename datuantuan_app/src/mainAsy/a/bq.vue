<template>
    <view>
        <c @close="cancel" closeType="inner">
            <v class="a72">
                <v class="a73"></v>
                <v class="dd">
                    您有明星团订单
                    <text class="a74">即将逾期发货</text>
                </v>
                <v class="dd">
                    请尽快处理
                    <text class="a75">(如已处理请忽略)</text>
                </v>
                <v @tap.native="confirm" class="btn">去处理</v>
                <v @tap.native="cancel" class="a76">稍后处理</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        cancel() {
            this.t('close');
        },
        confirm() {
            (0, t.O)({
                url: t.L.unAppointmentOrderList
            });
            this.cancel();
        }
    }
});
</script>
<style>
.a72 {
    background-color: #fff;
    border-radius: 16rpx;
    height: 540rpx;
    padding-top: 56rpx;
    width: 580rpx;
}
.a72 .a73 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1a33.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 128rpx;
    margin: 0 auto 32rpx;
    width: 128rpx;
}
.a72 .dd {
    color: #151516;
    font-size: 34rpx;
    text-align: center;
}
.a72 .dd .a74 {
    color: #ff6722;
}
.a72 .dd .a75 {
    color: #9c9c9c;
}
.a72 .btn {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin: 48rpx auto 24rpx;
    text-align: center;
    width: 516rpx;
}
.a72 .a76 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    text-align: center;
}
</style>
