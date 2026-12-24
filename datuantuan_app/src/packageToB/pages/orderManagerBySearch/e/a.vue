<template>
    <view>
        <swiper autoplay circular vertical class="t_" :duration="500" :interval="5000">
            <swiper-item @touchmove.stop.prevent="bG">
                <v class="h62">
                    建议引导团员扫码核销或确认收货
                    <v @tap.native.stop.prevent="X7" class="btn">查看指南</v>
                </v>
            </swiper-item>
            <swiper-item @touchmove.stop.prevent="bG">
                <xa text="了解商品核销情况"></xa>
            </swiper-item>
        </swiper>
    </view>
</template>

<script>
import xa from '../../../a/q/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    m: {
        bG() {},
        X7() {
            (0, e.T)({
                pageName: 'ktt_order_fullfill_improve_guide'
            });
        }
    }
});
</script>
<style>
.t_ {
    background-color: #fff9e4;
    height: 70rpx;
    width: 100%;
}
.t_ .h62 {
    height: 100%;
    justify-content: space-between;
    line-height: 34rpx;
    padding: 0 24rpx;
}
.t_ .h62,
.t_ .h62 .btn {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
}
.t_ .h62 .btn {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    width: 136rpx;
}
</style>
