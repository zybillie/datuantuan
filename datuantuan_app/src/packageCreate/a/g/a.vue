<template>
    <view>
        <v :class="'agr ' + (goodsInfo.quantityType !== 1 && goodsInfo.quantity <= 20 ? 'dnw' : '')">
            <text v-if="goodsInfo.quantityType === 1">库存不限</text>
            <text v-else-if="goodsInfo.quantity > 1000000 && goodsInfo.quantityType === 0">剩100w+件</text>
            <text v-else>
                {{ goodsInfo.quantity <= 20 ? '仅剩' : '剩' }}
                <text class="agp">{{ goodsInfo.quantity }}</text>
                件
            </text>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
(0, require('../../../c').p)({
    p: {
        goodsInfo: [3, {}]
    }
});
</script>
<style>
.agr {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.5);
    bottom: 0;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 40rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    width: 100%;
}
.agr.dnw {
    background-color: rgba(255, 103, 34, 0.7);
}
.agr .agp {
    margin: 0 2rpx;
}
</style>
