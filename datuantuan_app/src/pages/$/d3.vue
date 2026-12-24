<template>
    <view>
        <v
            :class="'agr __' + (goodsItemTools.getGoodsQuantity(isB, goodsInfo) && showGoodsStock.showQuantityStress(goodsInfo, isB, true) && 'stress')"
            v-if="showGoodsStock.canShow(isB, showGoodsStockType, goodsInfo, authGoodsStock).status"
        >
            <text v-if="goodsInfo.isGoodsBlocked">商品屏蔽中</text>
            <text v-else-if="goodsInfo.isOffShelves">已下架</text>
            <text v-else-if="goodsInfo.hadEndGoodsSpike">秒杀已结束</text>
            <text v-else-if="goodsInfo.quantityType === 1">{{ isB ? '库存不限' : '剩100+件' }}</text>
            <text v-else-if="goodsItemTools.getGoodsQuantity(isB, goodsInfo) >= 100">剩{{ isB ? goodsItemTools.getGoodsQuantity(isB, goodsInfo) : '100+' }}件</text>
            <text class="agq" v-else-if="showGoodsStock.canShow(isB, showGoodsStockType, goodsInfo, authGoodsStock).text">
                {{ showGoodsStock.canShow(isB, showGoodsStockType, goodsInfo, authGoodsStock).text }}
            </text>
            <text v-else>
                {{ goodsItemTools.getGoodsQuantity(isB, goodsInfo) <= 20 ? '仅剩' : '剩' }}
                <text class="agp">{{ goodsItemTools.getGoodsQuantity(isB, goodsInfo) }}</text>
                件
            </text>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var o = require('../../c');
var s = require('./fq.js');
(0, o.p)({
    p: {
        goodsInfo: [3, {}],
        isB: [2, false],
        showGoodsStockType: [1, s.S.LIMIT_20_SHOW],
        authGoodsStock: [2, false]
    },
    d: {},
    m: {}
});
</script>
<style>
.agr {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.5);
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 40rpx;
    justify-content: center;
    width: 100%;
}
.agr.__stress {
    background-color: rgba(255, 103, 34, 0.7);
}
.agr .agp {
    margin: 0 2rpx;
}
.agr .agq {
    margin-bottom: 32rpx;
}
</style>
