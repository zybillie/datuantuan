<template>
    <view>
        <v @tap.native="handleChangeLogistics" class="dot d0q">
            <text class="bfw">{{ expressName }}</text>
            <v class="dym" v-if="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS">
                <v class="cyy" v-if="acgExpressInfoVo.acgExpressType">已设置</v>
                <v class="dps" v-else>未设置</v>
                <v class="d"></v>
            </v>
            <v class="dym" v-else>
                <v class="d3p" v-if="isNearbyGroup && maxUserCommAlarm && freqShowStore[FREQUENCY_SHOW_KEY.maxUserCommAlarm]">你可以创建{{ maxUserCommAlarm }}个小区</v>
                <v class="cyy" v-else-if="subActivityType === SUB_ACTIVITY_TYPE.LOCAL_LIFE">
                    <text>{{ selectedExpressValue }}</text>
                </v>
                <v :class="'cyy d09 ' + (editControl[EDIT_CONFIG.canEditLogistics] ? '' : 'd0-')" v-else>
                    <text>{{ selectedExpressValue }}</text>
                </v>
                <v class="d1h" v-if="useLastExpressType">{{ useLastExpressType === 'recommend' ? '推荐使用' : '沿用上次' }}</v>
                <v class="d"></v>
            </v>
        </v>
    </view>
</template>

<style></style>
