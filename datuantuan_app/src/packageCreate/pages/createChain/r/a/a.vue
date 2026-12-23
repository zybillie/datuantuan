<template>
    <view>
        <v class="dze">
            <v class="b8-">团购设置</v>
        </v>
        <v :class="'dz3 ' + (isChainSettingBlockExpended ? '' : 'dz4')">
            <!-- parse <include src="../j/a.wxml"></include> -->
            <block>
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
            </block>
            <!-- parse <include src="../j/c.wxml"></include> -->
            <block>
                <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
                <block name="group-time-picker" v-if="false">
                    <v class="cyy">
                        <g3
                            @change="'onEndTimeChange';"
                            :customTextColor="editControl[EDIT_CONFIG.canEditEndDateTime] && timeLimitEndAtStr ? '#07C160' : '#9C9C9C'"
                            :disabled="!editControl[EDIT_CONFIG.canEditEndDateTime] || (status === ActivityStatus.STOPPED && !editControl[EDIT_CONFIG.canEditEndDateTimeWhenEnd])"
                            :endTime="timeLimitEndAtStr"
                            :id="'group-time-picker-' + 'end'"
                            :showText="timeLimitEndAtStr || '未选择'"
                            :startTime="timeLimitStartAtStr"
                            :value="timeLimitEndAtStr || timeLimitStartAtStr"
                        >
                            <v class="d1a d1b" v-if="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS && 'end' === 'end'">团购结束后不可再调整排表或修改订单商品，请谨慎选择</v>
                            <v class="d1a" v-if="status === ActivityStatus.STOPPED && !hasResetGroupEndTime">
                                <v class="d4">本团购已过期，建议重置团购时间到今天</v>
                                <v @tap.native="resetGroupEndTime" class="btn">一键重置</v>
                            </v>
                        </g3>
                    </v>
                </block>
                <v
                    @tap.native="onTimeSettingBarClick"
                    :class="'dot d0q ' + (!isLotteryChain && (showTimeSelect || isModify) ? 'beh' : '')"
                    :data-edit-key="status === ActivityStatus.STOPPED ? EDIT_CONFIG.canEditEndDateTimeWhenEnd : EDIT_CONFIG.canEditEndDateTime"
                >
                    <v class="bfw">
                        <block v-if="isCoronaGroup">填写时间</block>
                        <block v-else-if="isLotteryChain">团截止时间</block>
                        <block v-else-if="isPreSaleChain">预售时间</block>
                        <block v-else>团购时间</block>
                    </v>
                    <v class="dym">
                        <v class="d07 lottery-end-time" v-if="isLotteryChain">
                            <!-- parse <template is="group-time-picker" :data="name:'end',value:endTimeStr,startTimeStr:startTimeStr,onChange:'onEndTimeChange',hasResetGroupEndTime:hasResetGroupEndTime,isStop:status===ActivityStatus.STOPPED,canEdit:editControl[EDIT_CONFIG.canEditEndDateTime],canEditEnd:editControl[EDIT_CONFIG.canEditEndDateTimeWhenEnd]"></template> -->
                            <block name="group-time-picker">
                                <v class="cyy">
                                    <g3
                                        @change="'onEndTimeChange';"
                                        :customTextColor="editControl[EDIT_CONFIG.canEditEndDateTime] && endTimeStr ? '#07C160' : '#9C9C9C'"
                                        :disabled="
                                            !editControl[EDIT_CONFIG.canEditEndDateTime] ||
                                            (status === ActivityStatus.STOPPED && !editControl[EDIT_CONFIG.canEditEndDateTimeWhenEnd])
                                        "
                                        :endTime="endTimeStr"
                                        :id="'group-time-picker-' + 'end'"
                                        :showText="endTimeStr || '未选择'"
                                        :startTime="startTimeStr"
                                        :value="endTimeStr || startTimeStr"
                                    >
                                        <v class="d1a d1b" v-if="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS && 'end' === 'end'">
                                            团购结束后不可再调整排表或修改订单商品，请谨慎选择
                                        </v>
                                        <v class="d1a" v-if="status === ActivityStatus.STOPPED && !hasResetGroupEndTime">
                                            <v class="d4">本团购已过期，建议重置团购时间到今天</v>
                                            <v @tap.native="resetGroupEndTime" class="btn">一键重置</v>
                                        </v>
                                    </g3>
                                </v>
                            </block>
                            <v class="d"></v>
                        </v>
                        <v class="d06" v-else-if="!showTimeSelect && !isModify">
                            <v class="d4">
                                <block v-if="isCoronaGroup">发布</block>
                                <block v-else>发团</block>
                                即开始，{{ groupDoingDays }}天后结束
                            </v>
                            <v class="d"></v>
                        </v>
                        <v class="gn5" v-else>
                            <v class="d07 cnc">
                                <v class="d4">开始</v>
                                <v class="d08">
                                    <!-- parse <template is="group-time-picker" :data="name:'start',value:startTimeStr,startTimeStr:timeLimitStartAtStr,endTimeStr:endTimeStr,onChange:'onStartTimeChange',hasResetGroupEndTime:hasResetGroupEndTime,isStop:status===ActivityStatus.STOPPED,canEdit:editControl[EDIT_CONFIG.canEditStartTime],canEditEnd:editControl[EDIT_CONFIG.canEditStartTimeWhenEnd]"></template> -->
                                    <block name="group-time-picker" v-if="false">
                                        <v class="cyy">
                                            <g3
                                                @change="'onEndTimeChange';"
                                                :customTextColor="editControl[EDIT_CONFIG.canEditEndDateTime] && endTimeStr ? '#07C160' : '#9C9C9C'"
                                                :disabled="
                                                    !editControl[EDIT_CONFIG.canEditEndDateTime] ||
                                                    (status === ActivityStatus.STOPPED && !editControl[EDIT_CONFIG.canEditEndDateTimeWhenEnd])
                                                "
                                                :endTime="endTimeStr"
                                                :id="'group-time-picker-' + 'end'"
                                                :showText="endTimeStr || '未选择'"
                                                :startTime="timeLimitStartAtStr"
                                                :value="endTimeStr || timeLimitStartAtStr"
                                            >
                                                <v class="d1a d1b" v-if="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS && 'end' === 'end'">
                                                    团购结束后不可再调整排表或修改订单商品，请谨慎选择
                                                </v>
                                                <v class="d1a" v-if="status === ActivityStatus.STOPPED && !hasResetGroupEndTime">
                                                    <v class="d4">本团购已过期，建议重置团购时间到今天</v>
                                                    <v @tap.native="resetGroupEndTime" class="btn">一键重置</v>
                                                </v>
                                            </g3>
                                        </v>
                                    </block>
                                    <v class="d"></v>
                                </v>
                            </v>
                            <v class="d07">
                                <v class="d4">结束</v>
                                <v class="d08">
                                    <!-- parse <template is="group-time-picker" :data="name:'end',value:endTimeStr,startTimeStr:startTimeStr,endTimeStr:timeLimitEndAtStr,onChange:'onEndTimeChange',hasResetGroupEndTime:hasResetGroupEndTime,isStop:status===ActivityStatus.STOPPED,canEdit:editControl[EDIT_CONFIG.canEditEndDateTime],canEditEnd:editControl[EDIT_CONFIG.canEditEndDateTimeWhenEnd],subActivityType:subActivityType,SUB_ACTIVITY_TYPE:SUB_ACTIVITY_TYPE"></template> -->
                                    <block name="group-time-picker" v-if="false">
                                        <v class="cyy">
                                            <g3
                                                @change="'onEndTimeChange';"
                                                :customTextColor="editControl[EDIT_CONFIG.canEditEndDateTime] && timeLimitEndAtStr ? '#07C160' : '#9C9C9C'"
                                                :disabled="
                                                    !editControl[EDIT_CONFIG.canEditEndDateTime] ||
                                                    (status === ActivityStatus.STOPPED && !editControl[EDIT_CONFIG.canEditEndDateTimeWhenEnd])
                                                "
                                                :endTime="timeLimitEndAtStr"
                                                :id="'group-time-picker-' + 'end'"
                                                :showText="timeLimitEndAtStr || '未选择'"
                                                :startTime="timeLimitStartAtStr"
                                                :value="timeLimitEndAtStr || timeLimitStartAtStr"
                                            >
                                                <v class="d1a d1b" v-if="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS && 'end' === 'end'">
                                                    团购结束后不可再调整排表或修改订单商品，请谨慎选择
                                                </v>
                                                <v class="d1a" v-if="status === ActivityStatus.STOPPED && !hasResetGroupEndTime">
                                                    <v class="d4">本团购已过期，建议重置团购时间到今天</v>
                                                    <v @tap.native="resetGroupEndTime" class="btn">一键重置</v>
                                                </v>
                                            </g3>
                                        </v>
                                    </block>
                                    <v class="d"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
            </block>
            <!-- parse <include src="../j/b.wxml"></include> -->
            <block>
                <v
                    @tap.native="parseEventDynamicCode($event, limitShare[selectShareIndex].shareType.isShow ? 'onSubsNoticeTap' : '')"
                    :class="'dot d0q d0h ' + (limitShare[selectShareIndex].shareType.isShow ? '' : 'ab')"
                >
                    <v class="bfw d1l">
                        <text>{{ groupInformTitle }}</text>
                    </v>
                    <v class="dym">
                        <text class="cyy">{{ informTypeTextMap[informType] }}</text>
                        <v class="d"></v>
                    </v>
                </v>
            </block>
            <v class="dot d0q">
                <v class="bfw">允许团员撤排</v>
                <v class="dym">
                    <switch @change="setDataBooleanChange" :checked="canCancelAcgOrder" color="#07C160" data-path="canCancelAcgOrder" style="scale: 0.88"></switch>
                </v>
            </v>
            <v @tap.native="handleChangeExpressCustom" class="dot d0q d0h" :data-express-type="EXPRESS_TYPE.express">
                <v class="bfw">下单必填项</v>
                <v class="dym">
                    <text class="cyy" v-if="expressItemCustomListNum > 3">已设置</text>
                    <text class="d1c" v-else>未设置</text>
                    <v class="d"></v>
                </v>
            </v>
        </v>
    </view>
</template>

<style></style>
