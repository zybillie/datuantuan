<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsName" v-if="false">
            <v class="dot">
                <v class="bfw j2">{{ '名称' }}</v>
                <v class="c2x">
                    <v class="dr_" v-if="goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditGoodsName]">{{ goodsMap[item].goodsName }}</v>
                    <input
                        @blur="handleStandardBlur"
                        @focus="onGoodsNameFocus"
                        @input="onGoodsNameInput"
                        class="dr_"
                        confirmType="next"
                        :data-maxlength="120"
                        :data-maxmessage="'名称' + '不能超过120个字符'"
                        :data-path="'goodsMap.' + item + '.goodsName'"
                        :placeholder="'开始日期'"
                        placeholderClass="c"
                        :value="goodsMap[item].goodsName"
                        v-else
                    />
                </v>
            </v>
        </block>
    </view>
</template>

<style></style>
