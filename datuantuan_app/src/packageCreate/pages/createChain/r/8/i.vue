<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="quantity" v-if="false">
            <v
                @tap.native="onGoodsSpecLineClick"
                class="dot"
                :data-edit-key="EDIT_CONFIG.canEditGoodsInfo"
                data-from="quantity"
                :data-message="goodsMap[item].disableEditGoodsMsg"
                :data-unique="item"
                v-if="goodsMap[item].needGoToMulSku"
            >
                <text class="bfw">{{ '名称' }}</text>
                <v class="c2x">
                    <v>
                        {{ goodsMap[item].skuList.length }}个规格，
                        <text class="dr4 ll" v-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">库存同步</text>
                        <block v-else>
                            <text v-if="goodsMap[item].quantityType === 1">不限</text>
                            <text v-else>共{{ goodsMap[item].totalQuantity }}个</text>
                        </block>
                    </v>
                    <v class="s- ll">
                        (
                        <block v-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">本团已售</block>
                        <block v-else>已团</block>
                        <text class="ll dyk">{{ goodsMap[item].totalSoldQuantity || 0 }}</text>
                        件，
                        <text v-if="goodsMap[item].totalReserveQuantity > 0">
                            支付中
                            <text class="ll">{{ goodsMap[item].totalReserveQuantity || 0 }}件</text>
                            ，
                        </text>
                        可售卖数量
                        <text class="ll" v-if="goodsMap[item].quantityType === 1">不限</text>
                        <text class="ll" v-else-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">{{ goodsMap[item].quantity }}件</text>
                        <text class="ll" v-else>{{ goodsMap[item].totalQuantity - (goodsMap[item].totalSoldQuantity || 0) - (goodsMap[item].totalReserveQuantity || 0) }}件</text>
                        )
                    </v>
                </v>
                <v class="d don"></v>
            </v>
            <v
                @tap.native="onGoodsSpecLineClick"
                class="dot"
                :data-edit-key="EDIT_CONFIG.canEditGoodsInfo"
                :data-focus="item + '_quantity'"
                :data-message="goodsMap[item].disableEditGoodsMsg"
                :data-unique="item"
                v-else
            >
                <text class="bfw">{{ '名称' }}</text>
                <v class="c2x">
                    <input
                        data-force-render
                        @blur="onQuantityModifyBlur"
                        @input="onGoodsInfoEdit"
                        :class="'dr_ ' + (goodsMap[item].goodsId ? 'll' : '')"
                        :data-focus="item + '_quantity'"
                        :data-quantity-value="goodsMap[item].skuList[0].totalQuantity"
                        data-target="skuList[0].totalQuantity"
                        :data-unique="item"
                        placeholder="不限"
                        placeholderClass="c"
                        type="number"
                        :value="goodsMap[item].skuList[0].quantityType === 1 ? '' : goodsMap[item].skuList[0].totalQuantity"
                        v-if="
                            !(goodsMap[item].disableEditQuantityMsg || goodsMap[item].disableEditGoodsMsg) &&
                            editControl[EDIT_CONFIG.canEditGoodsInfo] &&
                            editControl[EDIT_CONFIG.canEditQuantity]
                        "
                    />
                    <v class="modify-quantity-input" v-else>
                        <text class="dr4 ll" v-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">库存同步</text>
                        <block v-else>{{ goodsMap[item].skuList[0].quantityType === 1 ? '不限' : goodsMap[item].skuList[0].totalQuantity }}</block>
                    </v>
                    <v class="s- ll" v-if="goodsMap[item].goodsId || goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">
                        (
                        <block v-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">本团已售</block>
                        <block v-else>已团</block>
                        <text class="ll dyk">{{ goodsMap[item].skuList[0].soldQuantity || 0 }}</text>
                        件，
                        <text v-if="goodsMap[item].skuList[0].reserveQuantity > 0">
                            支付中
                            <text class="ll">{{ goodsMap[item].skuList[0].reserveQuantity || 0 }}件</text>
                            ，
                        </text>
                        可售卖数量
                        <text class="ll" v-if="goodsMap[item].skuList[0].quantityType === 1">不限</text>
                        <text class="ll" v-else-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">{{ goodsMap[item].quantity }}件</text>
                        <text class="ll" v-else>
                            {{ goodsMap[item].skuList[0].totalQuantity - goodsMap[item].skuList[0].soldQuantity - goodsMap[item].skuList[0].reserveQuantity }}件
                        </text>
                        )
                    </v>
                </v>
            </v>
        </block>
    </view>
</template>

<style></style>
