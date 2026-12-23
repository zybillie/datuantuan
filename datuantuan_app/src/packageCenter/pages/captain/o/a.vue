<template>
    <view>
        <c @close="close" closeType="act">
            <v class="hlg">
                <v class="ess">
                    <v class="left">
                        <v class="j2">店铺优惠券</v>
                        <v class="d1">领取后{{ couponInfo.duration }}天内有效</v>
                    </v>
                    <v class="right">
                        <v class="g5">
                            <text>¥</text>
                            {{ couponInfo.couponAmountYuan }}
                        </v>
                        <v class="dde">{{ couponInfo.eventType === 35 ? '无门槛' : '满' + couponInfo.couponThresholdYuan }}</v>
                    </v>
                </v>
                <v class="dl">该优惠可在该团长的团购中使用</v>
                <a @tap.native="close" src="wx/d837" vClass="btn"></a>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        couponInfo: [3, {}]
    },
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.hlg {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7dc1.png.slim.png');
    flex-direction: column;
    height: 654rpx;
    padding-top: 288rpx;
    width: 640rpx;
}
.hlg,
.hlg .ess {
    align-items: center;
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
}
.hlg .ess {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/437a.png.slim.png');
    height: 160rpx;
    justify-content: space-between;
    padding: 0 56rpx 0 160rpx;
    width: 576rpx;
}
.hlg .ess .j2 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.hlg .ess .d1 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.hlg .ess .g5 {
    color: #f83f46;
    font-family: ktt-number;
    font-size: 52rpx;
    line-height: 1;
}
.hlg .ess .g5 text {
    font-size: 36rpx;
}
.hlg .ess .dde {
    color: #f83f46;
    margin-top: 14rpx;
}
.hlg .dl,
.hlg .ess .dde {
    font-size: 24rpx;
    line-height: 1;
}
.hlg .dl {
    color: #fff;
    margin-top: 32rpx;
}
.hlg .btn {
    height: 96rpx;
    margin-top: 24rpx;
    width: 576rpx;
}
</style>
