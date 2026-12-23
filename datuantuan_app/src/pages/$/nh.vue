<template>
    <view>
        <v :class="'qb __size-' + fontSizeRpx">
            <block v-if="afterDiscountPriceYuan && afterDiscountPriceYuan !== '0' && afterDiscountPriceYuan !== orderPriceYuan">
                <text class="fb5">
                    <text class="hdn">券后</text>
                    ¥
                    <text class="azy">{{ afterDiscountPriceYuan }}</text>
                </text>
                <text class="hdo">券前¥{{ orderPriceYuan }}</text>
            </block>
            <text class="fb5" v-else-if="afterDiscountPriceYuan && afterDiscountPriceYuan !== '0'">
                ¥
                <text class="azy">{{ afterDiscountPriceYuan }}</text>
            </text>
            <text class="fb5" v-else>
                ¥
                <text class="azy">{{ skuTotalPriceYuan }}</text>
            </text>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var r = require('../../c');
(0, r.p)({
    p: {
        afterDiscountPriceYuan: [0, ''],
        orderPriceYuan: [0, ''],
        skuPrice: [1, 0],
        skuNum: [1, 1],
        fontSizeRpx: [1, 32]
    },
    observers: {
        'skuPrice, skuNum': function (u, e) {
            this.s({
                skuTotalPriceYuan: r.N.price(u * e || 0, 100)
            });
        }
    },
    d: {
        skuTotalPriceYuan: ''
    }
});
</script>
<style>
.azy {
    font-family: ktt-number;
    font-weight: 400;
}
.qb {
    align-items: center;
    display: flex;
}
.qb .fb5 {
    color: #ff6722;
    font-size: calc(34rpx * var(--ktt-font-scale, 1));
    font-weight: 700;
    line-height: calc(1 * var(--ktt-font-scale, 1));
}
.qb .fb5 .hdn {
    margin-right: 4rpx;
}
.qb .hdo {
    color: #9c9c9c;
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    line-height: calc(1 * var(--ktt-font-scale, 1));
    margin-left: 8rpx;
}
.qb.__size-28 .fb5 {
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
}
.qb.__size-28 .fb5 .hdn {
    margin-right: 2rpx;
}
.qb.__size-28 .hdo {
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
    margin-left: 6rpx;
}
</style>
