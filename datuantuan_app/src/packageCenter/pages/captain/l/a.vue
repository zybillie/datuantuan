<template>
    <view>
        <v @tap.native="CY" class="gk dr">
            <v class="akg">
                <v class="gp">￥</v>
                <v class="g5">{{ discountAmount }}</v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../e/bv/e';
var a = require('../../../../c');
(0, a.p)({
    p: {
        shareMarketingSn: [0, ''],
        discountAmount: [1, 0]
    },
    m: {
        CY() {
            var { shareMarketingSn: r } = this;
            (0, a.O)({
                url: a.L.fissionCouponLanding,
                params: {
                    share_marketing_sn: r
                }
            });
        }
    }
});
</script>
<style>
.gk {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cd83.gif');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    bottom: var(--widget-bottom);
    display: flex;
    flex-direction: column;
    height: 108rpx;
    justify-content: center;
    left: 0;
    left: auto;
    position: absolute;
    position: fixed;
    right: 16rpx;
    top: 0;
    top: auto;
    width: 108rpx;
    z-index: 200;
}
.gk .akg {
    color: #f22424;
    font-family: PingFangSC-Medium;
    font-size: 16rpx;
    font-weight: 600;
    text-align: justify;
    transform: translateY(-22rpx);
}
.gk .akg .g5,
.gk .akg .gp {
    display: inline-block;
}
.gk .akg .g5 {
    font-size: 32rpx;
}
</style>
