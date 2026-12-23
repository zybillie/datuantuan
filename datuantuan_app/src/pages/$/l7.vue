<template>
    <view>
        <c :showClose="false">
            <v>
                <v class="bqr">
                    <v @tap.native.stop.prevent="close" class="g0"></v>
                    <v class="bpd">
                        <v class="bgt">跟团失败，退款中</v>
                        <v class="bgv">由于您超时支付导致跟团失败，该订单金额预计3~5分钟原路退还，您可以重新下单哦~</v>
                        <v @tap.native="confirm" class="bgw">重新下单</v>
                    </v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var e = require('../../c');
var t = require('./av.js');
(0, e.p)({
    attached() {
        this.$impr({
            page_el_sn: t.t.payTimeoutPop
        });
    },
    m: {
        close() {
            this.$click({
                page_el_sn: t.t.payTimeoutClose
            });
            this.t('close');
        },
        confirm() {
            this.$click({
                page_el_sn: t.t.payTimeoutConfirm
            });
            this.t('close');
        }
    }
});
</script>
<style>
.bqr {
    background-color: #fff;
    border-radius: 16rpx;
    padding-bottom: 24rpx;
    position: relative;
    width: 580rpx;
}
.bqr .g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/314c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx;
    height: 94rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 94rpx;
}
.bqr .bpd {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding-top: 56rpx;
    width: 100%;
}
.bqr .bpd .bgt {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    text-align: center;
}
.bqr .bpd .bgv {
    color: #58595b;
    font-size: 28rpx;
    margin: 20rpx auto 0;
    text-align: center;
    width: 482rpx;
}
.bqr .bpd .bgw {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    margin: 50rpx auto 0;
    text-align: center;
    width: 516rpx;
}
</style>
