<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsIdentifier" v-if="false">
            <v
                @tap.native="onGoodsSpecLineClick"
                class="dot"
                :data-edit-key="EDIT_CONFIG.canEditGoodsInfo"
                data-from="identifier"
                :data-message="goodsMap[item].disableEditGoodsMsg"
                :data-unique="item"
            >
                <text class="bfw">商品编码</text>
                <block v-if="goodsMap[item].needGoToMulSku">
                    <v class="c2x">
                        <block v-if="externalSkuIdUtil.getExternalIdNum(goodsMap[item])">已设置{{ externalSkuIdUtil.getExternalIdNum(goodsMap[item]) }}个</block>
                        <text class="cyy dsg" v-else>用于供应链订单统计和追踪</text>
                    </v>
                    <v class="d don"></v>
                </block>
                <v class="c2x" v-else>
                    <v class="dr_" v-if="goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditGoodsInfo]">{{ goodsMap[item].skuList[0].externalSkuId }}</v>
                    <input
                        @blur="handleStandardBlur"
                        @input="L"
                        class="dr_"
                        data-maxlength="30"
                        data-maxlength-message="商品编码最多30个字符"
                        :data-path="'goodsMap.' + item + '.skuList[0].externalSkuId'"
                        placeholder="用于供应链订单统计和追踪"
                        placeholderClass="c"
                        style="font-size: 30rpx"
                        :value="goodsMap[item].skuList[0].externalSkuId"
                        v-else
                    />
                </v>
            </v>
        </block>
    </view>
</template>
<script module="externalSkuIdUtil" lang="wxs" src="@/packageCreate/e/c.wxs"></script>

<style></style>
