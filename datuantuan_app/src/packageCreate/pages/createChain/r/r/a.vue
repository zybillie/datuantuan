<template>
    <view>
        <v class="dze">
            <v class="b8-">抽奖设置</v>
        </v>
        <v @tap.native="canEditLotterySetBlock" :class="'dz3 ' + (isChainSettingBlockExpended ? '' : 'dz4')">
            <v @tap.native.stop.prevent="toggleLotterySetPanel" class="dot d0q d0y">
                <v class="bfw">开奖方式</v>
                <v class="dym">
                    <block v-if="lotterySetData.publicTimeStr">
                        <v>{{ publicTypeTextMap[lotterySetData.publicType] }}</v>
                        <v class="d0z">{{ lotterySetData.publicTimeStr }}</v>
                    </block>
                    <v class="dps" v-else>未设置</v>
                    <v class="d"></v>
                </v>
            </v>
            <v :class="'dot d0q d00 ' + (isChainSettingBlockExpended ? '' : 'd0h')">
                <v class="bfw">中奖人数</v>
                <v class="c2x">
                    <input
                        @blur="handleStandardBlur"
                        @input="handleStandardBlur"
                        class="dr_"
                        data-path="lotterySetData.luckyMemberNum"
                        data-type="number"
                        :disabled="!editControl[EDIT_CONFIG.editLotterySet]"
                        placeholder="输入人数"
                        placeholderClass="c"
                        type="number"
                        :value="lotterySetData.luckyMemberNum || null"
                    />
                </v>
            </v>
        </v>
    </view>
</template>

<style></style>
