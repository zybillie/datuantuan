<template>
    <view>
        <v :class="'d95 ' + (logisticsMethodsMap[logisticsMethods.mention].isSelected ? 'lz' : '')" v-if="expressControl[EXPRESS_TYPE.mention].display">
            <v class="apx">
                <v class="a8x">
                    <v class="t">{{ isNearbyGroup ? '小区自提' : '顾客自提' }}</v>
                    <v class="abm" v-if="logisticsMethodsMap[EXPRESS_TYPE.mention].isDefault">默认物流</v>
                </v>
                <v @tap.native="handleSelectLogisticsMethod" class="r8" :data-logistics-type="logisticsMethods.mention"></v>
            </v>
            <block v-if="logisticsMethodsMap[logisticsMethods.mention].isSelected">
                <v class="gr" v-if="subActivityType !== SUB_ACTIVITY_TYPE.LOCAL_LIFE">
                    团员取货时请引导团员扫码核销或确认收货
                    <v @tap.native="handleToGuide" class="cvy"></v>
                </v>
                <v class="d7j">
                    <v @tap.native="handleChangeMentionAddress" class="a6o">
                        <v class="t">{{ isNearbyGroup ? '选择服务小区' : '设置自提点' }}</v>
                        <v
                            :class="
                                'dd ' +
                                (!logisticsMethodsMap[logisticsMethods.mention].mentionText || logisticsMethodsMap[logisticsMethods.mention].mentionText === '未设置' ? 'bm-' : '')
                            "
                        >
                            {{ logisticsMethodsMap[logisticsMethods.mention].mentionText || '未设置' }}
                        </v>
                        <v class="d"></v>
                    </v>
                    <v @tap.native="handleAddUserExtraInfo" class="a6o" :data-logistics-method="logisticsMethods.mention">
                        <v class="t">需要用户填写信息</v>
                        <v
                            :class="
                                'dd ' +
                                (!logisticsMethodsMap[logisticsMethods.mention].customText || logisticsMethodsMap[logisticsMethods.mention].customText === '未设置' ? 'bm-' : '')
                            "
                        >
                            {{ logisticsMethodsMap[logisticsMethods.mention].customText }}
                        </v>
                        <v class="d"></v>
                    </v>
                    <v class="a6o" v-if="!isNearbyGroup">
                        <v class="t">设置默认物流(下单页优先展示)</v>
                        <switch
                            @change="handleSetDefault"
                            @tap="handClickDefault"
                            :checked="logisticsMethodsMap[EXPRESS_TYPE.mention].isDefault"
                            class="deu"
                            color="#07C160"
                            :data-logistics-method="EXPRESS_TYPE.mention"
                            :disabled="isHelpSell"
                            style="scale: 0.88; position: relative; transform: translateX(1px)"
                            type="switch"
                        ></switch>
                    </v>
                </v>
            </block>
        </v>
    </view>
</template>

<style></style>
