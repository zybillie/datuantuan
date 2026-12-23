<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsCostPrice" v-if="false">
            <v
                @tap.native="onGoodsSpecLineClick"
                class="dot"
                :data-edit-key="EDIT_CONFIG.canEditCostPrice"
                data-from="price"
                :data-message="goodsMap[item].disableEditGoodsMsg"
                :data-unique="item"
            >
                <text class="bfw">
                    成本价
                    <text class="dz8">(¥)</text>
                </text>
                <block v-if="goodsMap[item].needGoToMulSku">
                    <v class="c2x">
                        <block v-if="goodsMap[item].realCostPriceInterval[0] !== goodsMap[item].realCostPriceInterval[1]">
                            {{ goodsMap[item].realCostPriceInterval[0] }}-{{ goodsMap[item].realCostPriceInterval[1] }}
                        </block>
                        <block v-else-if="goodsMap[item].realCostPriceInterval[0] !== ''">{{ goodsMap[item].realCostPriceInterval[0] }}</block>
                        <text class="cyy dsg" v-else>用于利润核算，仅团长可见</text>
                    </v>
                    <v class="d don"></v>
                </block>
                <v class="c2x" v-else>
                    <v class="dr_" v-if="goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditCostPrice]">{{ goodsMap[item].skuList[0].costPriceInYuan }}</v>
                    <input
                        @blur="handleCostPriceBlur"
                        @input="handleCostPriceInput"
                        class="dr_"
                        :data-path="'goodsMap.' + item + '.skuList[0].costPriceInYuan'"
                        placeholder="用于利润核算，仅团长可见"
                        placeholderClass="c"
                        style="font-size: 30rpx"
                        type="digit"
                        :value="goodsMap[item].skuList[0].costPriceInYuan"
                        v-else
                    />
                </v>
            </v>
        </block>
    </view>
</template>

<style></style>
