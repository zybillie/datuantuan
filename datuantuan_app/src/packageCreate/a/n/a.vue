<template>
    <view>
        <v @tap.native="handleClick" class="doo">
            <v class="dop ll">设置首单优惠促进新团员下单，收获好口碑</v>
            <v class="dop">
                查看案例
                <v class="d d7"></v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var e = require('../../../c');
var r = require('../../$/gk');
(0, e.p)({
    p: {},
    d: {},
    m: {
        handleClick() {
            var d = getCurrentPages() || [];
            var n = d.findIndex((d) => e.L.web.includes(d.route) && decodeURIComponent(d.options.src || '').includes(r.h.orderCouponTeach));
            if (n >= 0) {
                (0, e.dy)({
                    delta: d.length - (n + 1)
                });
            } else {
                (0, e.eC)({
                    path: r.h.orderCouponTeach
                });
            }
        }
    }
});
</script>
<style>
.doo {
    background-color: #fff9e4;
    color: #9c9c9c;
    font-size: 26rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 24rpx 32rpx;
}
.doo,
.doo .dop {
    align-items: center;
    display: flex;
}
.doo .dop.ll {
    color: #ff6722;
}
.doo .d7 {
    background-position: 50% 50%;
    background-size: cover;
    height: 18rpx;
    margin-left: 8rpx;
    width: 10rpx;
}
</style>
