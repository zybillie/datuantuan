<template>
    <view>
        <text
            @tap="pullOffGoods"
            :class="
                'dyq ' +
                (!editControl[EDIT_CONFIG.canEditGoodsInfo] || !editControl[EDIT_CONFIG.canGoodsPullOff] || goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE
                    ? 'ab'
                    : '')
            "
            :data-unique="item"
            v-if="!isSupplyChain && isModify && status !== ActivityStatus.PREVIEW && goodsMap[item].goodsId"
        >
            {{ goodsMap[item].goodsStatus !== ActivityGoodsStatus.OFF ? '下架' : '上架' }}
        </text>
    </view>
</template>

<style></style>
