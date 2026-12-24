<template>
    <view>
        <v :class="'d95 ' + (logisticsMethodsMap[logisticsMethods.express].isSelected ? 'lz' : '')" v-if="expressControl[EXPRESS_TYPE.express].display">
            <v @tap.native="handleSelectLogisticsMethod" class="apx" :data-logistics-type="logisticsMethods.express">
                <v class="a8x">
                    <v class="t">快递</v>
                    <v class="abm" v-if="logisticsMethodsMap[EXPRESS_TYPE.express].isDefault">默认物流</v>
                </v>
                <v class="r8" v-if="!expressControl[EXPRESS_TYPE.express].hideCheckBox"></v>
            </v>
            <block v-if="logisticsMethodsMap[logisticsMethods.express].isSelected">
                <v class="gr" v-if="subActivityType !== SUB_ACTIVITY_TYPE.LOCAL_LIFE">
                    发货后请上传物流单号
                    <v @tap.native="handleToGuide" class="cvy"></v>
                </v>
                <v class="d7j">
                    <v @tap.native="handleChangeFreightTemplate" class="a6o">
                        <v class="t">{{ useMallTemplate ? '设置默认运费模板' : '设置运费模板' }}</v>
                        <v class="dd d96" v-if="cannotSetShipping">全国包邮</v>
                        <block v-else>
                            <v class="o5 h5">
                                <v
                                    class="dd d96"
                                    v-if="
                                        !logisticsMethodsMap[logisticsMethods.express].costTemplateDesc ||
                                        logisticsMethodsMap[logisticsMethods.express].costTemplateDesc === '默认全国包邮'
                                    "
                                >
                                    默认全国包邮
                                </v>
                                <v :class="'dd ' + (logisticsMethodsMap[logisticsMethods.express].costTemplateDesc === '未设置' ? 'bm-' : '')" v-else>
                                    {{ logisticsMethodsMap[logisticsMethods.express].costTemplateDesc }}
                                </v>
                                <v class="d9u" v-if="logisticsMethodsMap[logisticsMethods.express].isTemplateDefault">默认</v>
                            </v>
                            <v class="d"></v>
                        </block>
                    </v>
                    <v @tap.native="handleAddUserExtraInfo" class="a6o" :data-logistics-method="logisticsMethods.express">
                        <v class="t">需要用户填写信息</v>
                        <v
                            :class="
                                'dd ' +
                                (!logisticsMethodsMap[logisticsMethods.express].customText || logisticsMethodsMap[logisticsMethods.express].customText === '未设置' ? 'bm-' : '')
                            "
                        >
                            {{ logisticsMethodsMap[logisticsMethods.express].customText }}
                        </v>
                        <v class="d"></v>
                    </v>
                    <v class="a6o" v-if="!isNearbyGroup">
                        <v class="t">设置默认物流(下单页优先展示)</v>
                        <switch
                            @change="handleSetDefault"
                            @tap="handClickDefault"
                            :checked="logisticsMethodsMap[EXPRESS_TYPE.express].isDefault"
                            class="deu"
                            color="#07C160"
                            :data-logistics-method="EXPRESS_TYPE.express"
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
