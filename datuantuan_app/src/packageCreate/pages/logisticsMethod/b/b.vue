<template>
    <view>
        <v :class="'d95 ' + (logisticsMethodsMap[logisticsMethods.local].isSelected ? 'lz' : '')" v-if="expressControl[EXPRESS_TYPE.local].display">
            <v class="apx">
                <v class="a8x">
                    <v class="t">同城配送</v>
                    <v class="abm" v-if="logisticsMethodsMap[EXPRESS_TYPE.local].isDefault">默认物流</v>
                </v>
                <v @tap.native="handleSelectLogisticsMethod" class="r8" :data-logistics-type="logisticsMethods.local"></v>
            </v>
            <block v-if="logisticsMethodsMap[logisticsMethods.local].isSelected">
                <v class="gr" v-if="subActivityType !== SUB_ACTIVITY_TYPE.LOCAL_LIFE">
                    团长配送时请引导团员扫码核销或确认收货
                    <v @tap.native="handleToGuide" class="cvy"></v>
                </v>
                <v class="d7j">
                    <v @tap.native="handleChangeLocalDistribution" class="a6o">
                        <v class="t">设置配送运费</v>
                        <v class="dd d96" v-if="cannotSetShipping">
                            每笔
                            <text>0</text>
                            元运费
                        </v>
                        <block v-else>
                            <v
                                :class="
                                    'dd ' +
                                    (!logisticsMethodsMap[logisticsMethods.local].intraCityCostDesc || logisticsMethodsMap[logisticsMethods.local].intraCityCostDesc === '未设置'
                                        ? 'bm-'
                                        : '')
                                "
                            >
                                {{ logisticsMethodsMap[logisticsMethods.local].intraCityCostDesc || '未设置' }}
                            </v>
                            <v class="d"></v>
                        </block>
                    </v>
                    <v @tap.native="handleAddUserExtraInfo" class="a6o" :data-logistics-method="logisticsMethods.local">
                        <v class="t">需要用户填写信息</v>
                        <v
                            :class="
                                'dd ' +
                                (!logisticsMethodsMap[logisticsMethods.local].customText || logisticsMethodsMap[logisticsMethods.local].customText === '未设置' ? 'bm-' : '')
                            "
                        >
                            {{ logisticsMethodsMap[logisticsMethods.local].customText }}
                        </v>
                        <v class="d"></v>
                    </v>
                    <v class="a6o">
                        <v class="t">设置默认物流(下单页优先展示)</v>
                        <switch
                            @change="handleSetDefault"
                            @tap="handClickDefault"
                            :checked="logisticsMethodsMap[EXPRESS_TYPE.local].isDefault"
                            class="deu"
                            color="#07C160"
                            :data-logistics-method="EXPRESS_TYPE.local"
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
