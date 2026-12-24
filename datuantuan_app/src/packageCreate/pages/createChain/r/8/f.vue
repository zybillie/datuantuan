<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsPrice" v-if="false">
            <v
                @tap.native="onGoodsSpecLineClick"
                class="dot d01"
                :data-edit-key="EDIT_CONFIG.canEditPrice"
                :data-focus="item + '_priceInYuan'"
                data-from="price"
                :data-message="goodsMap[item].disableEditGoodsMsg"
                :data-unique="item"
            >
                <v class="dz5">
                    <text class="bfw" v-if="isSupplyChain || (activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER && commissionConfigType === COMMISSION_CONFIG_TYPE.FREE_PRICING)">
                        团购价
                        <text class="dz8">(¥)</text>
                    </text>
                    <text class="bfw" v-else>
                        {{ name }}
                        <text class="dz8">(¥)</text>
                    </text>
                    <v class="c2x">
                        <block v-if="goodsMap[item].needGoToMulSku">
                            <v class="ll">
                                <block v-if="goodsMap[item].priceInterval[0] !== goodsMap[item].priceInterval[1]">
                                    {{ goodsMap[item].priceInterval[0] }}-{{ goodsMap[item].priceInterval[1] }}
                                </block>
                                <block v-else>{{ goodsMap[item].priceInterval[0] }}</block>
                            </v>
                            <v class="ds4" v-if="editControl[EDIT_CONFIG.showSupplyChainPremiun] && !goodsMap[item].hasLimitPriceSku">
                                <block v-if="!goodsMap[item].useSupplyChainPremiun">已设置自定义价格</block>
                                <block v-else-if="goodsMap[item].supplyChainPremiun === SUPPLY_CHAIN_PREMIUN">默认{{ SUPPLY_CHAIN_PREMIUN }}%进货价，点击可修改</block>
                                <block v-else>已选{{ goodsMap[item].supplyChainPremiun }}%进货价</block>
                            </v>
                        </block>
                        <block v-else>
                            <v>
                                <v
                                    class="dr_ ll"
                                    v-if="
                                        goodsMap[item].disableEditGoodsMsg ||
                                        !editControl[EDIT_CONFIG.canEditPrice] ||
                                        canFreeSignUp ||
                                        goodsMap[item].skuList[0].scPriceLimitStatus ||
                                        (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isPriceRestrict)
                                    "
                                >
                                    {{ goodsMap[item].skuList[0].priceInYuan }}
                                </v>
                                <input
                                    @blur="onPriceInYuanBlur"
                                    @input="L"
                                    class="dr_ ll"
                                    data-max="500000"
                                    :data-path="'goodsMap.' + item + '.skuList[0].priceInYuan'"
                                    data-type="price"
                                    :data-unique="item"
                                    :placeholder="'请输入价格，需低于11元' || '请输入价格'"
                                    placeholderClass="c"
                                    style="font-size: 30rpx"
                                    type="digit"
                                    :value="goodsMap[item].skuList[0].priceInYuan"
                                    v-else
                                />
                            </v>
                            <v class="ds4" v-if="isSupplyChain">最高为市场价的{{ maxSupplyChainPremiun }}%</v>
                        </block>
                    </v>
                    <v class="d don" v-if="goodsMap[item].needGoToMulSku"></v>
                </v>
                <v class="d02" v-if="editControl[EDIT_CONFIG.showSupplyChainPremiun] && !goodsMap[item].hasLimitPriceSku">
                    <v @tap.native.stop.prevent="handleQuickModifySupplyChain" class="dz_" :data-unique="item">
                        <v :class="'dz- ' + (goodsMap[item].supplyChainPremiun === 110 ? 'cyy' : '')" data-percent="10">进货价+10%</v>
                        <v :class="'dz- ' + (goodsMap[item].supplyChainPremiun === 115 ? 'cyy' : '')" data-percent="15">进货价+15%</v>
                        <v :class="'dz- ' + (goodsMap[item].supplyChainPremiun === 120 ? 'cyy' : '')" data-percent="20">进货价+20%</v>
                    </v>
                </v>
            </v>
        </block>
    </view>
</template>

<style></style>
