<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsWeight" v-if="false">
            <v class="dot">
                <text class="bfw">
                    重量
                    <text class="dz8">(kg)</text>
                </text>
                <v class="c2x">
                    <v class="dr_" v-if="goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditGoodsInfo]">{{ goodsMap[item].weight || '' }}</v>
                    <input
                        @blur="handleStandardBlur"
                        @input="L"
                        class="dr_"
                        data-max="999.999"
                        data-max-message="商品重量不能超过999.999kg"
                        :data-path="'goodsMap.' + item + '.weight'"
                        data-type="weight"
                        :data-unique="item"
                        placeholder="请输入商品重量(含包装)"
                        placeholderClass="c"
                        style="font-size: 30rpx"
                        type="digit"
                        :value="goodsMap[item].weight || null"
                        v-else
                    />
                </v>
            </v>
        </block>
    </view>
</template>

<style></style>
