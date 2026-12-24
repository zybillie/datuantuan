<template>
    <view>
        <v :class="'dze ' + (subActivityType === SUB_ACTIVITY_TYPE.LOTTERY && isChainSettingBlockExpended ? 'dz1' : '')">
            <v class="b8-">{{ isLivestream ? '直播' + settingTitle : settingTitle }}</v>
        </v>
        <v :class="'dz3 ' + (isChainSettingBlockExpended ? '' : 'dz4')">
            <block v-if="subActivityType === SUB_ACTIVITY_TYPE.LOCAL_LIFE">
                <v @tap.native="handleToStoreList" class="dot d0q" :data-edit-key="EDIT_CONFIG.canEditStoreList" data-log="7470885">
                    <e useNew log="7470885" observerClass="bfw">适用门店</e>
                    <v class="dym">
                        <text class="cyy">共{{ storeList.length || 0 }}家可用</text>
                        <v class="d"></v>
                    </v>
                </v>
                <v @tap.native="handleToSetLocalTimeConfig" class="dot d0q" :data-edit-key="EDIT_CONFIG.canEditLocalTimeConfig" v-if="$gray.canSetLocalLifeTime">
                    <text class="bfw">卡券使用时间</text>
                    <v class="dym">
                        <text :class="'cyy ' + (editControl[EDIT_CONFIG.canEditLocalTimeConfig] ? '' : 'd0-')" v-if="voucherTimeConfig.validityType">
                            <block v-if="voucherTimeConfig.validityType === 2">长期卡券</block>
                            <block v-else-if="voucherTimeConfig.usageTimeType === 2">团员自由选择时间</block>
                            <block v-else-if="voucherTimeConfig.endDateStr">{{ voucherTimeConfig.endDateStr }}</block>
                        </text>
                        <v class="dps" v-else>未选择</v>
                        <v class="d"></v>
                    </v>
                </v>
            </block>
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
            <v @tap.native="handleToSetDeliveryTime" class="dot d0q" v-if="subActivityType === SUB_ACTIVITY_TYPE.NORMAL && activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                <v class="bfw">发货时间</v>
                <v class="dym">
                    <text class="cyy" v-if="promiseTemplate.deliveryTimeType">下单后{{ ExpressTypeMap[promiseTemplate.deliveryTimeType] }}内发货</text>
                    <text class="d1c" v-else-if="isPreSaleChain">需在承诺发货时效内发货</text>
                    <text class="d1c d1d" v-else>未选择发货时间</text>
                    <v class="d"></v>
                </v>
            </v>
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
            <v
                class="dot dz6"
                v-if="
                    activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER &&
                    (helpSellRelationType === HELP_SELL_RELATION_TYPE.NORMAL || helpSellRelationType === HELP_SELL_RELATION_TYPE.GOODS_GROUP)
                "
            >
                <v class="d1i">
                    <v class="d1j">同步大团长重开团</v>
                    <v class="d1k">若大团长结束后重开，将同步重开</v>
                </v>
                <v class="aqa">
                    <switch @change="setDataBooleanChange" :checked="restartWithParent" color="#07C160" data-path="restartWithParent" style="scale: 0.88"></switch>
                </v>
            </v>
            <v class="dot dz6" v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                <v class="d1i">
                    <v class="d1j">同步大团长内容</v>
                    <v class="d1k">同步大团长图文、跟团提示，无需再次编辑</v>
                </v>
                <v class="aqa">
                    <switch @change="switchSynHelpImgContent" :checked="showHelpImageContent" color="#07C160" style="scale: 0.88"></switch>
                </v>
            </v>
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
        </v>
    </view>
</template>

<style></style>
