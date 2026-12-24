<template>
    <view>
        <v class="doq" v-if="goodsInfo.goodsId || goodsInfo.goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">
            (
            <block v-if="goodsInfo.goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">本团已售</block>
            <block v-else>已{{ groupName }}</block>
            <text class="ll">{{ goodsInfo.soldQuantity || 0 }}件</text>
            ，
            <text v-if="goodsInfo.reserveQuantity > 0">
                支付中
                <text class="ll">{{ goodsInfo.reserveQuantity || 0 }}件</text>
                ，
            </text>
            可售卖数量
            <text class="ll" v-if="goodsInfo.quantityType === 1">不限</text>
            <block v-else-if="goodsInfo.goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">
                <text class="ll">{{ goodsInfo.quantity }}</text>
                件
            </block>
            <block v-else>
                <text class="ll">{{ goodsInfo.totalQuantity - goodsInfo.soldQuantity - goodsInfo.reserveQuantity }}</text>
                件
            </block>
            )
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var r = require('../../c');
(0, require('../../../c').p)({
    p: {
        goodsInfo: [3, {}],
        groupName: [0, '团']
    },
    d: {
        GOODS_MATERIAL_TYPE: r.h
    }
});
</script>
<style>
.doq {
    color: #58595b;
    font-size: 26rpx;
}
.ll {
    color: #ff6722;
}
</style>
