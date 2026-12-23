<template>
    <view>
        <v data-force-render @tap.native.stop.prevent="handleSelectBarClick" class="dot d04" data-target="multiLimitBuyIndex" :data-unique="item">
            <text class="bfw">可购数量</text>
            <v class="c2x">
                <text
                    :class="
                        'cyy dsg ' +
                        (goodsMap[item].multiLimitBuyIndex[0] ? 'dsh' : '') +
                        ' ' +
                        (!editControl[EDIT_CONFIG.canEditGoodsInfo] || goodsMap[item].goodsConfig[EditKey.multiLimitBuyIndex][EditConfigKey.canEdit] ? 'd0a' : '')
                    "
                >
                    {{ LIMIT_BUY_MUTLI_OPTIONS[goodsMap[item].multiLimitBuyIndex[0]][goodsMap[item].multiLimitBuyIndex[1]] }}
                </text>
            </v>
            <v class="d don"></v>
        </v>
    </view>
</template>

<style></style>
