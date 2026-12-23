<template>
    <view>
        <text
            @tap="addGoods"
            class="dyq"
            :data-in-view-index="inViewIndex"
            data-source="goods"
            :data-tab="tab"
            v-if="
                editControl[EDIT_CONFIG.canEditGoodsInfo] &&
                editControl[EDIT_CONFIG.canAddGoodsByEdit] &&
                tabsMap[tab].list.length < MAX_GOODS_LENGTH &&
                tab !== displayMarketTabKey
            "
        >
            添加
        </text>
    </view>
</template>

<style></style>
