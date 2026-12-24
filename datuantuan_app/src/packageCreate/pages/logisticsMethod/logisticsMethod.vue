<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="(useMallTemplate ? '店铺' : '') + '物流方式'"></el>
            <v class="d9v">
                <v @tap.native="goToSetNoShipping" class="d9w" v-if="nonDyRegionCnt > 0">
                    <v class="d9x">您已设置{{ nonDyRegionCnt }}个不配送地区</v>
                    <v class="d9y">查看</v>
                </v>
                <v class="d97" v-if="isNearbyGroup">
                    <v class="d9z">
                        <v class="d90">
                            <v class="t">请选择物流方式</v>
                        </v>
                    </v>
                    <v>
                        <!-- parse <include src="b/c.wxml"></include> -->
                        <block>
                            <v :class="'d95 ' + (logisticsMethodsMap[logisticsMethods.mention].isSelected ? 'lz' : '')" v-if="expressControl[EXPRESS_TYPE.mention].display">
                                <v class="apx">
                                    <v class="a8x">
                                        <v class="t">{{ isNearbyGroup ? '小区自提' : '顾客自提' }}</v>
                                        <v class="abm" v-if="logisticsMethodsMap[EXPRESS_TYPE.mention].isDefault">默认物流</v>
                                    </v>
                                    <v
                                        @tap.native="handleSelectLogisticsMethod($event, { logisticsType: logisticsMethods.mention })"
                                        class="r8"
                                        :data-logistics-type="logisticsMethods.mention"
                                    ></v>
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
                                                    (!logisticsMethodsMap[logisticsMethods.mention].mentionText ||
                                                    logisticsMethodsMap[logisticsMethods.mention].mentionText === '未设置'
                                                        ? 'bm-'
                                                        : '')
                                                "
                                            >
                                                {{ logisticsMethodsMap[logisticsMethods.mention].mentionText || '未设置' }}
                                            </v>
                                            <v class="d"></v>
                                        </v>
                                        <v
                                            @tap.native="handleAddUserExtraInfo($event, { logisticsMethod: logisticsMethods.mention })"
                                            class="a6o"
                                            :data-logistics-method="logisticsMethods.mention"
                                        >
                                            <v class="t">需要用户填写信息</v>
                                            <v
                                                :class="
                                                    'dd ' +
                                                    (!logisticsMethodsMap[logisticsMethods.mention].customText ||
                                                    logisticsMethodsMap[logisticsMethods.mention].customText === '未设置'
                                                        ? 'bm-'
                                                        : '')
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
                        </block>
                        <!-- parse <include src="b/a.wxml"></include> -->
                        <block>
                            <v :class="'d95 ' + (logisticsMethodsMap[logisticsMethods.express].isSelected ? 'lz' : '')" v-if="expressControl[EXPRESS_TYPE.express].display">
                                <v
                                    @tap.native="handleSelectLogisticsMethod($event, { logisticsType: logisticsMethods.express })"
                                    class="apx"
                                    :data-logistics-type="logisticsMethods.express"
                                >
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
                                        <v
                                            @tap.native="handleAddUserExtraInfo($event, { logisticsMethod: logisticsMethods.express })"
                                            class="a6o"
                                            :data-logistics-method="logisticsMethods.express"
                                        >
                                            <v class="t">需要用户填写信息</v>
                                            <v
                                                :class="
                                                    'dd ' +
                                                    (!logisticsMethodsMap[logisticsMethods.express].customText ||
                                                    logisticsMethodsMap[logisticsMethods.express].customText === '未设置'
                                                        ? 'bm-'
                                                        : '')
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
                        </block>
                    </v>
                </v>
                <block v-else>
                    <v class="d9z">
                        <v class="d90">
                            <v>
                                <v class="t">请选择物流方式</v>
                                <v class="d93" v-if="canSelectMultiLogistics">可同时选择快递/同城配送/顾客自提</v>
                            </v>
                            <e useNew @tap.native="forwardTeach($event, { log: '8677669' })" data-log="8677669" log="8677669" observerClass="d91" v-if="showLogisticsIntr">
                                了解物流方式
                                <v class="d92" v-if="showFirstSetToast">点击了解选择更适配您生意的物流方式</v>
                            </e>
                        </v>
                    </v>
                    <v class="d94">
                        <!-- parse <include src="b/a.wxml"></include> -->
                        <block>
                            <v :class="'d95 ' + (logisticsMethodsMap[logisticsMethods.express].isSelected ? 'lz' : '')" v-if="expressControl[EXPRESS_TYPE.express].display">
                                <v
                                    @tap.native="handleSelectLogisticsMethod($event, { logisticsType: logisticsMethods.express })"
                                    class="apx"
                                    :data-logistics-type="logisticsMethods.express"
                                >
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
                                        <v
                                            @tap.native="handleAddUserExtraInfo($event, { logisticsMethod: logisticsMethods.express })"
                                            class="a6o"
                                            :data-logistics-method="logisticsMethods.express"
                                        >
                                            <v class="t">需要用户填写信息</v>
                                            <v
                                                :class="
                                                    'dd ' +
                                                    (!logisticsMethodsMap[logisticsMethods.express].customText ||
                                                    logisticsMethodsMap[logisticsMethods.express].customText === '未设置'
                                                        ? 'bm-'
                                                        : '')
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
                        </block>
                        <!-- parse <include src="b/b.wxml"></include> -->
                        <block>
                            <v :class="'d95 ' + (logisticsMethodsMap[logisticsMethods.local].isSelected ? 'lz' : '')" v-if="expressControl[EXPRESS_TYPE.local].display">
                                <v class="apx">
                                    <v class="a8x">
                                        <v class="t">同城配送</v>
                                        <v class="abm" v-if="logisticsMethodsMap[EXPRESS_TYPE.local].isDefault">默认物流</v>
                                    </v>
                                    <v
                                        @tap.native="handleSelectLogisticsMethod($event, { logisticsType: logisticsMethods.local })"
                                        class="r8"
                                        :data-logistics-type="logisticsMethods.local"
                                    ></v>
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
                                                        (!logisticsMethodsMap[logisticsMethods.local].intraCityCostDesc ||
                                                        logisticsMethodsMap[logisticsMethods.local].intraCityCostDesc === '未设置'
                                                            ? 'bm-'
                                                            : '')
                                                    "
                                                >
                                                    {{ logisticsMethodsMap[logisticsMethods.local].intraCityCostDesc || '未设置' }}
                                                </v>
                                                <v class="d"></v>
                                            </block>
                                        </v>
                                        <v
                                            @tap.native="handleAddUserExtraInfo($event, { logisticsMethod: logisticsMethods.local })"
                                            class="a6o"
                                            :data-logistics-method="logisticsMethods.local"
                                        >
                                            <v class="t">需要用户填写信息</v>
                                            <v
                                                :class="
                                                    'dd ' +
                                                    (!logisticsMethodsMap[logisticsMethods.local].customText || logisticsMethodsMap[logisticsMethods.local].customText === '未设置'
                                                        ? 'bm-'
                                                        : '')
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
                        </block>
                        <!-- parse <include src="b/c.wxml"></include> -->
                        <block>
                            <v :class="'d95 ' + (logisticsMethodsMap[logisticsMethods.mention].isSelected ? 'lz' : '')" v-if="expressControl[EXPRESS_TYPE.mention].display">
                                <v class="apx">
                                    <v class="a8x">
                                        <v class="t">{{ isNearbyGroup ? '小区自提' : '顾客自提' }}</v>
                                        <v class="abm" v-if="logisticsMethodsMap[EXPRESS_TYPE.mention].isDefault">默认物流</v>
                                    </v>
                                    <v
                                        @tap.native="handleSelectLogisticsMethod($event, { logisticsType: logisticsMethods.mention })"
                                        class="r8"
                                        :data-logistics-type="logisticsMethods.mention"
                                    ></v>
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
                                                    (!logisticsMethodsMap[logisticsMethods.mention].mentionText ||
                                                    logisticsMethodsMap[logisticsMethods.mention].mentionText === '未设置'
                                                        ? 'bm-'
                                                        : '')
                                                "
                                            >
                                                {{ logisticsMethodsMap[logisticsMethods.mention].mentionText || '未设置' }}
                                            </v>
                                            <v class="d"></v>
                                        </v>
                                        <v
                                            @tap.native="handleAddUserExtraInfo($event, { logisticsMethod: logisticsMethods.mention })"
                                            class="a6o"
                                            :data-logistics-method="logisticsMethods.mention"
                                        >
                                            <v class="t">需要用户填写信息</v>
                                            <v
                                                :class="
                                                    'dd ' +
                                                    (!logisticsMethodsMap[logisticsMethods.mention].customText ||
                                                    logisticsMethodsMap[logisticsMethods.mention].customText === '未设置'
                                                        ? 'bm-'
                                                        : '')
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
                        </block>
                        <!-- parse <include src="b/d.wxml"></include> -->
                        <block>
                            <v :class="'d95 ' + (logisticsMethodsMap[logisticsMethods.noLogistics].isSelected ? 'lz' : '')" v-if="expressControl[EXPRESS_TYPE.noLogistics].display">
                                <v
                                    @tap.native="handleSelectLogisticsMethod($event, { logisticsType: logisticsMethods.noLogistics })"
                                    class="apx"
                                    :data-logistics-type="logisticsMethods.noLogistics"
                                >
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
                                        <v
                                            @tap.native="handleAddUserExtraInfo($event, { logisticsMethod: logisticsMethods.noLogistics })"
                                            class="a6o"
                                            :data-logistics-method="logisticsMethods.noLogistics"
                                        >
                                            <v class="t">需要用户填写信息</v>
                                            <v
                                                :class="
                                                    'dd ' +
                                                    (!logisticsMethodsMap[logisticsMethods.noLogistics].customText ||
                                                    logisticsMethodsMap[logisticsMethods.noLogistics].customText === '未设置'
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
                        </block>
                    </v>
                </block>
            </v>
            <v class="c8j">
                <button @tap="handleSubmit" class="lm">确定</button>
            </v>
            <c @close="setDataBooleanChange($event, { path: 'showGuidancePopup' })" closeType="inner" data-path="showGuidancePopup" v-if="showGuidancePopup">
                <v class="d98">
                    <v class="t">温馨提示</v>
                    <v class="d95">快递订单</v>
                    <v class="d99">发货后请上传物流单号</v>
                    <v class="d95">同城配送订单</v>
                    <v class="d99">团长配送时请引导团员扫码核销或确认收货</v>
                    <v class="d95">顾客自提订单</v>
                    <v class="d99">团员取货时请引导团员扫码核销或确认收货</v>
                    <v class="d95">无需物流订单</v>
                    <v class="d99">交易完成后请引导团员确认收货</v>
                    <v @tap.native="handleGoNext($event, { path: '8688517' })" class="uo" data-path="8688517">我知道了</v>
                    <v @tap.native="handleNoAgain($event, { log: '8690805' })" class="d9_" data-log="8690805">不再提醒</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var i = require('../../../c');
var s = require('../../$/a5');
var a = require('../../$/e2');
var o = require('../../c');
var n = require('../../$/gk');
var r = require('../../$/kq');
var l = {
    isSelected: false,
    isNew: true,
    customList: [...o.c$],
    customText: '联系人、电话、地址',
    isCustomEmpty: 0
};
var c = {
    isSelected: false,
    isNew: true,
    customList: o.c$.slice(0, 2),
    customText: '联系人、电话',
    isCustomEmpty: 0
};
var h = t(
    t(
        t(
            t(
                {},
                i.bE.mention,
                e(
                    e({}, c),
                    {},
                    {
                        expressType: i.bE.mention,
                        isTemplateDefault: false
                    }
                )
            ),
            i.bE.local,
            e(
                e({}, l),
                {},
                {
                    expressType: i.bE.local,
                    intraCityCostInfo: {}
                }
            )
        ),
        i.bE.express,
        e(
            e({}, l),
            {},
            {
                expressType: i.bE.express
            }
        )
    ),
    i.bE.noLogistics,
    e(
        e({}, c),
        {},
        {
            expressType: i.bE.noLogistics
        }
    )
);
var d = {
    freeType: o.cZ.NOT_FREE,
    baseCost: 0,
    baseCostYuan: '0',
    onlyFirstCharge: false,
    intraCityTemplateDesc: ''
};
var p = Object.keys(i.bE).reduce(
    (t, e) => (
        (t[i.bE[e]] = {
            display: true
        }),
        t
    ),
    {}
);
var u = o.c$.map((t) => t.type);
(0, s.p)({
    pageProperties: o.d0,
    mentionPending: false,
    supplyPending: false,
    logData: [],
    behaviors: [i.cj, i.a],
    mentionInfoMap: {},
    canEditCollectionSiteCommissionRate: false,
    data: {
        logisticsMethods: e({}, i.bE),
        logisticsMethodsMap: e({}, h),
        distributionType: o.aL.UNSET,
        isHelpSell: false,
        activityType: i.cm.NORMAL,
        EXPRESS_TYPE: i.bE,
        SUB_ACTIVITY_TYPE: i.S,
        subActivityType: i.S.NORMAL,
        showFirstSetToast: false,
        freqShowStore: {
            performanceGuidance: {
                show: false,
                frequency: 2
            },
            109: false
        },
        showGuidancePopup: false,
        isNearbyGroup: false,
        expressControl: e({}, p),
        selfPickCommissionType: o.bl.MENTION,
        cannotSetShipping: false,
        nonDyRegionCnt: 0,
        useMallTemplate: false,
        showLogisticsIntr: true
    },
    staticData: {
        lastIntraCityCostInfo: null,
        originExpressTypeList: [],
        useLastIntraCityCostInfo: false
    },
    onLoad() {
        var { activity_type: t = 0, has_order: e = 0, can_edit_express: s = 1, create_mall_template: a } = this.$query;
        var o = parseInt(t, 10);
        var n = parseInt(e, 10);
        var r = parseInt(s, 10);
        this.setData({
            isHelpSell: o === i.cm.DISTRIBUTION_HELPER,
            activityType: o,
            hasOrder: n,
            canEditExpress: r
        });
        if (this.cancelSetLogisticsMethod) {
            this.cancelSetLogisticsMethod();
        }
        this.cancelSetLogisticsMethod = i.J.listen(63, this.handleSetLogisticsMethod.bind(this));
        this.getNoShipInfo();
        if (a) {
            this.getMallTemplateGray();
        }
        this.checkFrequencyShow();
    },
    onShow() {
        if (this.$hasShow) {
            this.getNoShipInfo();
        }
    },
    getMallTemplateGray: (0, i._)(function () {
        var that = this;
        return (0, i.f)(that.$baseRequest(o.Z).catch(i.e), function (e) {
            var s = (0, i.k)((e = e || {}), 'result.useNew');
            that.setData({
                useMallTemplate: !!s
            });
        });
    }),
    getNoShipInfo() {
        (0, r.g)({
            data: {
                settingGroup: 11
            },
            noErrorToast: true
        })
            .then((t) => {
                var e = (0, i.k)(t, 'result.deliverySetting.nonDyRegionCnt') || 0;
                this.setData({
                    nonDyRegionCnt: e
                });
            })
            .catch(() => {});
    },
    goToSetNoShipping() {
        (0, i.O)({
            url: i.L.settingNoShipping
        });
    },
    onUnload() {
        i.J.cancelEvent(65);
        i.J.cancelEvent(90);
        if (this.cancelGetCollectionSiteList) {
            this.cancelGetCollectionSiteList();
        }
        if (this.cancelGetUserExtraInfo) {
            this.cancelGetUserExtraInfo();
        }
        if (this.cancelSetLogisticsMethod) {
            this.cancelSetLogisticsMethod();
        }
        if (this.cancelGetLocalDistributionInfo) {
            this.cancelGetLocalDistributionInfo();
        }
    },
    showToast(t, e) {
        if (void 0 === t) {
            t = '';
        }
        if (void 0 === e) {
            e = 2000;
        }
        (0, i.h)({
            title: t,
            duration: e,
            icon: 'none'
        });
    },
    getLastIntraCityTemplate: function () {
        return (0, i.f)(
            (0, i.o)(function () {
                return (0, i.f)((0, i.b)(e({}, o.d1)), function (t) {
                    var { result: e } = t;
                    var { intraCityCostInfo: i } = e;
                    if (!Object.keys(i).length) {
                        return null;
                    }
                    var {
                        intraCityTemplateDesc: s = '',
                        freeStandard: a = '',
                        onlyFirstCharge: o = false,
                        freeType: n = 0,
                        baseCost: r = '',
                        valuation: l = 0,
                        startStand: c,
                        startFee: h,
                        addStand: d,
                        addFee: p
                    } = i;
                    return {
                        intraCityTemplateDesc: s,
                        freeStandard: a,
                        onlyFirstCharge: o,
                        freeType: n,
                        baseCost: r,
                        valuation: l,
                        startStand: c,
                        startFee: h,
                        addStand: d,
                        addFee: p
                    };
                });
            }, i.q)
        );
    },
    handleSetLogisticsMethod: (0, i._)(function (t) {
        var {
            list: e = [],
            distributionType: s = o.aL.UNSET,
            expressList: a = [],
            originExpressTypeList: n = [],
            canSelectMultiLogistics: r = false,
            expressControl: l,
            isNearbyGroup: c,
            subActivityType: h,
            goodsDistributionInfo: d = {},
            selfPickCommissionType: u = o.bl.MENTION,
            isDelayCommission: f = false,
            showSiteManagerUserNo: y,
            mentionManagerEnabled: g = true,
            cannotSetShipping: m = false
        } = t;
        var that = this;
        var S = {
            isNearbyGroup: c,
            goodsList: e,
            distributionType: s,
            subActivityType: h,
            canSelectMultiLogistics: r,
            selfPickCommissionType: u,
            distributionInfo: d,
            isDelayCommission: f,
            cannotSetShipping: m,
            showLogisticsIntr: h !== i.S.ACG_GOODS
        };
        that.staticData.canSelectMultiLogistics = r;
        that.staticData.originExpressTypeList = n;
        Object.assign(that.staticData, {
            mentionManagerEnabled: g,
            showSiteManagerUserNo: y
        });
        S.expressControl = l || p;
        h !== i.S.NORMAL || a.length || (S.showFirstSetToast = true);
        that.setData(S);
        that.formatLogisticsMethodMap(a);
        return (0, i.D)(function () {
            if ((0, i.k)(S, 'expressControl.' + i.bE.local + '.display')) {
                return (0, i.f)(
                    that.getLastIntraCityTemplate().catch(() => {}),
                    function (t) {
                        that.staticData.lastIntraCityCostInfo = t;
                        that.formatLogisticsMethodMap(a);
                    }
                );
            }
        });
    }),
    formatCustomText(t) {
        var { customList: e } = t;
        if (e.every((t) => -1 !== u.indexOf(t.type))) {
            t.customText = e
                .reduce((t, e) => (e.type === i.bF.USER_NAME ? t.push('联系人') : e.type === i.bF.PHONE ? t.push('电话') : e.type === i.bF.ADDRESS && t.push('地址'), t), [])
                .join('、');
        } else {
            t.customText = e.length ? '已设置' + e.length + '项' : '未设置';
        }
    },
    formatLogisticsMethodMap(t) {
        if (void 0 === t) {
            t = [];
        }
        var { logisticsMethods: s, isNearbyGroup: n, distributionType: r } = this;
        var l = (0, i.dB)(this.logisticsMethodsMap);
        t.forEach((t) => {
            var { expressType: i, expressStatus: s } = t;
            l[i] = e(
                e({}, h[i]),
                {},
                {
                    isSelected: s === a.E.VALID
                },
                t
            );
        });
        Object.values(l).forEach((t) => {
            var { expressType: e, customList: a = [], isNew: l, isCustomEmpty: c } = t;
            l || (0 !== c || a.length ? this.formatCustomText(t) : ((t.isCustomEmpty = 1), (t.customText = '联系人、电话、地址'), (t.customList = [...o.c$])));
            if (e === s.mention) {
                var { collectionSiteList: h = [] } = t;
                n
                    ? ((t.mentionText = h.length ? '已选择' + h.length + '个' : '未设置'), (t.customText = '楼号、房号等'))
                    : (t.mentionText = h.length ? '已设置' + h.length + '个' : '未设置');
                if (r === o.aL.COPY_STATIC && t.collectionSiteList) {
                    for (var p of t.collectionSiteList) {
                        p.commissionRate = null;
                    }
                }
            }
            if (e === s.local) {
                var u = Object.keys(t.intraCityCostInfo || {}).length;
                (t.intraCityCostInfo && u && !this.staticData.useLastIntraCityCostInfo) ||
                    ((this.staticData.useLastIntraCityCostInfo = true),
                    this.staticData.lastIntraCityCostInfo
                        ? ((t.intraCityCostInfo = this.staticData.lastIntraCityCostInfo), (this.staticData.useLastIntraCityCostInfo = false))
                        : (t.intraCityCostInfo = d));
                var { freeStandard: f, baseCost: y, freeType: g, valuation: m, startFee: C, addFee: S } = t.intraCityCostInfo || {};
                if (m === o.c_.BILL && g === o.cZ.NOT_FREE) {
                    var T = i.N.price(C, 100);
                    var M = i.N.price(S, 100);
                    t.intraCityCostInfo.startFeeYuan = T;
                    t.intraCityCostInfo.addFeeYuan = M;
                }
                if (g === o.cZ.AMOUNT && '' !== y && '' !== f) {
                    t.intraCityCostInfo.baseCostYuan = i.N.price(y, 100);
                    t.intraCityCostInfo.freeStandardYuan = i.N.price(f, 100);
                }
                if (g === o.cZ.NUM && '' !== f) {
                    t.intraCityCostInfo.freeStandardYuan = i.N.price(f, 100);
                }
                if ([o.cZ.NOT_FREE, o.cZ.NUM].includes(g) && '' !== y) {
                    t.intraCityCostInfo.baseCostYuan = i.N.price(y, 100);
                }
                t.intraCityCostDesc = this.getIntraCityCostDesc(t.intraCityCostInfo || {});
            }
        });
        this.setData({
            logisticsMethodsMap: l
        });
    },
    handleSelectLogisticsMethod(t) {
        var { logisticsType: e } = (0, i.g)(t);
        var { logisticsMethodsMap: s, logisticsMethods: a, isHelpSell: o = false, expressControl: n } = this;
        var { canSelectMultiLogistics: r = false } = this.staticData;
        var l = (0, i.k)(n || {}, e + '.disabledMsg');
        if (l) {
            return this.$showToast({
                title: l
            });
        }
        if (o) {
            this.showToast('帮卖团长无法修改物流方式');
        } else {
            var c = Object.values(s)
                .filter((t) => true === t.isSelected)
                .map((t) => t.expressType);
            if (!r) {
                var { hasOrder: h, canEditExpress: d } = this;
                if (h || !d) {
                    return void (0, i.h)({
                        title: h ? '已产生订单的团购无法修改物流方式' : '默认物流方式暂不支持修改',
                        icon: 'none'
                    });
                }
                c.length > 1
                    ? s[e].isSelected ||
                      ((s[e].isSelected = true),
                      c.includes(s[e]) ||
                          Object.values(s).forEach((t) => {
                              t.isSelected = false;
                          }))
                    : Object.values(s).forEach((t) => {
                          t.isSelected = false;
                      });
            }
            s[e].isSelected = !s[e].isSelected;
            [a.mention, a.local, a.express].includes(e)
                ? (s[a.noLogistics].isSelected = false)
                : ((s[a.mention].isSelected = false), (s[a.local].isSelected = false), (s[a.express].isSelected = false));
            this.setData({
                logisticsMethodsMap: s
            });
        }
    },
    handleAddUserExtraInfo(t) {
        var { logisticsMethodsMap: e, isHelpSell: s, expressControl: a } = this;
        var { logisticsMethod: n } = (0, i.g)(t);
        var r = (0, i.k)(a, n + '.noEditUserExtraInfoMsg');
        if (r) {
            return this.$showToast({
                title: r
            });
        }
        if (s) {
            this.showToast('帮卖团不允许修改用户自定义项');
        } else {
            i.J.cancelEvent(65);
            i.J.trigger(65, {
                userExtraInfoList: e[n].customList || [...o.c$],
                logisticsMethod: n
            });
            if (this.cancelGetUserExtraInfo) {
                this.cancelGetUserExtraInfo();
            }
            this.cancelGetUserExtraInfo = i.J.listenOnce(64, (t) => {
                var { userExtraInfoList: i = [] } = t;
                e[n].customList = i;
                e[n].isCustomEmpty = i.length ? 0 : 1;
                this.formatCustomText(e[n]);
                this.setData({
                    logisticsMethodsMap: e
                });
            });
            var { activity_type: l = 0 } = this.$query;
            (0, i.O)({
                url: i.L.userExtraInfo,
                params: {
                    activity_type: l
                }
            });
        }
    },
    handleChangeMentionAddress() {
        var {
            goodsList: t,
            logisticsMethodsMap: e,
            logisticsMethods: s,
            distributionType: a,
            distributionInfo: o,
            selfPickCommissionType: n,
            isDelayCommission: r,
            activityType: l,
            subActivityType: c
        } = this;
        var { mentionManagerEnabled: h, showSiteManagerUserNo: d } = this.staticData;
        var { collection_activity_no: p, activity_type: u, is_modify: f, is_preview_modify: y } = this.$query;
        var { collectionSiteList: g = [] } = e[s.mention];
        var m = parseInt(u, 10) === i.cm.DISTRIBUTION_HELPER && this.$query.collection_activity_no;
        var C = (t) => {
            var { collectionSiteList: e = [] } = t;
            var { logisticsMethodsMap: i, logisticsMethods: s } = this;
            i[s.mention].collectionSiteList = e;
            i[s.mention].mentionText = e.length ? '已设置' + e.length + '个' : '未设置';
            return i;
        };
        m
            ? (i.J.cancelEvent(61),
              i.J.trigger(61, {
                  mentionManagerEnabled: h,
                  isCopyHelpsell: m,
                  collectionSiteList: g,
                  showSiteManagerUserNo: d
              }),
              this.cancelGetCollectionSiteList && this.cancelGetCollectionSiteList(),
              (this.cancelGetCollectionSiteList = i.J.listen(60, (t) => {
                  this.setData({
                      logisticsMethodsMap: C(t)
                  });
              })),
              (0, i.O)({
                  url: i.L.setMention,
                  params: {
                      collection_activity_no: p
                  }
              }))
            : (i.J.cancelEvent(89),
              i.J.trigger(89, {
                  activityType: l,
                  goodsList: t,
                  distributionType: a,
                  collectionSiteList: g,
                  distributionInfo: o,
                  selfPickCommissionType: n,
                  isDelayCommission: r,
                  mentionManagerEnabled: h,
                  showSiteManagerUserNo: d
              }),
              this.cancelSubmitMentionRate && this.cancelSubmitMentionRate(),
              (this.cancelSubmitMentionRate = i.J.listen(90, (t) => {
                  var { distributionInfo: e, selfPickCommissionType: i, isDelayCommission: s } = t;
                  this.setData({
                      logisticsMethodsMap: C(t),
                      distributionInfo: e,
                      selfPickCommissionType: i,
                      isDelayCommission: s
                  });
              })),
              (0, i.O)({
                  url: i.L.setMentionBonus,
                  params: {
                      sub_activity_type: c,
                      collection_activity_no: p,
                      is_modify: f,
                      is_preview_modify: y
                  }
              }));
    },
    handleChangeLocalDistribution() {
        var { logisticsMethodsMap: t, logisticsMethods: e, isHelpSell: s, cannotSetShipping: a } = this;
        if (a)
            this.$showToast({
                title: '暂不支持修改运费规则'
            });
        else if (s) {
            this.showToast('帮卖团不允许修改配送运费设置');
        } else {
            var { intraCityCostInfo: o = {} } = t[e.local];
            i.J.cancelEvent(75);
            i.J.trigger(75, {
                intraCityCostInfo: o
            });
            if (this.cancelGetLocalDistributionInfo) {
                this.cancelGetLocalDistributionInfo();
            }
            this.cancelGetLocalDistributionInfo = i.J.listenOnce(74, (i) => {
                var { intraCityCostInfo: s } = i;
                t[e.local].intraCityCostInfo = s;
                t[e.local].intraCityCostDesc = this.getIntraCityCostDesc(s);
                this.setData({
                    logisticsMethodsMap: t
                });
            });
            (0, i.O)({
                url: i.L.localDistribution
            });
        }
    },
    getIntraCityCostDesc(t) {
        if (void 0 === t) {
            t = {};
        }
        var { freeType: e, onlyFirstCharge: i = false, baseCostYuan: s = '', freeStandard: a = '', freeStandardYuan: n = '', valuation: r, startStand: l, addStand: c } = t;
        var h = i ? '首笔' : '每笔';
        if (e === o.cZ.NOT_FREE && r === o.c_.BILL) {
            return c >= 0 || l >= 0 ? '按件计费' : '未设置';
        }
        if (void 0 === e || !s) {
            return '未设置';
        }
        h += s + '元运费';
        if (e === o.cZ.NUM) {
            if (!a) {
                return '未设置';
            }
            h += ' 满' + a + '件包配送';
        } else if (e === o.cZ.AMOUNT) {
            if (!n) {
                return '未设置';
            }
            h += ' 满' + n + '元包配送';
        }
        return h || '未设置';
    },
    handleChangeFreightTemplate() {
        if (this.cannotSetShipping) {
            this.$showToast({
                title: '暂不支持修改运费规则'
            });
        } else {
            var t = this.$query.can_edit_shipping_template || 0;
            if (Number(t)) {
                var { logisticsMethodsMap: e, logisticsMethods: s, useMallTemplate: a } = this;
                var { costTemplateId: o = '', isTemplateDefault: n } = e[s.express];
                this.$eventChannel.cancel(73);
                this.$addNextShowCallback(() => {
                    this.$eventChannel.once(73, (t) => {
                        var { templateId: i = 0, isTemplateDefault: a, templateDesc: o = '', shippingCostType: n } = t;
                        Object.assign(e[s.express], {
                            costTemplateId: i,
                            isTemplateDefault: a,
                            costTemplateDesc: o || '默认全国包邮',
                            shippingCostType: n
                        });
                        this.setData({
                            logisticsMethodsMap: e
                        });
                    });
                });
                (0, i.O)({
                    url: i.L.deliverManage,
                    params: {
                        cost_template_id: o || '',
                        create_mall_template: a ? 1 : '',
                        is_default: n ? 1 : ''
                    }
                });
            } else {
                (0, i.h)({
                    title: '当前运费模版不可修改',
                    icon: 'none'
                });
            }
        }
    },
    handClickDefault() {
        var { isHelpSell: t = false } = this;
        if (t) {
            this.showToast('帮卖团长暂不支持修改默认物流方式');
        }
    },
    handleSetDefault(t) {
        var { logisticsMethod: e } = (0, i.g)(t);
        var { logisticsMethodsMap: s } = this;
        var a = !!s[e].isDefault;
        Object.values(s).forEach((t) => {
            t.isDefault = false;
        });
        s[e].isDefault = !a;
        this.setData({
            logisticsMethodsMap: s
        });
    },
    validateData() {
        var { logisticsMethodsMap: t, logisticsMethods: e } = this;
        var i = Object.values(t)
            .filter((t) => t.isSelected)
            .map((t) => t.expressType);
        if (!i.length) {
            this.showToast('请选择物流方式');
            return false;
        }
        if (i.includes(e.mention)) {
            var { collectionSiteList: s = [] } = t[e.mention];
            if (!s.length) {
                this.showToast('请设置自提点');
                return false;
            }
        }
        if (i.includes(e.local)) {
            var { customList: a = [], intraCityCostInfo: o } = t[e.local];
            if (!o || !Object.keys(o || {}).length) {
                this.showToast('同城配送方式请设置配送运费');
                return false;
            }
            if (!a.length) {
                this.showToast('同城配送方式请设置用户填写信息，以防止无法配送');
                return false;
            }
        }
        if (i.includes(e.express)) {
            var { customList: n = [] } = t[e.express];
            if (!n.length) {
                this.showToast('快递方式请设置用户填写信息，以防止无法配送');
                return false;
            }
        }
        return true;
    },
    handleSubmit() {
        var { freqShowStore: t, subActivityType: e } = this;
        if (this.validateData()) {
            return e !== i.S.LOCAL_LIFE && t[109] && t.performanceGuidance.show
                ? (this.setData({
                      showGuidancePopup: true
                  }),
                  void this.hideFrequencyShow('performanceGuidance'))
                : void this._handleGoNext();
        }
    },
    handleGoNext(t) {
        this.standardLogClick(t);
        this._handleGoNext();
    },
    _handleGoNext() {
        var { logisticsMethodsMap: t, distributionInfo: e, selfPickCommissionType: s, isDelayCommission: o } = this;
        var n = [];
        Object.values(t).forEach((t) => {
            t.expressStatus = t.isSelected ? a.E.VALID : a.E.INVALID;
            t.isNew = !t.isSelected;
            n.push(t);
        });
        i.J.cancelEvent(62);
        i.J.trigger(62, {
            expressList: n,
            distributionInfo: e,
            selfPickCommissionType: s,
            isDelayCommission: o
        });
        (0, i.dy)();
    },
    handleNoAgain(t) {
        this.standardLogClick(t);
        this.hideFrequencyShow(109);
        this._handleGoNext();
    },
    forwardTeach(t) {
        this.standardLogClick(t);
        (0, i.O)({
            url: i.L.web,
            params: {
                src: '' + (0, i.c6)() + n.h.expressTeach,
                set_share: 1,
                share_title: '超实用物流方式设置讲解',
                share_img: 'https://promotion.pddpic.com/promo/ktt/wx/340b.png.slim.png'
            }
        });
    },
    handleToGuide() {
        (0, i.T)({
            pageName: 'ktt_order_fullfill_improve_guide'
        });
    }
});
</script>
<style>
@keyframes rotate-animation {
    0% {
        transform: rotate(0);
    }
    100% {
        transform: rotate(1turn);
    }
}
button,
button::after {
    border: none;
    border-radius: 0;
}
.o5 {
    align-items: center;
    display: flex;
}
.d9u {
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 4rpx;
    color: #ff6722;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 8rpx;
    padding: 4rpx 8rpx;
}
.d9v {
    overflow: hidden;
    padding-bottom: calc(162rpx + env(safe-area-inset-bottom));
}
.d9v .d9w {
    align-items: center;
    background-color: #fff9e4;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.d9v .d9w .d9x {
    color: #ff6722;
}
.d9v .d9w .d9y {
    color: #9c9c9c;
}
.d9v .d9z {
    background-color: #fff;
    line-height: 1;
    padding: 28rpx 32rpx;
}
.d9v .d9z .d90 {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.d9v .d9z .d90 .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.d9v .d9z .d90 .d91 {
    align-items: center;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    padding: 0 16rpx;
    position: relative;
}
.d9v .d9z .d90 .d91 .d92 {
    background: rgba(0, 0, 0, 0.8);
    border-radius: 8rpx;
    bottom: -14rpx;
    color: #fff;
    font-size: 24rpx;
    height: 80rpx;
    line-height: 32rpx;
    padding: 8rpx;
    position: absolute;
    right: 0;
    text-align: center;
    transform: translateY(100%);
    width: 232rpx;
}
.d9v .d9z .d90 .d91 .d92::before {
    border-color: transparent transparent rgba(0, 0, 0, 0.8);
    border-style: solid;
    border-width: 0 8rpx 6rpx;
    content: '';
    height: 0;
    left: 136rpx;
    position: absolute;
    top: -6rpx;
    width: 0;
}
.d9v .d9z .d93 {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 14rpx;
}
.d9v .d94 {
    margin-top: 24rpx;
}
.d9v .d94,
.d9v .d95 {
    background-color: #fff;
}
.d9v .d95 {
    overflow: hidden;
}
.d9v .d95.lz .apx .r8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9f99.png.slim.png');
}
.d9v .d95:not(:last-child) {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
}
.d9v .d95 .apx {
    align-items: center;
    display: flex;
    padding: 32rpx;
    position: relative;
}
.d9v .d95 .apx .a8x {
    display: flex;
    min-height: 36rpx;
}
.d9v .d95 .apx .a8x .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 36rpx;
}
.d9v .d95 .apx .a8x .abm {
    background-color: rgba(7, 193, 96, 0.12);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 24rpx;
    height: 36rpx;
    line-height: 36rpx;
    margin-left: 8rpx;
    padding: 0 8rpx;
}
.d9v .d95 .apx .r8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aa37.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 36rpx 36rpx;
    height: 72rpx;
    position: absolute;
    right: 32rpx;
    top: 50%;
    transform: translate(18rpx, -50%);
    width: 72rpx;
}
.d9v .d95 .gr {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    margin: -28rpx 100rpx 8rpx 32rpx;
    position: relative;
}
.d9v .d95 .gr .cvy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6d79.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 32rpx 32rpx;
    height: 48rpx;
    width: 48rpx;
}
.d9v .d95 .d7j {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin: 0 32rpx 32rpx;
}
.d9v .d95 .d7j .a6o {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 96rpx;
    justify-content: space-between;
    padding-left: 24rpx;
    padding-right: 24rpx;
    position: relative;
}
.d9v .d95 .d7j .a6o:not(:last-child) {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
}
.d9v .d95 .d7j .a6o .t {
    align-items: center;
    color: #151516;
    display: flex;
}
.d9v .d95 .d7j .a6o .h5 {
    margin-right: 32rpx;
}
.d9v .d95 .d7j .a6o .h5 .dd {
    margin-right: 0;
}
.d9v .d95 .d7j .a6o .dd {
    margin-right: 32rpx;
    max-width: 324rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.d9v .d95 .d7j .a6o .dd.bm- {
    color: #9c9c9c;
}
.d9v .d95 .d7j .a6o .dd.d96 {
    color: #ff6722;
}
.d9v .d95 .d7j .a6o .d {
    position: absolute;
    right: 24rpx;
    top: 50%;
    transform: translateY(-50%);
}
.c8j {
    background-color: #fff;
    bottom: 0;
    padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
    padding-top: 24rpx;
    position: fixed;
    right: 0;
    width: 100%;
}
.c8j .lm {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.d97 .d9z {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.d97 .d95 {
    margin-bottom: 24rpx;
}
.d98 {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.d98 .t {
    font-size: 34rpx;
    line-height: 46rpx;
    text-align: center;
}
.d98 .d95,
.d98 .t {
    color: #151516;
    font-weight: 500;
}
.d98 .d95 {
    font-size: 30rpx;
    line-height: 30rpx;
    margin-top: 32rpx;
}
.d98 .d99 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 8rpx;
}
.d98 .d99::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a747.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: inline-block;
    height: 32rpx;
    margin-right: 8rpx;
    position: relative;
    top: 4rpx;
    vertical-align: top;
    width: 32rpx;
}
.d98 .uo {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 40rpx;
    text-align: center;
}
.d98 .d9_ {
    color: #07c160;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 32rpx;
    text-align: center;
}
</style>
