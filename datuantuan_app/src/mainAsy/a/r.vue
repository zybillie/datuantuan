<template>
    <view>
        <c @close="handleClose" closeType="act">
            <v class="a4q">
                <v class="a4r">{{ MONTH[info.month - 1] }}月榜新团长得现金奖励</v>
                <v class="g5">
                    <text class="eo">¥</text>
                    {{ info.feeAmount }}
                </v>
                <v class="a4s">已自动打款到【个人中心-余额】</v>
                <v @tap.native="tN" class="btn"></v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        info: [3, {}]
    },
    d: {
        MONTH: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        handleClose() {
            this.t('close');
        },
        tN() {
            this.handleClose();
            (0, e.O)({
                url: e.L.inviteToMakeMoneyV3
            });
        }
    }
});
</script>
<style>
.a4q {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cf81.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
    flex-direction: column;
    height: 588rpx;
    justify-content: flex-start;
    line-height: 1;
    padding-top: 36rpx;
    width: 592rpx;
}
.a4r {
    color: #b98547;
    font-size: 28rpx;
}
.g5 {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 96rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 118rpx;
}
.g5 .eo {
    font-size: 56rpx;
    margin-right: 3rpx;
}
.a4s {
    color: #fff;
    font-size: 24rpx;
    margin-top: 88rpx;
    opacity: 0.6;
}
.btn {
    height: 96rpx;
    margin-top: 40rpx;
    width: 536rpx;
}
</style>
