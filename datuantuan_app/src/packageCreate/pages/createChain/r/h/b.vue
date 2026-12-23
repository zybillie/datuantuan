<template>
    <view>
        <text @tap="deleteGoods" class="dyq" :data-in-view-index="inViewIndex" :data-index="inGoodsIndex" :data-unique="item" v-if="editControl[EDIT_CONFIG.canDeleteGoods]">
            删除
        </text>
    </view>
</template>

<style></style>
