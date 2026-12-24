<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsSku" v-if="false">
            <v
                @tap.native="onGoodsSpecLineClick"
                class="dot"
                :data-edit-key="EDIT_CONFIG.canEditSkuInfo"
                :data-focus="item + '_sku'"
                :data-message="goodsMap[item].disableEditGoodsMsg"
                :data-unique="item"
            >
                <v class="bfw j2">{{ '名称' }}</v>
                <block v-if="goodsMap[item].needGoToMulSku">
                    <v class="c2x">
                        <v class="c2z" v-for="(specItem, index) in goodsMap[item].skuInfoList" :key="index">
                            <text v-if="specItem.parentName && specItem.parentName !== '默认规格'">{{ specItem.parentName }}:</text>

                            <text v-for="(specName, idx) in specItem.specList" :key="idx">{{ idx !== 0 ? ',' : '' }}{{ specName.name }}</text>
                        </v>
                    </v>
                    <v class="d don" v-if="isSupplyChain"></v>
                    <v data-force class="don" v-else-if="!goodsMap[item].disableEditGoodsMsg && editControl[EDIT_CONFIG.canEditMultiSpecs]">修改多规格</v>
                </block>
                <v class="c2x" v-else-if="isSupplyChain">
                    <v class="dr_">{{ (goodsMap[item].skuInfoList[0].specList[0] && goodsMap[item].skuInfoList[0].specList[0].name) || '' }}</v>
                </v>
                <block v-else>
                    <v class="c2x">
                        <v class="dr_" v-if="goodsMap[item].disableEditQuantityMsg || goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditSkuInfo]">
                            {{ goodsMap[item].skuInfoList[0].specList[0].name }}
                        </v>
                        <input
                            @blur="onGoodsSkuSpecBlur"
                            @input="onGoodsInfoEdit"
                            class="dr_"
                            confirmType="next"
                            :data-focus="item + '_sku'"
                            data-target="skuInfoList[0].specList[0].name"
                            :data-unique="item"
                            :placeholder="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS ? '请输入角色等' : '请输入尺寸，颜色等'"
                            placeholderClass="c"
                            :value="goodsMap[item].skuInfoList[0].specList[0].name"
                            v-else
                        />
                    </v>
                    <v
                        data-add-new
                        data-force
                        class="don"
                        v-if="!goodsMap[item].disableEditGoodsMsg && editControl[EDIT_CONFIG.canEditMultiSpecs] && editControl[EDIT_CONFIG.canEditSkuInfo]"
                    >
                        添加多规格
                    </v>
                </block>
            </v>
        </block>
    </view>
</template>

<style></style>
