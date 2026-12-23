<template>
    <view>
        <v :class="'d95 ' + (logisticsMethodsMap[logisticsMethods.noLogistics].isSelected ? 'lz' : '')" v-if="expressControl[EXPRESS_TYPE.noLogistics].display">
            <v @tap.native="handleSelectLogisticsMethod" class="apx" :data-logistics-type="logisticsMethods.noLogistics">
                <v class="a8x">
                    <v class="t">无需物流</v>
                </v>
                <v class="r8"></v>
            </v>
            <block v-if="logisticsMethodsMap[logisticsMethods.noLogistics].isSelected">
                <v class="gr" v-if="subActivityType !== SUB_ACTIVITY_TYPE.LOCAL_LIFE">
                    交易完成后请引导团员确认收货
                    <v @tap.native="handleToGuide" class="cvy"></v>
                </v>
                <v class="d7j">
                    <v @tap.native="handleAddUserExtraInfo" class="a6o" :data-logistics-method="logisticsMethods.noLogistics">
                        <v class="t">需要用户填写信息</v>
                        <v
                            :class="
                                'dd ' +
                                (!logisticsMethodsMap[logisticsMethods.noLogistics].customText || logisticsMethodsMap[logisticsMethods.noLogistics].customText === '未设置'
                                    ? 'bm-'
                                    : '')
                            "
                        >
                            {{ logisticsMethodsMap[logisticsMethods.noLogistics].customText }}
                        </v>
                        <v class="d"></v>
                    </v>
                </v>
            </block>
        </v>
    </view>
</template>

<style></style>
