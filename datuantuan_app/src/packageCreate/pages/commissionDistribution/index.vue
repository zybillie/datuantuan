<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="ProfitSet" v-if="false">
            <v class="bjq">
                <v
                    class="dvo"
                    v-if="
                        goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan &&
                        !goodsMap[item].goodsGroupPurchase &&
                        !(goodsMap[item].scCommissionLimitStatus || (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict))
                    "
                >
                    <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                        <v class="dvv">佣金</v>
                        <input
                            @blur="handleFixedChange"
                            class="dvq"
                            :data-is-multi="true"
                            :data-unique="item"
                            :disabled="goodsMap[item].disabled"
                            placeholder="请输入"
                            placeholderClass="dvu"
                            type="digit"
                            :value="true ? goodsMap[item].multiMinSalary : goodsMap[item].minSalary"
                        />
                        <v class="dvv">元</v>
                    </v>
                </v>
                <v class="dvm" v-else-if="goodsMap[item].scCommissionLimitStatus || (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)">
                    *暂不可设置
                </v>
                <v
                    :class="
                        'dvo ' + (goodsMap[item].scCommissionLimitStatus || (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ? 'b' : '')
                    "
                >
                    <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                        <v class="dvv">比例</v>
                        <input
                            @blur="handlePercentChange"
                            class="dvq"
                            :data-is-multi="true"
                            :data-unique="item"
                            :disabled="
                                goodsMap[item].disabled ||
                                goodsMap[item].scCommissionLimitStatus ||
                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                            "
                            placeholder="请输入"
                            placeholderClass="dvu"
                            type="digit"
                            :value="true ? goodsMap[item].multiShowRate : goodsMap[item].showRate"
                        />
                        <v class="dvv">%</v>
                    </v>
                </v>
            </v>
            <v class="bjq">
                <v
                    class="ddj"
                    v-if="
                        goodsMap[item].scCommissionLimitStatus ||
                        (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ||
                        goodsMap[item].minPriceInYuan !== goodsMap[item].maxPriceInYuan ||
                        goodsMap[item].goodsGroupPurchase
                    "
                >
                    佣金
                    <text class="dvn">
                        <block v-if="true">
                            {{
                                goodsMap[item].multiMinSalary === goodsMap[item].multiMaxSalary
                                    ? goodsMap[item].multiMinSalary
                                    : goodsMap[item].multiMinSalary + '-' + goodsMap[item].multiMaxSalary
                            }}
                        </block>
                        <block v-else>
                            {{ goodsMap[item].minSalary === goodsMap[item].maxSalary ? goodsMap[item].minSalary : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary }}
                        </block>
                    </text>
                    元
                </v>
            </v>
            <v class="bjq">
                <v class="ddj" v-if="goodsMap[item].goodsGroupPurchase">
                    拼团佣金
                    <text class="dvn">
                        <block v-if="true">
                            {{
                                goodsMap[item].multiMinGroupBuySalary === goodsMap[item].multiMaxGroupBuySalary
                                    ? goodsMap[item].multiMinGroupBuySalary
                                    : goodsMap[item].multiMinGroupBuySalary + '-' + goodsMap[item].multiMaxGroupBuySalary
                            }}
                        </block>
                        <block v-else>
                            {{
                                goodsMap[item].minGroupBuySalary === goodsMap[item].maxGroupBuySalary
                                    ? goodsMap[item].minGroupBuySalary
                                    : goodsMap[item].minGroupBuySalary + '-' + goodsMap[item].maxGroupBuySalary
                            }}
                        </block>
                    </text>
                    元
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="settlement" v-if="false">
            <v class="dv8 aiy">
                <v class="baf">第{{ canSetMultiHelpSell ? '4' : '3' }}步：选择佣金发放方式</v>
                <v @tap.native="handleDeliveredTap($event, { index: 0 })" class="dv9" :data-index="0">
                    <m :select="!isDelayCommission"></m>
                    <v class="dv_">
                        <v class="dv-">实时结款</v>
                        <v class="dwa">帮卖团长每卖出1单，就能立即获得1笔帮卖佣金</v>
                    </v>
                </v>
                <v @tap.native="handleDeliveredTap($event, { index: 1 })" class="dv9" :data-index="1">
                    <m :select="isDelayCommission"></m>
                    <v class="dv_">
                        <v class="dv-">手动发放</v>
                        <v class="dwa">由你手动发放佣金给帮卖团长，售后更可靠（供货团结束5个自然日后未发放佣金将自动发放）</v>
                    </v>
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="commissionRate" v-if="false">
            <v class="a61 aiy">
                <v :class="'du1 ' + (distributionType === DISTRIBUTION.COPY_STATIC ? ' du2 baf' : '')">
                    <v class="b8-">{{ '个人主页' }}</v>
                    <v @tap.native="showBatchSetDialog" class="agb" v-if="activiTabIndex === 0 && (noLimitCommissionGoods || canMultiHelpSell)">
                        <text>批量设置</text>
                    </v>
                </v>
                <v class="goods-search-wrap">
                    <eg
                        isPlaceHolderAlignLeft
                        @onSearch="handleSearchGoods"
                        exClsSearchClass="du4"
                        :onBlurSearch="false"
                        placeholder="搜索商品名称"
                        placeholderStyle="color: #9c9c9c"
                        :searchValue="searchKeyword"
                    ></eg>
                </v>
                <v class="duw" v-if="distributionType === DISTRIBUTION.COPY_STATIC && activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER && activiTabIndex === 1">
                    <v class="left">
                        <text>设置控价</text>
                        <v @tap.native="showCustomPriceLimitModal" class="dux"></v>
                    </v>
                    <v class="right">
                        <text>{{ enableCustomPriceLimit ? '已开启' : '已关闭' }}</text>
                        <switch @change="toggleCustomPriceLimitEnable" :checked="enableCustomPriceLimit" color="#07C160" style="scale: 0.88"></switch>
                    </v>
                </v>
                <v class="du3" v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">比例针对你的佣金设置（并非商品价格）</v>
                <v class="abd">
                    <s @loadMore="loadMoreGoodsList" :hasMore="hasMore" :loading="loading" noMoreText="" observerBgColor="#f0f0f0" :rootMargin="1800">
                        <block v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER && distributionType === DISTRIBUTION.COPY_STATIC">
                            <v class="dv0" :id="'goods-' + item" v-for="(item, index) in goodsList" :key="index">
                                <v class="r5">
                                    <v class="aco">
                                        <a :src="goodsMap[item].goodsImg" vClass="du6"></a>
                                    </v>
                                    <v class="adg">
                                        <v>
                                            <v class="d0">{{ goodsMap[item].goodsName }}</v>
                                            <v class="ai0" v-if="goodsMap[item].goodsDesc">{{ goodsMap[item].goodsDesc }}</v>
                                        </v>
                                        <v class="du_">
                                            <text v-if="goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan">￥{{ goodsMap[item].minPriceInYuan }}</text>
                                            <text v-else>￥{{ goodsMap[item].minPriceInYuan }}-{{ goodsMap[item].maxPriceInYuan }}</text>
                                        </v>
                                    </v>
                                </v>

                                <v class="dpe">
                                    <text>你的佣金</text>
                                    <text class="ll" v-if="goodsMap[item].displayMinSecondYuan === goodsMap[item].displayMaxSecondYuan">
                                        ￥{{ goodsMap[item].displayMinSecondYuan }}
                                    </text>
                                    <text class="ll" v-else>￥{{ goodsMap[item].displayMinSecondYuan }}-{{ goodsMap[item].displayMaxSecondYuan }}</text>
                                </v>

                                <v class="agc">
                                    <v class="dpe ctp">
                                        <text>给下级帮卖佣金</text>
                                        <v class="a6c" v-if="goodsMap[item].minSalary === goodsMap[item].maxSalary">
                                            <v class="bvy">
                                                <v class="dvv">佣金</v>
                                                <input
                                                    @blur="handleFixedChange"
                                                    class="dv1"
                                                    :data-unique="item"
                                                    :disabled="goodsMap[item].disabled"
                                                    placeholder="请输入"
                                                    placeholderClass="c"
                                                    type="digit"
                                                    :value="goodsMap[item].minSalary"
                                                />
                                            </v>
                                            <v @tap.native="handleInput($event, { unique: item })" class="bvy" :data-unique="item">
                                                <v class="dvv">比例</v>
                                                <input
                                                    @blur="handlePercentChange"
                                                    class="dv1"
                                                    :data-unique="item"
                                                    :disabled="goodsMap[item].disabled"
                                                    placeholder="请输入"
                                                    placeholderClass="c"
                                                    type="digit"
                                                    :value="goodsMap[item].showRate"
                                                />
                                                <v class="dvv">%</v>
                                            </v>
                                        </v>
                                        <v class="bvy" v-else>
                                            <v class="dvv">比例</v>
                                            <input
                                                @blur="handlePercentChange"
                                                class="dv1"
                                                :data-unique="item"
                                                :disabled="goodsMap[item].disabled"
                                                placeholder="请输入"
                                                placeholderClass="c"
                                                type="digit"
                                                :value="goodsMap[item].showRate"
                                            />
                                            <v class="dvv">%</v>
                                        </v>
                                    </v>
                                    <v class="dv3" v-if="goodsMap[item].minSalary !== goodsMap[item].maxSalary">
                                        佣金
                                        <text class="ll bqf">
                                            ¥{{
                                                goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                    ? goodsMap[item].minSalary
                                                    : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                            }}
                                        </text>
                                    </v>
                                    <v class="dv2">
                                        除去下级帮卖佣金后可赚：
                                        <text class="bqf" v-if="goodsMap[item].showRate">{{ goodsMap[item].showSelfSalary }}</text>
                                        <text v-else>自动计算</text>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <block v-else>
                            <v class="abe" :id="'goods-' + item" v-for="(item, index) in goodsList" :key="index">
                                <v class="aco">
                                    <a :src="goodsMap[item].goodsImg" vClass="du6"></a>
                                </v>

                                <v class="adg">
                                    <v>
                                        <v class="du7">
                                            <v class="du8" v-if="goodsMap[item].goodsGroupPurchase"></v>
                                            <v :class="'d0 ' + (goodsMap[item].goodsGroupPurchase ? 'du9' : '')">{{ goodsMap[item].goodsName }}</v>
                                        </v>
                                        <v class="ai0" v-if="goodsMap[item].goodsDesc">{{ goodsMap[item].goodsDesc }}</v>
                                        <v class="du_">
                                            <v class="abf dva">
                                                <text class="azy">￥</text>
                                                <text class="ka" v-if="goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan">{{ goodsMap[item].minPriceInYuan }}</text>
                                                <text class="ka" v-else>{{ goodsMap[item].minPriceInYuan }}-{{ goodsMap[item].maxPriceInYuan }}</text>
                                                <block v-if="isSupplyChain && goodsMap[item].costPriceHighYuan">
                                                    <text class="du-" v-if="goodsMap[item].costPriceLowYuan === goodsMap[item].costPriceHighYuan">
                                                        成本价{{ goodsMap[item].costPriceHighYuan }}
                                                    </text>
                                                    <text class="du-" v-else>成本价{{ goodsMap[item].costPriceLowYuan }}-{{ goodsMap[item].costPriceHighYuan }}</text>
                                                </block>
                                                <block v-else-if="isNewSettleChain && goodsMap[item].realCostPriceInterval[1]">
                                                    <text class="du-" v-if="goodsMap[item].realCostPriceInterval[0] === goodsMap[item].realCostPriceInterval[1]">
                                                        成本价{{ goodsMap[item].realCostPriceInterval[0] }}
                                                    </text>
                                                    <text class="du-" v-else>
                                                        成本价{{ goodsMap[item].realCostPriceInterval[0] }}-{{ goodsMap[item].realCostPriceInterval[1] }}
                                                    </text>
                                                </block>
                                            </v>
                                            <v class="abf dvb" v-if="goodsMap[item].goodsGroupPurchase">
                                                <text>拼团价￥</text>
                                                <text v-if="goodsMap[item].minGroupBuyPriceInYuan === goodsMap[item].maxGroupBuyPriceInYuan">
                                                    {{ goodsMap[item].minGroupBuyPriceInYuan }}
                                                </text>
                                                <text v-else>{{ goodsMap[item].minGroupBuyPriceInYuan }}-{{ goodsMap[item].maxGroupBuyPriceInYuan }}</text>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="dvc" v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                                        <v class="dvd">
                                            <text class="bourn">佣金</text>
                                            <text class="dve" v-if="goodsMap[item].displayMinSecondYuan === goodsMap[item].displayMaxSecondYuan">
                                                ￥{{ goodsMap[item].displayMinSecondYuan }}
                                            </text>
                                            <text class="dve" v-else>￥{{ goodsMap[item].displayMinSecondYuan }}-{{ goodsMap[item].displayMaxSecondYuan }}</text>
                                        </v>
                                        <v class="dvo">
                                            <v class="y4">
                                                <v class="dvv">比例</v>
                                                <input
                                                    @blur="handlePercentChange"
                                                    class="dvq"
                                                    :data-unique="item"
                                                    :disabled="goodsMap[item].disabled"
                                                    placeholder="请输入"
                                                    placeholderClass="dvu"
                                                    type="digit"
                                                    :value="goodsMap[item].showRate"
                                                />
                                                <v class="dvv">%</v>
                                            </v>
                                        </v>
                                        <v class="dvf">
                                            <v class="dvi">
                                                <block v-if="goodsMap[item].minSecondYuan === goodsMap[item].maxSecondYuan && !goodsMap[item].goodsGroupPurchase">
                                                    <v class="dvg">分享帮卖</v>
                                                    <v class="dvo ac2">
                                                        <v class="y4">
                                                            <v class="dvv">佣金</v>
                                                            <input
                                                                @blur="handleFixedChange"
                                                                class="dvq"
                                                                :data-unique="item"
                                                                :disabled="goodsMap[item].disabled"
                                                                placeholder="请输入"
                                                                placeholderClass="dvu"
                                                                type="digit"
                                                                :value="goodsMap[item].minSalary"
                                                            />
                                                            <v class="dvv">元</v>
                                                        </v>
                                                    </v>
                                                </block>
                                                <v class="ddj dvh" v-else>
                                                    分享帮卖佣金
                                                    <text class="dvn">
                                                        {{
                                                            goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                ? goodsMap[item].minSalary
                                                                : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                        }}
                                                    </text>
                                                    元
                                                </v>
                                            </v>
                                        </v>
                                    </v>
                                    <block v-else>
                                        <v class="dvj" v-if="activiTabIndex === 0">
                                            <block v-if="canMultiHelpSell">
                                                <v class="dvk">二级帮卖佣金</v>
                                                <!-- parse <template is="ProfitSet" :data="item:item,goodsMap:goodsMap,disable:goodsMap[item].scCommissionLimitStatus||goodsMap[item].supplierRestrict&&goodsMap[item].supplierRestrict.isCommissionRestrict"></template> -->
                                                <block name="ProfitSet">
                                                    <v class="bjq">
                                                        <v
                                                            class="dvo"
                                                            v-if="
                                                                goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan &&
                                                                !goodsMap[item].goodsGroupPurchase &&
                                                                !(
                                                                    goodsMap[item].scCommissionLimitStatus ||
                                                                    (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                )
                                                            "
                                                        >
                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                <v class="dvv">佣金</v>
                                                                <input
                                                                    @blur="handleFixedChange"
                                                                    class="dvq"
                                                                    :data-is-multi="isMulti"
                                                                    :data-unique="item"
                                                                    :disabled="goodsMap[item].disabled"
                                                                    placeholder="请输入"
                                                                    placeholderClass="dvu"
                                                                    type="digit"
                                                                    :value="isMulti ? goodsMap[item].multiMinSalary : goodsMap[item].minSalary"
                                                                />
                                                                <v class="dvv">元</v>
                                                            </v>
                                                        </v>
                                                        <v
                                                            class="dvm"
                                                            v-else-if="
                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                            "
                                                        >
                                                            *暂不可设置
                                                        </v>
                                                        <v
                                                            :class="
                                                                'dvo ' +
                                                                (goodsMap[item].scCommissionLimitStatus ||
                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                    ? 'b'
                                                                    : '')
                                                            "
                                                        >
                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                <v class="dvv">比例</v>
                                                                <input
                                                                    @blur="handlePercentChange"
                                                                    class="dvq"
                                                                    :data-is-multi="isMulti"
                                                                    :data-unique="item"
                                                                    :disabled="
                                                                        goodsMap[item].disabled ||
                                                                        goodsMap[item].scCommissionLimitStatus ||
                                                                        (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                    "
                                                                    placeholder="请输入"
                                                                    placeholderClass="dvu"
                                                                    type="digit"
                                                                    :value="isMulti ? goodsMap[item].multiShowRate : goodsMap[item].showRate"
                                                                />
                                                                <v class="dvv">%</v>
                                                            </v>
                                                        </v>
                                                    </v>
                                                    <v class="bjq">
                                                        <v
                                                            class="ddj"
                                                            v-if="
                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ||
                                                                goodsMap[item].minPriceInYuan !== goodsMap[item].maxPriceInYuan ||
                                                                goodsMap[item].goodsGroupPurchase
                                                            "
                                                        >
                                                            佣金
                                                            <text class="dvn">
                                                                <block v-if="isMulti">
                                                                    {{
                                                                        goodsMap[item].multiMinSalary === goodsMap[item].multiMaxSalary
                                                                            ? goodsMap[item].multiMinSalary
                                                                            : goodsMap[item].multiMinSalary + '-' + goodsMap[item].multiMaxSalary
                                                                    }}
                                                                </block>
                                                                <block v-else>
                                                                    {{
                                                                        goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                            ? goodsMap[item].minSalary
                                                                            : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                    }}
                                                                </block>
                                                            </text>
                                                            元
                                                        </v>
                                                    </v>
                                                    <v class="bjq">
                                                        <v class="ddj" v-if="goodsMap[item].goodsGroupPurchase">
                                                            拼团佣金
                                                            <text class="dvn">
                                                                <block v-if="isMulti">
                                                                    {{
                                                                        goodsMap[item].multiMinGroupBuySalary === goodsMap[item].multiMaxGroupBuySalary
                                                                            ? goodsMap[item].multiMinGroupBuySalary
                                                                            : goodsMap[item].multiMinGroupBuySalary + '-' + goodsMap[item].multiMaxGroupBuySalary
                                                                    }}
                                                                </block>
                                                                <block v-else>
                                                                    {{
                                                                        goodsMap[item].minGroupBuySalary === goodsMap[item].maxGroupBuySalary
                                                                            ? goodsMap[item].minGroupBuySalary
                                                                            : goodsMap[item].minGroupBuySalary + '-' + goodsMap[item].maxGroupBuySalary
                                                                    }}
                                                                </block>
                                                            </text>
                                                            元
                                                        </v>
                                                    </v>
                                                </block>
                                                <v class="dvk">
                                                    <text>其中，含三级帮卖佣金(选填)</text>
                                                    <v @tap.native="showProfitIntroDialog" class="dvl"></v>
                                                </v>
                                                <!-- parse <template is="ProfitSet" :data="{item:item,goodsMap:goodsMap,isMulti:true}"></template> -->
                                                <block name="ProfitSet" v-if="false">
                                                    <v class="bjq">
                                                        <v
                                                            class="dvo"
                                                            v-if="
                                                                goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan &&
                                                                !goodsMap[item].goodsGroupPurchase &&
                                                                !(
                                                                    goodsMap[item].scCommissionLimitStatus ||
                                                                    (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                )
                                                            "
                                                        >
                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                <v class="dvv">佣金</v>
                                                                <input
                                                                    @blur="handleFixedChange"
                                                                    class="dvq"
                                                                    :data-is-multi="true"
                                                                    :data-unique="item"
                                                                    :disabled="goodsMap[item].disabled"
                                                                    placeholder="请输入"
                                                                    placeholderClass="dvu"
                                                                    type="digit"
                                                                    :value="true ? goodsMap[item].multiMinSalary : goodsMap[item].minSalary"
                                                                />
                                                                <v class="dvv">元</v>
                                                            </v>
                                                        </v>
                                                        <v
                                                            class="dvm"
                                                            v-else-if="
                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                            "
                                                        >
                                                            *暂不可设置
                                                        </v>
                                                        <v
                                                            :class="
                                                                'dvo ' +
                                                                (goodsMap[item].scCommissionLimitStatus ||
                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                    ? 'b'
                                                                    : '')
                                                            "
                                                        >
                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                <v class="dvv">比例</v>
                                                                <input
                                                                    @blur="handlePercentChange"
                                                                    class="dvq"
                                                                    :data-is-multi="true"
                                                                    :data-unique="item"
                                                                    :disabled="
                                                                        goodsMap[item].disabled ||
                                                                        goodsMap[item].scCommissionLimitStatus ||
                                                                        (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                    "
                                                                    placeholder="请输入"
                                                                    placeholderClass="dvu"
                                                                    type="digit"
                                                                    :value="true ? goodsMap[item].multiShowRate : goodsMap[item].showRate"
                                                                />
                                                                <v class="dvv">%</v>
                                                            </v>
                                                        </v>
                                                    </v>
                                                    <v class="bjq">
                                                        <v
                                                            class="ddj"
                                                            v-if="
                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ||
                                                                goodsMap[item].minPriceInYuan !== goodsMap[item].maxPriceInYuan ||
                                                                goodsMap[item].goodsGroupPurchase
                                                            "
                                                        >
                                                            佣金
                                                            <text class="dvn">
                                                                <block v-if="true">
                                                                    {{
                                                                        goodsMap[item].multiMinSalary === goodsMap[item].multiMaxSalary
                                                                            ? goodsMap[item].multiMinSalary
                                                                            : goodsMap[item].multiMinSalary + '-' + goodsMap[item].multiMaxSalary
                                                                    }}
                                                                </block>
                                                                <block v-else>
                                                                    {{
                                                                        goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                            ? goodsMap[item].minSalary
                                                                            : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                    }}
                                                                </block>
                                                            </text>
                                                            元
                                                        </v>
                                                    </v>
                                                    <v class="bjq">
                                                        <v class="ddj" v-if="goodsMap[item].goodsGroupPurchase">
                                                            拼团佣金
                                                            <text class="dvn">
                                                                <block v-if="true">
                                                                    {{
                                                                        goodsMap[item].multiMinGroupBuySalary === goodsMap[item].multiMaxGroupBuySalary
                                                                            ? goodsMap[item].multiMinGroupBuySalary
                                                                            : goodsMap[item].multiMinGroupBuySalary + '-' + goodsMap[item].multiMaxGroupBuySalary
                                                                    }}
                                                                </block>
                                                                <block v-else>
                                                                    {{
                                                                        goodsMap[item].minGroupBuySalary === goodsMap[item].maxGroupBuySalary
                                                                            ? goodsMap[item].minGroupBuySalary
                                                                            : goodsMap[item].minGroupBuySalary + '-' + goodsMap[item].maxGroupBuySalary
                                                                    }}
                                                                </block>
                                                            </text>
                                                            元
                                                        </v>
                                                    </v>
                                                </block>
                                            </block>
                                            <!-- parse <template is="ProfitSet" :data="item:item,goodsMap:goodsMap,disable:goodsMap[item].scCommissionLimitStatus||goodsMap[item].supplierRestrict&&goodsMap[item].supplierRestrict.isCommissionRestrict" v-else></template> -->
                                            <block name="ProfitSet" v-if="false" v-else>
                                                <v class="bjq">
                                                    <v
                                                        class="dvo"
                                                        v-if="
                                                            goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan &&
                                                            !goodsMap[item].goodsGroupPurchase &&
                                                            !(
                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                            )
                                                        "
                                                    >
                                                        <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                            <v class="dvv">佣金</v>
                                                            <input
                                                                @blur="handleFixedChange"
                                                                class="dvq"
                                                                :data-is-multi="true"
                                                                :data-unique="item"
                                                                :disabled="goodsMap[item].disabled"
                                                                placeholder="请输入"
                                                                placeholderClass="dvu"
                                                                type="digit"
                                                                :value="true ? goodsMap[item].multiMinSalary : goodsMap[item].minSalary"
                                                            />
                                                            <v class="dvv">元</v>
                                                        </v>
                                                    </v>
                                                    <v
                                                        class="dvm"
                                                        v-else-if="
                                                            goodsMap[item].scCommissionLimitStatus ||
                                                            (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                        "
                                                    >
                                                        *暂不可设置
                                                    </v>
                                                    <v
                                                        :class="
                                                            'dvo ' +
                                                            (goodsMap[item].scCommissionLimitStatus ||
                                                            (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                ? 'b'
                                                                : '')
                                                        "
                                                    >
                                                        <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                            <v class="dvv">比例</v>
                                                            <input
                                                                @blur="handlePercentChange"
                                                                class="dvq"
                                                                :data-is-multi="true"
                                                                :data-unique="item"
                                                                :disabled="
                                                                    goodsMap[item].disabled ||
                                                                    goodsMap[item].scCommissionLimitStatus ||
                                                                    (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                "
                                                                placeholder="请输入"
                                                                placeholderClass="dvu"
                                                                type="digit"
                                                                :value="true ? goodsMap[item].multiShowRate : goodsMap[item].showRate"
                                                            />
                                                            <v class="dvv">%</v>
                                                        </v>
                                                    </v>
                                                </v>
                                                <v class="bjq">
                                                    <v
                                                        class="ddj"
                                                        v-if="
                                                            goodsMap[item].scCommissionLimitStatus ||
                                                            (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ||
                                                            goodsMap[item].minPriceInYuan !== goodsMap[item].maxPriceInYuan ||
                                                            goodsMap[item].goodsGroupPurchase
                                                        "
                                                    >
                                                        佣金
                                                        <text class="dvn">
                                                            <block v-if="true">
                                                                {{
                                                                    goodsMap[item].multiMinSalary === goodsMap[item].multiMaxSalary
                                                                        ? goodsMap[item].multiMinSalary
                                                                        : goodsMap[item].multiMinSalary + '-' + goodsMap[item].multiMaxSalary
                                                                }}
                                                            </block>
                                                            <block v-else>
                                                                {{
                                                                    goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                        ? goodsMap[item].minSalary
                                                                        : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                }}
                                                            </block>
                                                        </text>
                                                        元
                                                    </v>
                                                </v>
                                                <v class="bjq">
                                                    <v class="ddj" v-if="goodsMap[item].goodsGroupPurchase">
                                                        拼团佣金
                                                        <text class="dvn">
                                                            <block v-if="true">
                                                                {{
                                                                    goodsMap[item].multiMinGroupBuySalary === goodsMap[item].multiMaxGroupBuySalary
                                                                        ? goodsMap[item].multiMinGroupBuySalary
                                                                        : goodsMap[item].multiMinGroupBuySalary + '-' + goodsMap[item].multiMaxGroupBuySalary
                                                                }}
                                                            </block>
                                                            <block v-else>
                                                                {{
                                                                    goodsMap[item].minGroupBuySalary === goodsMap[item].maxGroupBuySalary
                                                                        ? goodsMap[item].minGroupBuySalary
                                                                        : goodsMap[item].minGroupBuySalary + '-' + goodsMap[item].maxGroupBuySalary
                                                                }}
                                                            </block>
                                                        </text>
                                                        元
                                                    </v>
                                                </v>
                                            </block>
                                        </v>
                                        <v class="z_" v-else>
                                            <v @tap.native="handleClickCostPrice($event, { unique: item })" class="dvo dvp" :data-unique="item">
                                                <block
                                                    v-if="
                                                        goodsMap[item].needGoToMulSku && goodsMap[item].costPriceYuanInterval[1] && goodsMap[item].costPriceYuanInterval[1] !== '0'
                                                    "
                                                >
                                                    供货价
                                                    <v class="dvq dvr" v-if="goodsMap[item].costPriceYuanInterval[0] === goodsMap[item].costPriceYuanInterval[1]">
                                                        {{ goodsMap[item].costPriceYuanInterval[0] }}
                                                    </v>
                                                    <v class="dvq dvr dvs" v-else>{{ goodsMap[item].costPriceYuanInterval[0] }}-{{ goodsMap[item].costPriceYuanInterval[1] }}</v>
                                                    <v class="dvv">元</v>
                                                </block>
                                                <block v-else-if="!goodsMap[item].needGoToMulSku">
                                                    供货价
                                                    <input
                                                        @blur="handleCostPriceChange"
                                                        class="dvq dvr"
                                                        :data-unique="item"
                                                        placeholder="请输入"
                                                        placeholderClass="dvu"
                                                        type="digit"
                                                        :value="goodsMap[item].skuList[0].commissionCostPriceYuan"
                                                    />
                                                    <v class="dvv">元</v>
                                                </block>
                                                <v class="cy0" v-else>去设置</v>
                                            </v>
                                            <v @tap.native="handleClickCostPrice($event, { unique: item })" class="dvw" :data-unique="item" v-if="enableCustomPriceLimit">
                                                <block
                                                    v-if="
                                                        goodsMap[item].needGoToMulSku &&
                                                        goodsMap[item].limitMinPriceYuanInterval[1] &&
                                                        goodsMap[item].limitMinPriceYuanInterval[1] !== '0'
                                                    "
                                                >
                                                    <text class="dvx">最低团购价</text>
                                                    <v class="dvo">
                                                        控价
                                                        <v class="dvq dvy" v-if="goodsMap[item].limitMinPriceYuanInterval[0] === goodsMap[item].limitMinPriceYuanInterval[1]">
                                                            {{ goodsMap[item].limitMinPriceYuanInterval[0] }}
                                                        </v>
                                                        <v class="dvq dvt" v-else>
                                                            {{ goodsMap[item].limitMinPriceYuanInterval[0] }}-{{ goodsMap[item].limitMinPriceYuanInterval[1] }}
                                                        </v>
                                                        <v class="dvv">元</v>
                                                    </v>
                                                </block>
                                                <block v-else-if="!goodsMap[item].needGoToMulSku">
                                                    <text class="dvx">最低团购价</text>
                                                    <v class="dvo">
                                                        控价
                                                        <input
                                                            @blur="handleCommissionLimitMinPriceChange"
                                                            class="dvq dvy"
                                                            :data-unique="item"
                                                            placeholder="请输入"
                                                            placeholderClass="dvu"
                                                            type="digit"
                                                            :value="goodsMap[item].skuList[0].commissionLimitMinPriceYuan"
                                                        />
                                                        <v class="dvv">元</v>
                                                    </v>
                                                </block>
                                                <v class="dvz" v-else-if="goodsMap[item].costPriceYuanInterval[1] && goodsMap[item].costPriceYuanInterval[1] !== '0'">
                                                    去设置最低团购价
                                                </v>
                                            </v>
                                        </v>
                                    </block>
                                </v>
                            </v>
                        </block>
                    </s>
                    <v class="du5" v-if="searchResultEmpty">
                        <bw hintText="暂无搜索结果" type="search"></bw>
                    </v>
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="setting" v-if="false">
            <v class="aiy">
                <block v-if="activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                    <v class="dv4">选填项</v>
                    <v class="dv5" v-if="!canMultiHelpSell || multiHelpSellType !== MULTI_SELL.copySell">
                        <text>选择团长帮卖</text>
                        <v @tap.native="handleTapPartHelpSell" class="dv6">
                            {{ type === PART_HELP_SELL_TYPE.ALL ? '所有团长' : '部分团长' }}
                            <a src="/static/packageCreate/pages/commissionDistribution/wx/5a12.png" vClass="dv7"></a>
                        </v>
                    </v>
                    <block v-if="distributionType === DISTRIBUTION.COPY_STATIC">
                        <v @tap.native="checkCanModify" class="dv5 age" v-if="!canMultiHelpSell || multiHelpSellType === MULTI_SELL.shareSell">
                            <text>允许团长任选商品开团</text>
                            <switch
                                @change="changeSwitch"
                                :checked="allowPartGoodsHelpSell"
                                color="#07C160"
                                data-path="allowPartGoodsHelpSell"
                                :disabled="!canModify"
                                style="scale: 0.88"
                            ></switch>
                        </v>
                        <v class="dv5 age">
                            <text>允许展示帮卖团长排行</text>
                            <switch @change="changeSwitch" :checked="isShowHelpSellRank" color="#07C160" data-path="isShowHelpSellRank" style="scale: 0.88"></switch>
                        </v>
                    </block>
                </block>
                <v class="dut" v-else>
                    <text>结款方式</text>
                    <text class="cyy">供货团长设置{{ isDelayCommission ? '手动发放' : '实时结款' }}</text>
                </v>
                <v class="dwb" v-if="!promise.isEmpty(helpSellPromiseEditInfo)">
                    <v class="dd-" style="display: flex; align-items: center">
                        <v class="dwk">
                            <v class="dwc">帮卖承诺</v>
                            <v class="dwd">设置帮卖承诺可提高帮卖团长开团意愿，若未履行承诺，可能会影响帮卖团长开团积极性</v>
                        </v>
                        <v class="dwl">
                            <switch checked disabled @tap="removeHelpSellEditInfo" color="#07C160" style="scale: 0.88; margin-right: -16rpx"></switch>
                        </v>
                    </v>
                    <v class="dwe dwm">
                        <v class="dwk">
                            <v class="dwf">
                                <v class="dwg"></v>
                                <v class="b26">发货时间</v>
                            </v>
                            <v class="dwh">用户下单后在对应时间内上传物流单号</v>
                            <v class="dwi">
                                <v
                                    @tap.native.stop.prevent="handlePromiseSelect($event, { path: 'deliveryTimeType', type: item.type })"
                                    :class="'dwj ' + (helpSellPromiseEditInfo.deliveryTimeType === item.type ? 'lz' : '')"
                                    data-path="deliveryTimeType"
                                    :data-type="item.type"
                                    v-for="(item, index) in deliveryTimeList"
                                    :key="index"
                                >
                                    {{ item.label }}
                                </v>
                            </v>
                        </v>
                        <v @tap.native="checkPromiseTemplate" class="dwl">
                            <switch
                                disabled
                                @change="handlePromiseSelect"
                                :checked="helpSellPromiseEditInfo.deliverySelected"
                                color="#07C160"
                                data-path="deliveryTimeType"
                                style="scale: 0.88; margin-right: -16rpx"
                            ></switch>
                        </v>
                    </v>
                    <v class="dwe dwn">
                        <v class="dwk">
                            <v class="dwf">
                                <v class="dwg"></v>
                                <v class="b26">售后处理时间</v>
                            </v>
                            <v class="dwh">
                                帮卖团长同意退款后对应时间内操作
                                <v></v>
                                (同意、拒绝均为操作)
                            </v>
                            <v class="dwi">
                                <v
                                    @tap.native.stop.prevent="handlePromiseSelect($event, { path: 'afterSaleManagerTimeType', type: item.type })"
                                    :class="'dwj ' + (helpSellPromiseEditInfo.afterSaleManagerTimeType === item.type ? 'lz' : '')"
                                    data-path="afterSaleManagerTimeType"
                                    :data-type="item.type"
                                    v-for="(item, index) in afterSaleTimeList"
                                    :key="index"
                                >
                                    {{ item.label }}
                                </v>
                            </v>
                        </v>
                        <v @tap.native="checkPromiseTemplate" class="dwl">
                            <switch
                                disabled
                                @change="handlePromiseSelect"
                                :checked="helpSellPromiseEditInfo.afterSaleSelected"
                                color="#07C160"
                                data-path="afterSaleManagerTimeType"
                                style="scale: 0.88; margin-right: -16rpx"
                            ></switch>
                        </v>
                    </v>
                </v>
                <v class="dwo">
                    <v class="dwp dwq">帮卖说明</v>
                    <v class="dws">
                        <v class="blb">设置以下帮卖承诺可提高帮卖团长开团量</v>
                        <v class="cdl">
                            <v
                                @tap.native.stop.prevent="handleAddIntroduce($event, { index })"
                                class="lj"
                                :data-index="index"
                                v-for="(item, index) in HELP_SELL_PROMISE"
                                :key="index"
                            >
                                {{ item }}
                            </v>
                        </v>
                    </v>
                    <v class="dwr">
                        <textarea
                            @blur="handlerTextareaChange"
                            @confirm="handlerTextareaChange"
                            @input="handlerTextareaInput"
                            class="dei"
                            cursorSpacing="40"
                            maxlength="100"
                            placeholder="请输入想告诉帮卖团长的信息（如：水果破损包赔）"
                            placeholderStyle="color: #9C9C9C"
                            :value="supplyTips"
                        ></textarea>
                    </v>
                </v>
            </v>
        </block>
        <r style="display: contents">
            <el usePlace :title="'个人主页'"></el>
            <v class="duy">
                <v @tap.native="goToKnownHelpSell" class="duz">
                    如何设置帮卖
                    <text class="btn">查看规则</text>
                </v>
                <block v-if="distributionType === DISTRIBUTION.COPY_STATIC && activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                    <v class="aiy" v-if="canSetMultiHelpSell">
                        <v class="baf">第1步：设置复制帮卖类型</v>
                        <v @tap.native="checkCanModify" class="dut">
                            <text>允许帮卖团长继续设置帮卖</text>
                            <switch @change="changeSecondShareSellSwitch" :checked="canMultiHelpSell" color="#07C160" :disabled="!canModify" style="scale: 0.88"></switch>
                        </v>
                        <v class="dut" v-if="canMultiHelpSell">
                            <text>允许的帮卖方式</text>
                            <v class="a6c">
                                <block v-if="currentUserInfo.canMultiCopyHelpSell && isFirstCanCopyShare">
                                    <v @tap.native="switchMultiHelpSellType($event, { type: MULTI_SELL.shareSell })" class="a6c c_2" :data-type="MULTI_SELL.shareSell">
                                        <m :disabled="!canModify" :select="multiHelpSellType === MULTI_SELL.shareSell"></m>
                                        <text class="hj">分享帮卖</text>
                                    </v>
                                    <v @tap.native="switchMultiHelpSellType($event, { type: MULTI_SELL.copySell })" class="a6c c_2" :data-type="MULTI_SELL.copySell">
                                        <m :disabled="!canModify" :select="multiHelpSellType === MULTI_SELL.copySell"></m>
                                        <text class="hj">复制帮卖</text>
                                    </v>
                                </block>
                                <v
                                    @tap.native="switchMultiHelpSellType($event, { type: MULTI_SELL.shareSell })"
                                    class="a6c c_2"
                                    :data-type="MULTI_SELL.shareSell"
                                    v-else-if="isFirstCanCopyShare"
                                >
                                    <text class="hj">分享帮卖</text>
                                </v>
                                <v @tap.native="switchMultiHelpSellType($event, { type: MULTI_SELL.copySell })" class="a6c c_2" :data-type="MULTI_SELL.copySell" v-else>
                                    <text class="hj">复制帮卖</text>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="aiy">
                        <ls
                            @handleClick="handleClickTap"
                            :content="commissionTypeOptions"
                            :hiddenTab="distributionType !== DISTRIBUTION.COPY_STATIC || !canModify || !canShowFreePricingEntry"
                            :tabIndex="activiTabIndex"
                            :title="'第' + (canSetMultiHelpSell ? '2' : '1') + '步：选择佣金类型'"
                        ></ls>
                    </v>
                    <v :class="activiTabIndex === 0 ? 'duu' : 'duv'">
                        <!-- parse <template is="commissionRate" :data="title:'第'+(canSetMultiHelpSell?'3':'2')+'步：'+(activiTabIndex===0?'设置佣金比例':'设置供货价'),canMultiHelpSell:canMultiHelpSell,distributionType:distributionType,DISTRIBUTION:DISTRIBUTION,activiTabIndex:activiTabIndex,activityType:activityType,ACTIVITY_TYPE:ACTIVITY_TYPE,hasMore:hasMore,loading:loading,goodsList:goodsList,noLimitCommissionGoods:noLimitCommissionGoods,enableCustomPriceLimit:enableCustomPriceLimit,isNewSettleChain:isNewSettleChain,goodsMap:goodsMap,searchKeyword:searchKeyword,searchResultEmpty:searchResultEmpty"></template> -->
                        <block name="commissionRate">
                            <v class="a61 aiy">
                                <v :class="'du1 ' + (distributionType === DISTRIBUTION.COPY_STATIC ? ' du2 baf' : '')">
                                    <v class="b8-">{{ '个人主页' }}</v>
                                    <v @tap.native="showBatchSetDialog" class="agb" v-if="activiTabIndex === 0 && (noLimitCommissionGoods || canMultiHelpSell)">
                                        <text>批量设置</text>
                                    </v>
                                </v>
                                <v class="goods-search-wrap">
                                    <eg
                                        isPlaceHolderAlignLeft
                                        @onSearch="handleSearchGoods"
                                        exClsSearchClass="du4"
                                        :onBlurSearch="false"
                                        placeholder="搜索商品名称"
                                        placeholderStyle="color: #9c9c9c"
                                        :searchValue="searchKeyword"
                                    ></eg>
                                </v>
                                <v class="duw" v-if="distributionType === DISTRIBUTION.COPY_STATIC && activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER && activiTabIndex === 1">
                                    <v class="left">
                                        <text>设置控价</text>
                                        <v @tap.native="showCustomPriceLimitModal" class="dux"></v>
                                    </v>
                                    <v class="right">
                                        <text>{{ enableCustomPriceLimit ? '已开启' : '已关闭' }}</text>
                                        <switch @change="toggleCustomPriceLimitEnable" :checked="enableCustomPriceLimit" color="#07C160" style="scale: 0.88"></switch>
                                    </v>
                                </v>
                                <v class="du3" v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">比例针对你的佣金设置（并非商品价格）</v>
                                <v class="abd">
                                    <s @loadMore="loadMoreGoodsList" :hasMore="hasMore" :loading="loading" noMoreText="" observerBgColor="#f0f0f0" :rootMargin="1800">
                                        <block v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER && distributionType === DISTRIBUTION.COPY_STATIC">
                                            <v class="dv0" :id="'goods-' + item" v-for="(item, index) in goodsList" :key="index">
                                                <v class="r5">
                                                    <v class="aco">
                                                        <a :src="goodsMap[item].goodsImg" vClass="du6"></a>
                                                    </v>
                                                    <v class="adg">
                                                        <v>
                                                            <v class="d0">{{ goodsMap[item].goodsName }}</v>
                                                            <v class="ai0" v-if="goodsMap[item].goodsDesc">{{ goodsMap[item].goodsDesc }}</v>
                                                        </v>
                                                        <v class="du_">
                                                            <text v-if="goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan">
                                                                ￥{{ goodsMap[item].minPriceInYuan }}
                                                            </text>
                                                            <text v-else>￥{{ goodsMap[item].minPriceInYuan }}-{{ goodsMap[item].maxPriceInYuan }}</text>
                                                        </v>
                                                    </v>
                                                </v>

                                                <v class="dpe">
                                                    <text>你的佣金</text>
                                                    <text class="ll" v-if="goodsMap[item].displayMinSecondYuan === goodsMap[item].displayMaxSecondYuan">
                                                        ￥{{ goodsMap[item].displayMinSecondYuan }}
                                                    </text>
                                                    <text class="ll" v-else>￥{{ goodsMap[item].displayMinSecondYuan }}-{{ goodsMap[item].displayMaxSecondYuan }}</text>
                                                </v>

                                                <v class="agc">
                                                    <v class="dpe ctp">
                                                        <text>给下级帮卖佣金</text>
                                                        <v class="a6c" v-if="goodsMap[item].minSalary === goodsMap[item].maxSalary">
                                                            <v class="bvy">
                                                                <v class="dvv">佣金</v>
                                                                <input
                                                                    @blur="handleFixedChange"
                                                                    class="dv1"
                                                                    :data-unique="item"
                                                                    :disabled="goodsMap[item].disabled"
                                                                    placeholder="请输入"
                                                                    placeholderClass="c"
                                                                    type="digit"
                                                                    :value="goodsMap[item].minSalary"
                                                                />
                                                            </v>
                                                            <v @tap.native="handleInput($event, { unique: item })" class="bvy" :data-unique="item">
                                                                <v class="dvv">比例</v>
                                                                <input
                                                                    @blur="handlePercentChange"
                                                                    class="dv1"
                                                                    :data-unique="item"
                                                                    :disabled="goodsMap[item].disabled"
                                                                    placeholder="请输入"
                                                                    placeholderClass="c"
                                                                    type="digit"
                                                                    :value="goodsMap[item].showRate"
                                                                />
                                                                <v class="dvv">%</v>
                                                            </v>
                                                        </v>
                                                        <v class="bvy" v-else>
                                                            <v class="dvv">比例</v>
                                                            <input
                                                                @blur="handlePercentChange"
                                                                class="dv1"
                                                                :data-unique="item"
                                                                :disabled="goodsMap[item].disabled"
                                                                placeholder="请输入"
                                                                placeholderClass="c"
                                                                type="digit"
                                                                :value="goodsMap[item].showRate"
                                                            />
                                                            <v class="dvv">%</v>
                                                        </v>
                                                    </v>
                                                    <v class="dv3" v-if="goodsMap[item].minSalary !== goodsMap[item].maxSalary">
                                                        佣金
                                                        <text class="ll bqf">
                                                            ¥{{
                                                                goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                    ? goodsMap[item].minSalary
                                                                    : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                            }}
                                                        </text>
                                                    </v>
                                                    <v class="dv2">
                                                        除去下级帮卖佣金后可赚：
                                                        <text class="bqf" v-if="goodsMap[item].showRate">{{ goodsMap[item].showSelfSalary }}</text>
                                                        <text v-else>自动计算</text>
                                                    </v>
                                                </v>
                                            </v>
                                        </block>
                                        <block v-else>
                                            <v class="abe" :id="'goods-' + item" v-for="(item, index) in goodsList" :key="index">
                                                <v class="aco">
                                                    <a :src="goodsMap[item].goodsImg" vClass="du6"></a>
                                                </v>

                                                <v class="adg">
                                                    <v>
                                                        <v class="du7">
                                                            <v class="du8" v-if="goodsMap[item].goodsGroupPurchase"></v>
                                                            <v :class="'d0 ' + (goodsMap[item].goodsGroupPurchase ? 'du9' : '')">{{ goodsMap[item].goodsName }}</v>
                                                        </v>
                                                        <v class="ai0" v-if="goodsMap[item].goodsDesc">{{ goodsMap[item].goodsDesc }}</v>
                                                        <v class="du_">
                                                            <v class="abf dva">
                                                                <text class="azy">￥</text>
                                                                <text class="ka" v-if="goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan">
                                                                    {{ goodsMap[item].minPriceInYuan }}
                                                                </text>
                                                                <text class="ka" v-else>{{ goodsMap[item].minPriceInYuan }}-{{ goodsMap[item].maxPriceInYuan }}</text>
                                                                <block v-if="isSupplyChain && goodsMap[item].costPriceHighYuan">
                                                                    <text class="du-" v-if="goodsMap[item].costPriceLowYuan === goodsMap[item].costPriceHighYuan">
                                                                        成本价{{ goodsMap[item].costPriceHighYuan }}
                                                                    </text>
                                                                    <text class="du-" v-else>
                                                                        成本价{{ goodsMap[item].costPriceLowYuan }}-{{ goodsMap[item].costPriceHighYuan }}
                                                                    </text>
                                                                </block>
                                                                <block v-else-if="isNewSettleChain && goodsMap[item].realCostPriceInterval[1]">
                                                                    <text class="du-" v-if="goodsMap[item].realCostPriceInterval[0] === goodsMap[item].realCostPriceInterval[1]">
                                                                        成本价{{ goodsMap[item].realCostPriceInterval[0] }}
                                                                    </text>
                                                                    <text class="du-" v-else>
                                                                        成本价{{ goodsMap[item].realCostPriceInterval[0] }}-{{ goodsMap[item].realCostPriceInterval[1] }}
                                                                    </text>
                                                                </block>
                                                            </v>
                                                            <v class="abf dvb" v-if="goodsMap[item].goodsGroupPurchase">
                                                                <text>拼团价￥</text>
                                                                <text v-if="goodsMap[item].minGroupBuyPriceInYuan === goodsMap[item].maxGroupBuyPriceInYuan">
                                                                    {{ goodsMap[item].minGroupBuyPriceInYuan }}
                                                                </text>
                                                                <text v-else>{{ goodsMap[item].minGroupBuyPriceInYuan }}-{{ goodsMap[item].maxGroupBuyPriceInYuan }}</text>
                                                            </v>
                                                        </v>
                                                    </v>
                                                    <v class="dvc" v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                                                        <v class="dvd">
                                                            <text class="bourn">佣金</text>
                                                            <text class="dve" v-if="goodsMap[item].displayMinSecondYuan === goodsMap[item].displayMaxSecondYuan">
                                                                ￥{{ goodsMap[item].displayMinSecondYuan }}
                                                            </text>
                                                            <text class="dve" v-else>￥{{ goodsMap[item].displayMinSecondYuan }}-{{ goodsMap[item].displayMaxSecondYuan }}</text>
                                                        </v>
                                                        <v class="dvo">
                                                            <v class="y4">
                                                                <v class="dvv">比例</v>
                                                                <input
                                                                    @blur="handlePercentChange"
                                                                    class="dvq"
                                                                    :data-unique="item"
                                                                    :disabled="goodsMap[item].disabled"
                                                                    placeholder="请输入"
                                                                    placeholderClass="dvu"
                                                                    type="digit"
                                                                    :value="goodsMap[item].showRate"
                                                                />
                                                                <v class="dvv">%</v>
                                                            </v>
                                                        </v>
                                                        <v class="dvf">
                                                            <v class="dvi">
                                                                <block v-if="goodsMap[item].minSecondYuan === goodsMap[item].maxSecondYuan && !goodsMap[item].goodsGroupPurchase">
                                                                    <v class="dvg">分享帮卖</v>
                                                                    <v class="dvo ac2">
                                                                        <v class="y4">
                                                                            <v class="dvv">佣金</v>
                                                                            <input
                                                                                @blur="handleFixedChange"
                                                                                class="dvq"
                                                                                :data-unique="item"
                                                                                :disabled="goodsMap[item].disabled"
                                                                                placeholder="请输入"
                                                                                placeholderClass="dvu"
                                                                                type="digit"
                                                                                :value="goodsMap[item].minSalary"
                                                                            />
                                                                            <v class="dvv">元</v>
                                                                        </v>
                                                                    </v>
                                                                </block>
                                                                <v class="ddj dvh" v-else>
                                                                    分享帮卖佣金
                                                                    <text class="dvn">
                                                                        {{
                                                                            goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                                ? goodsMap[item].minSalary
                                                                                : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                        }}
                                                                    </text>
                                                                    元
                                                                </v>
                                                            </v>
                                                        </v>
                                                    </v>
                                                    <block v-else>
                                                        <v class="dvj" v-if="activiTabIndex === 0">
                                                            <block v-if="canMultiHelpSell">
                                                                <v class="dvk">二级帮卖佣金</v>
                                                                <!-- parse <template is="ProfitSet" :data="item:item,goodsMap:goodsMap,disable:goodsMap[item].scCommissionLimitStatus||goodsMap[item].supplierRestrict&&goodsMap[item].supplierRestrict.isCommissionRestrict"></template> -->
                                                                <block name="ProfitSet">
                                                                    <v class="bjq">
                                                                        <v
                                                                            class="dvo"
                                                                            v-if="
                                                                                goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan &&
                                                                                !goodsMap[item].goodsGroupPurchase &&
                                                                                !(
                                                                                    goodsMap[item].scCommissionLimitStatus ||
                                                                                    (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                )
                                                                            "
                                                                        >
                                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                                <v class="dvv">佣金</v>
                                                                                <input
                                                                                    @blur="handleFixedChange"
                                                                                    class="dvq"
                                                                                    :data-is-multi="isMulti"
                                                                                    :data-unique="item"
                                                                                    :disabled="goodsMap[item].disabled"
                                                                                    placeholder="请输入"
                                                                                    placeholderClass="dvu"
                                                                                    type="digit"
                                                                                    :value="isMulti ? goodsMap[item].multiMinSalary : goodsMap[item].minSalary"
                                                                                />
                                                                                <v class="dvv">元</v>
                                                                            </v>
                                                                        </v>
                                                                        <v
                                                                            class="dvm"
                                                                            v-else-if="
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                            "
                                                                        >
                                                                            *暂不可设置
                                                                        </v>
                                                                        <v
                                                                            :class="
                                                                                'dvo ' +
                                                                                (goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                    ? 'b'
                                                                                    : '')
                                                                            "
                                                                        >
                                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                                <v class="dvv">比例</v>
                                                                                <input
                                                                                    @blur="handlePercentChange"
                                                                                    class="dvq"
                                                                                    :data-is-multi="isMulti"
                                                                                    :data-unique="item"
                                                                                    :disabled="
                                                                                        goodsMap[item].disabled ||
                                                                                        goodsMap[item].scCommissionLimitStatus ||
                                                                                        (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                    "
                                                                                    placeholder="请输入"
                                                                                    placeholderClass="dvu"
                                                                                    type="digit"
                                                                                    :value="isMulti ? goodsMap[item].multiShowRate : goodsMap[item].showRate"
                                                                                />
                                                                                <v class="dvv">%</v>
                                                                            </v>
                                                                        </v>
                                                                    </v>
                                                                    <v class="bjq">
                                                                        <v
                                                                            class="ddj"
                                                                            v-if="
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ||
                                                                                goodsMap[item].minPriceInYuan !== goodsMap[item].maxPriceInYuan ||
                                                                                goodsMap[item].goodsGroupPurchase
                                                                            "
                                                                        >
                                                                            佣金
                                                                            <text class="dvn">
                                                                                <block v-if="isMulti">
                                                                                    {{
                                                                                        goodsMap[item].multiMinSalary === goodsMap[item].multiMaxSalary
                                                                                            ? goodsMap[item].multiMinSalary
                                                                                            : goodsMap[item].multiMinSalary + '-' + goodsMap[item].multiMaxSalary
                                                                                    }}
                                                                                </block>
                                                                                <block v-else>
                                                                                    {{
                                                                                        goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                                            ? goodsMap[item].minSalary
                                                                                            : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                                    }}
                                                                                </block>
                                                                            </text>
                                                                            元
                                                                        </v>
                                                                    </v>
                                                                    <v class="bjq">
                                                                        <v class="ddj" v-if="goodsMap[item].goodsGroupPurchase">
                                                                            拼团佣金
                                                                            <text class="dvn">
                                                                                <block v-if="isMulti">
                                                                                    {{
                                                                                        goodsMap[item].multiMinGroupBuySalary === goodsMap[item].multiMaxGroupBuySalary
                                                                                            ? goodsMap[item].multiMinGroupBuySalary
                                                                                            : goodsMap[item].multiMinGroupBuySalary + '-' + goodsMap[item].multiMaxGroupBuySalary
                                                                                    }}
                                                                                </block>
                                                                                <block v-else>
                                                                                    {{
                                                                                        goodsMap[item].minGroupBuySalary === goodsMap[item].maxGroupBuySalary
                                                                                            ? goodsMap[item].minGroupBuySalary
                                                                                            : goodsMap[item].minGroupBuySalary + '-' + goodsMap[item].maxGroupBuySalary
                                                                                    }}
                                                                                </block>
                                                                            </text>
                                                                            元
                                                                        </v>
                                                                    </v>
                                                                </block>
                                                                <v class="dvk">
                                                                    <text>其中，含三级帮卖佣金(选填)</text>
                                                                    <v @tap.native="showProfitIntroDialog" class="dvl"></v>
                                                                </v>
                                                                <!-- parse <template is="ProfitSet" :data="{item:item,goodsMap:goodsMap,isMulti:true}"></template> -->
                                                                <block name="ProfitSet" v-if="false">
                                                                    <v class="bjq">
                                                                        <v
                                                                            class="dvo"
                                                                            v-if="
                                                                                goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan &&
                                                                                !goodsMap[item].goodsGroupPurchase &&
                                                                                !(
                                                                                    goodsMap[item].scCommissionLimitStatus ||
                                                                                    (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                )
                                                                            "
                                                                        >
                                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                                <v class="dvv">佣金</v>
                                                                                <input
                                                                                    @blur="handleFixedChange"
                                                                                    class="dvq"
                                                                                    :data-is-multi="true"
                                                                                    :data-unique="item"
                                                                                    :disabled="goodsMap[item].disabled"
                                                                                    placeholder="请输入"
                                                                                    placeholderClass="dvu"
                                                                                    type="digit"
                                                                                    :value="true ? goodsMap[item].multiMinSalary : goodsMap[item].minSalary"
                                                                                />
                                                                                <v class="dvv">元</v>
                                                                            </v>
                                                                        </v>
                                                                        <v
                                                                            class="dvm"
                                                                            v-else-if="
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                            "
                                                                        >
                                                                            *暂不可设置
                                                                        </v>
                                                                        <v
                                                                            :class="
                                                                                'dvo ' +
                                                                                (goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                    ? 'b'
                                                                                    : '')
                                                                            "
                                                                        >
                                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                                <v class="dvv">比例</v>
                                                                                <input
                                                                                    @blur="handlePercentChange"
                                                                                    class="dvq"
                                                                                    :data-is-multi="true"
                                                                                    :data-unique="item"
                                                                                    :disabled="
                                                                                        goodsMap[item].disabled ||
                                                                                        goodsMap[item].scCommissionLimitStatus ||
                                                                                        (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                    "
                                                                                    placeholder="请输入"
                                                                                    placeholderClass="dvu"
                                                                                    type="digit"
                                                                                    :value="true ? goodsMap[item].multiShowRate : goodsMap[item].showRate"
                                                                                />
                                                                                <v class="dvv">%</v>
                                                                            </v>
                                                                        </v>
                                                                    </v>
                                                                    <v class="bjq">
                                                                        <v
                                                                            class="ddj"
                                                                            v-if="
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ||
                                                                                goodsMap[item].minPriceInYuan !== goodsMap[item].maxPriceInYuan ||
                                                                                goodsMap[item].goodsGroupPurchase
                                                                            "
                                                                        >
                                                                            佣金
                                                                            <text class="dvn">
                                                                                <block v-if="true">
                                                                                    {{
                                                                                        goodsMap[item].multiMinSalary === goodsMap[item].multiMaxSalary
                                                                                            ? goodsMap[item].multiMinSalary
                                                                                            : goodsMap[item].multiMinSalary + '-' + goodsMap[item].multiMaxSalary
                                                                                    }}
                                                                                </block>
                                                                                <block v-else>
                                                                                    {{
                                                                                        goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                                            ? goodsMap[item].minSalary
                                                                                            : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                                    }}
                                                                                </block>
                                                                            </text>
                                                                            元
                                                                        </v>
                                                                    </v>
                                                                    <v class="bjq">
                                                                        <v class="ddj" v-if="goodsMap[item].goodsGroupPurchase">
                                                                            拼团佣金
                                                                            <text class="dvn">
                                                                                <block v-if="true">
                                                                                    {{
                                                                                        goodsMap[item].multiMinGroupBuySalary === goodsMap[item].multiMaxGroupBuySalary
                                                                                            ? goodsMap[item].multiMinGroupBuySalary
                                                                                            : goodsMap[item].multiMinGroupBuySalary + '-' + goodsMap[item].multiMaxGroupBuySalary
                                                                                    }}
                                                                                </block>
                                                                                <block v-else>
                                                                                    {{
                                                                                        goodsMap[item].minGroupBuySalary === goodsMap[item].maxGroupBuySalary
                                                                                            ? goodsMap[item].minGroupBuySalary
                                                                                            : goodsMap[item].minGroupBuySalary + '-' + goodsMap[item].maxGroupBuySalary
                                                                                    }}
                                                                                </block>
                                                                            </text>
                                                                            元
                                                                        </v>
                                                                    </v>
                                                                </block>
                                                            </block>
                                                            <!-- parse <template is="ProfitSet" :data="item:item,goodsMap:goodsMap,disable:goodsMap[item].scCommissionLimitStatus||goodsMap[item].supplierRestrict&&goodsMap[item].supplierRestrict.isCommissionRestrict" v-else></template> -->
                                                            <block name="ProfitSet" v-if="false" v-else>
                                                                <v class="bjq">
                                                                    <v
                                                                        class="dvo"
                                                                        v-if="
                                                                            goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan &&
                                                                            !goodsMap[item].goodsGroupPurchase &&
                                                                            !(
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                            )
                                                                        "
                                                                    >
                                                                        <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                            <v class="dvv">佣金</v>
                                                                            <input
                                                                                @blur="handleFixedChange"
                                                                                class="dvq"
                                                                                :data-is-multi="true"
                                                                                :data-unique="item"
                                                                                :disabled="goodsMap[item].disabled"
                                                                                placeholder="请输入"
                                                                                placeholderClass="dvu"
                                                                                type="digit"
                                                                                :value="true ? goodsMap[item].multiMinSalary : goodsMap[item].minSalary"
                                                                            />
                                                                            <v class="dvv">元</v>
                                                                        </v>
                                                                    </v>
                                                                    <v
                                                                        class="dvm"
                                                                        v-else-if="
                                                                            goodsMap[item].scCommissionLimitStatus ||
                                                                            (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                        "
                                                                    >
                                                                        *暂不可设置
                                                                    </v>
                                                                    <v
                                                                        :class="
                                                                            'dvo ' +
                                                                            (goodsMap[item].scCommissionLimitStatus ||
                                                                            (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                ? 'b'
                                                                                : '')
                                                                        "
                                                                    >
                                                                        <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                            <v class="dvv">比例</v>
                                                                            <input
                                                                                @blur="handlePercentChange"
                                                                                class="dvq"
                                                                                :data-is-multi="true"
                                                                                :data-unique="item"
                                                                                :disabled="
                                                                                    goodsMap[item].disabled ||
                                                                                    goodsMap[item].scCommissionLimitStatus ||
                                                                                    (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                "
                                                                                placeholder="请输入"
                                                                                placeholderClass="dvu"
                                                                                type="digit"
                                                                                :value="true ? goodsMap[item].multiShowRate : goodsMap[item].showRate"
                                                                            />
                                                                            <v class="dvv">%</v>
                                                                        </v>
                                                                    </v>
                                                                </v>
                                                                <v class="bjq">
                                                                    <v
                                                                        class="ddj"
                                                                        v-if="
                                                                            goodsMap[item].scCommissionLimitStatus ||
                                                                            (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ||
                                                                            goodsMap[item].minPriceInYuan !== goodsMap[item].maxPriceInYuan ||
                                                                            goodsMap[item].goodsGroupPurchase
                                                                        "
                                                                    >
                                                                        佣金
                                                                        <text class="dvn">
                                                                            <block v-if="true">
                                                                                {{
                                                                                    goodsMap[item].multiMinSalary === goodsMap[item].multiMaxSalary
                                                                                        ? goodsMap[item].multiMinSalary
                                                                                        : goodsMap[item].multiMinSalary + '-' + goodsMap[item].multiMaxSalary
                                                                                }}
                                                                            </block>
                                                                            <block v-else>
                                                                                {{
                                                                                    goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                                        ? goodsMap[item].minSalary
                                                                                        : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                                }}
                                                                            </block>
                                                                        </text>
                                                                        元
                                                                    </v>
                                                                </v>
                                                                <v class="bjq">
                                                                    <v class="ddj" v-if="goodsMap[item].goodsGroupPurchase">
                                                                        拼团佣金
                                                                        <text class="dvn">
                                                                            <block v-if="true">
                                                                                {{
                                                                                    goodsMap[item].multiMinGroupBuySalary === goodsMap[item].multiMaxGroupBuySalary
                                                                                        ? goodsMap[item].multiMinGroupBuySalary
                                                                                        : goodsMap[item].multiMinGroupBuySalary + '-' + goodsMap[item].multiMaxGroupBuySalary
                                                                                }}
                                                                            </block>
                                                                            <block v-else>
                                                                                {{
                                                                                    goodsMap[item].minGroupBuySalary === goodsMap[item].maxGroupBuySalary
                                                                                        ? goodsMap[item].minGroupBuySalary
                                                                                        : goodsMap[item].minGroupBuySalary + '-' + goodsMap[item].maxGroupBuySalary
                                                                                }}
                                                                            </block>
                                                                        </text>
                                                                        元
                                                                    </v>
                                                                </v>
                                                            </block>
                                                        </v>
                                                        <v class="z_" v-else>
                                                            <v @tap.native="handleClickCostPrice($event, { unique: item })" class="dvo dvp" :data-unique="item">
                                                                <block
                                                                    v-if="
                                                                        goodsMap[item].needGoToMulSku &&
                                                                        goodsMap[item].costPriceYuanInterval[1] &&
                                                                        goodsMap[item].costPriceYuanInterval[1] !== '0'
                                                                    "
                                                                >
                                                                    供货价
                                                                    <v class="dvq dvr" v-if="goodsMap[item].costPriceYuanInterval[0] === goodsMap[item].costPriceYuanInterval[1]">
                                                                        {{ goodsMap[item].costPriceYuanInterval[0] }}
                                                                    </v>
                                                                    <v class="dvq dvr dvs" v-else>
                                                                        {{ goodsMap[item].costPriceYuanInterval[0] }}-{{ goodsMap[item].costPriceYuanInterval[1] }}
                                                                    </v>
                                                                    <v class="dvv">元</v>
                                                                </block>
                                                                <block v-else-if="!goodsMap[item].needGoToMulSku">
                                                                    供货价
                                                                    <input
                                                                        @blur="handleCostPriceChange"
                                                                        class="dvq dvr"
                                                                        :data-unique="item"
                                                                        placeholder="请输入"
                                                                        placeholderClass="dvu"
                                                                        type="digit"
                                                                        :value="goodsMap[item].skuList[0].commissionCostPriceYuan"
                                                                    />
                                                                    <v class="dvv">元</v>
                                                                </block>
                                                                <v class="cy0" v-else>去设置</v>
                                                            </v>
                                                            <v
                                                                @tap.native="handleClickCostPrice($event, { unique: item })"
                                                                class="dvw"
                                                                :data-unique="item"
                                                                v-if="enableCustomPriceLimit"
                                                            >
                                                                <block
                                                                    v-if="
                                                                        goodsMap[item].needGoToMulSku &&
                                                                        goodsMap[item].limitMinPriceYuanInterval[1] &&
                                                                        goodsMap[item].limitMinPriceYuanInterval[1] !== '0'
                                                                    "
                                                                >
                                                                    <text class="dvx">最低团购价</text>
                                                                    <v class="dvo">
                                                                        控价
                                                                        <v
                                                                            class="dvq dvy"
                                                                            v-if="goodsMap[item].limitMinPriceYuanInterval[0] === goodsMap[item].limitMinPriceYuanInterval[1]"
                                                                        >
                                                                            {{ goodsMap[item].limitMinPriceYuanInterval[0] }}
                                                                        </v>
                                                                        <v class="dvq dvt" v-else>
                                                                            {{ goodsMap[item].limitMinPriceYuanInterval[0] }}-{{ goodsMap[item].limitMinPriceYuanInterval[1] }}
                                                                        </v>
                                                                        <v class="dvv">元</v>
                                                                    </v>
                                                                </block>
                                                                <block v-else-if="!goodsMap[item].needGoToMulSku">
                                                                    <text class="dvx">最低团购价</text>
                                                                    <v class="dvo">
                                                                        控价
                                                                        <input
                                                                            @blur="handleCommissionLimitMinPriceChange"
                                                                            class="dvq dvy"
                                                                            :data-unique="item"
                                                                            placeholder="请输入"
                                                                            placeholderClass="dvu"
                                                                            type="digit"
                                                                            :value="goodsMap[item].skuList[0].commissionLimitMinPriceYuan"
                                                                        />
                                                                        <v class="dvv">元</v>
                                                                    </v>
                                                                </block>
                                                                <v
                                                                    class="dvz"
                                                                    v-else-if="goodsMap[item].costPriceYuanInterval[1] && goodsMap[item].costPriceYuanInterval[1] !== '0'"
                                                                >
                                                                    去设置最低团购价
                                                                </v>
                                                            </v>
                                                        </v>
                                                    </block>
                                                </v>
                                            </v>
                                        </block>
                                    </s>
                                    <v class="du5" v-if="searchResultEmpty">
                                        <bw hintText="暂无搜索结果" type="search"></bw>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <!-- parse <template is="settlement" :data="step:canSetMultiHelpSell?'4':'3',isDelayCommission:isDelayCommission,distributionType:distributionType,DISTRIBUTION:DISTRIBUTION"></template> -->
                        <block name="settlement">
                            <v class="dv8 aiy">
                                <v class="baf">第{{ canSetMultiHelpSell ? '4' : '3' }}步：选择佣金发放方式</v>
                                <v @tap.native="handleDeliveredTap($event, { index: 0 })" class="dv9" :data-index="0">
                                    <m :select="!isDelayCommission"></m>
                                    <v class="dv_">
                                        <v class="dv-">实时结款</v>
                                        <v class="dwa">帮卖团长每卖出1单，就能立即获得1笔帮卖佣金</v>
                                    </v>
                                </v>
                                <v @tap.native="handleDeliveredTap($event, { index: 1 })" class="dv9" :data-index="1">
                                    <m :select="isDelayCommission"></m>
                                    <v class="dv_">
                                        <v class="dv-">手动发放</v>
                                        <v class="dwa">由你手动发放佣金给帮卖团长，售后更可靠（供货团结束5个自然日后未发放佣金将自动发放）</v>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <!-- parse <template is="setting" :data="{isDelayCommission:isDelayCommission,HELP_SELL_PROMISE:HELP_SELL_PROMISE,multiHelpSellType:multiHelpSellType,canMultiHelpSell:canMultiHelpSell,MULTI_SELL:MULTI_SELL,activityType:activityType,DISTRIBUTION:DISTRIBUTION,ACTIVITY_TYPE:ACTIVITY_TYPE,type:type,PART_HELP_SELL_TYPE:PART_HELP_SELL_TYPE,distributionType:distributionType,canModify:canModify,allowPartGoodsHelpSell:allowPartGoodsHelpSell,isShowHelpSellRank:isShowHelpSellRank,supplyTips:supplyTips,activiTabIndex:activiTabIndex,deliveryTimeList:deliveryTimeList,afterSaleTimeList:afterSaleTimeList,helpSellPromiseEditInfo:helpSellPromiseEditInfo}"></template> -->
                        <block name="setting">
                            <v class="aiy">
                                <block v-if="activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                                    <v class="dv4">选填项</v>
                                    <v class="dv5" v-if="!canMultiHelpSell || multiHelpSellType !== MULTI_SELL.copySell">
                                        <text>选择团长帮卖</text>
                                        <v @tap.native="handleTapPartHelpSell" class="dv6">
                                            {{ type === PART_HELP_SELL_TYPE.ALL ? '所有团长' : '部分团长' }}
                                            <a src="/static/packageCreate/pages/commissionDistribution/wx/5a12.png" vClass="dv7"></a>
                                        </v>
                                    </v>
                                    <block v-if="distributionType === DISTRIBUTION.COPY_STATIC">
                                        <v @tap.native="checkCanModify" class="dv5 age" v-if="!canMultiHelpSell || multiHelpSellType === MULTI_SELL.shareSell">
                                            <text>允许团长任选商品开团</text>
                                            <switch
                                                @change="changeSwitch"
                                                :checked="allowPartGoodsHelpSell"
                                                color="#07C160"
                                                data-path="allowPartGoodsHelpSell"
                                                :disabled="!canModify"
                                                style="scale: 0.88"
                                            ></switch>
                                        </v>
                                        <v class="dv5 age">
                                            <text>允许展示帮卖团长排行</text>
                                            <switch
                                                @change="changeSwitch"
                                                :checked="isShowHelpSellRank"
                                                color="#07C160"
                                                data-path="isShowHelpSellRank"
                                                style="scale: 0.88"
                                            ></switch>
                                        </v>
                                    </block>
                                </block>
                                <v class="dut" v-else>
                                    <text>结款方式</text>
                                    <text class="cyy">供货团长设置{{ isDelayCommission ? '手动发放' : '实时结款' }}</text>
                                </v>
                                <v class="dwb" v-if="!promise.isEmpty(helpSellPromiseEditInfo)">
                                    <v class="dd-" style="display: flex; align-items: center">
                                        <v class="dwk">
                                            <v class="dwc">帮卖承诺</v>
                                            <v class="dwd">设置帮卖承诺可提高帮卖团长开团意愿，若未履行承诺，可能会影响帮卖团长开团积极性</v>
                                        </v>
                                        <v class="dwl">
                                            <switch checked disabled @tap="removeHelpSellEditInfo" color="#07C160" style="scale: 0.88; margin-right: -16rpx"></switch>
                                        </v>
                                    </v>
                                    <v class="dwe dwm">
                                        <v class="dwk">
                                            <v class="dwf">
                                                <v class="dwg"></v>
                                                <v class="b26">发货时间</v>
                                            </v>
                                            <v class="dwh">用户下单后在对应时间内上传物流单号</v>
                                            <v class="dwi">
                                                <v
                                                    @tap.native.stop.prevent="handlePromiseSelect($event, { path: 'deliveryTimeType', type: item.type })"
                                                    :class="'dwj ' + (helpSellPromiseEditInfo.deliveryTimeType === item.type ? 'lz' : '')"
                                                    data-path="deliveryTimeType"
                                                    :data-type="item.type"
                                                    v-for="(item, index) in deliveryTimeList"
                                                    :key="index"
                                                >
                                                    {{ item.label }}
                                                </v>
                                            </v>
                                        </v>
                                        <v @tap.native="checkPromiseTemplate" class="dwl">
                                            <switch
                                                disabled
                                                @change="handlePromiseSelect"
                                                :checked="helpSellPromiseEditInfo.deliverySelected"
                                                color="#07C160"
                                                data-path="deliveryTimeType"
                                                style="scale: 0.88; margin-right: -16rpx"
                                            ></switch>
                                        </v>
                                    </v>
                                    <v class="dwe dwn">
                                        <v class="dwk">
                                            <v class="dwf">
                                                <v class="dwg"></v>
                                                <v class="b26">售后处理时间</v>
                                            </v>
                                            <v class="dwh">
                                                帮卖团长同意退款后对应时间内操作
                                                <v></v>
                                                (同意、拒绝均为操作)
                                            </v>
                                            <v class="dwi">
                                                <v
                                                    @tap.native.stop.prevent="handlePromiseSelect($event, { path: 'afterSaleManagerTimeType', type: item.type })"
                                                    :class="'dwj ' + (helpSellPromiseEditInfo.afterSaleManagerTimeType === item.type ? 'lz' : '')"
                                                    data-path="afterSaleManagerTimeType"
                                                    :data-type="item.type"
                                                    v-for="(item, index) in afterSaleTimeList"
                                                    :key="index"
                                                >
                                                    {{ item.label }}
                                                </v>
                                            </v>
                                        </v>
                                        <v @tap.native="checkPromiseTemplate" class="dwl">
                                            <switch
                                                disabled
                                                @change="handlePromiseSelect"
                                                :checked="helpSellPromiseEditInfo.afterSaleSelected"
                                                color="#07C160"
                                                data-path="afterSaleManagerTimeType"
                                                style="scale: 0.88; margin-right: -16rpx"
                                            ></switch>
                                        </v>
                                    </v>
                                </v>
                                <v class="dwo">
                                    <v class="dwp dwq">帮卖说明</v>
                                    <v class="dws">
                                        <v class="blb">设置以下帮卖承诺可提高帮卖团长开团量</v>
                                        <v class="cdl">
                                            <v
                                                @tap.native.stop.prevent="handleAddIntroduce($event, { index })"
                                                class="lj"
                                                :data-index="index"
                                                v-for="(item, index) in HELP_SELL_PROMISE"
                                                :key="index"
                                            >
                                                {{ item }}
                                            </v>
                                        </v>
                                    </v>
                                    <v class="dwr">
                                        <textarea
                                            @blur="handlerTextareaChange"
                                            @confirm="handlerTextareaChange"
                                            @input="handlerTextareaInput"
                                            class="dei"
                                            cursorSpacing="40"
                                            maxlength="100"
                                            placeholder="请输入想告诉帮卖团长的信息（如：水果破损包赔）"
                                            placeholderStyle="color: #9C9C9C"
                                            :value="supplyTips"
                                        ></textarea>
                                    </v>
                                </v>
                            </v>
                        </block>
                    </v>
                </block>
                <block v-else-if="distributionType === DISTRIBUTION.COPY_STATIC">
                    <v class="aiy">
                        <v class="baf">佣金方式：固定佣金</v>
                        <v class="bki">
                            <v>1、交易服务费由供货团长进行支付；</v>
                            <v>2、用户完成支付后，供货团长和帮卖团长将受到货款和对应的佣金；</v>
                            <v>3、如果用户申请退款成功，将连同供货团长跟帮卖团长的货款和佣金一起退还给用户</v>
                        </v>
                    </v>
                    <v :class="activiTabIndex === 0 ? 'duu' : 'duv'">
                        <!-- parse <template is="commissionRate" :data="{title:'佣金金额',distributionType:distributionType,DISTRIBUTION:DISTRIBUTION,activiTabIndex:activiTabIndex,activityType:activityType,ACTIVITY_TYPE:ACTIVITY_TYPE,hasMore:hasMore,loading:loading,goodsList:goodsList,noLimitCommissionGoods:noLimitCommissionGoods,isNewSettleChain:isNewSettleChain,goodsMap:goodsMap,searchKeyword:searchKeyword,searchResultEmpty:searchResultEmpty}"></template> -->
                        <block name="commissionRate" v-if="false">
                            <v class="a61 aiy">
                                <v :class="'du1 ' + (distributionType === DISTRIBUTION.COPY_STATIC ? ' du2 baf' : '')">
                                    <v class="b8-">{{ '个人主页' }}</v>
                                    <v @tap.native="showBatchSetDialog" class="agb" v-if="activiTabIndex === 0 && (noLimitCommissionGoods || canMultiHelpSell)">
                                        <text>批量设置</text>
                                    </v>
                                </v>
                                <v class="goods-search-wrap">
                                    <eg
                                        isPlaceHolderAlignLeft
                                        @onSearch="handleSearchGoods"
                                        exClsSearchClass="du4"
                                        :onBlurSearch="false"
                                        placeholder="搜索商品名称"
                                        placeholderStyle="color: #9c9c9c"
                                        :searchValue="searchKeyword"
                                    ></eg>
                                </v>
                                <v class="duw" v-if="distributionType === DISTRIBUTION.COPY_STATIC && activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER && activiTabIndex === 1">
                                    <v class="left">
                                        <text>设置控价</text>
                                        <v @tap.native="showCustomPriceLimitModal" class="dux"></v>
                                    </v>
                                    <v class="right">
                                        <text>{{ enableCustomPriceLimit ? '已开启' : '已关闭' }}</text>
                                        <switch @change="toggleCustomPriceLimitEnable" :checked="enableCustomPriceLimit" color="#07C160" style="scale: 0.88"></switch>
                                    </v>
                                </v>
                                <v class="du3" v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">比例针对你的佣金设置（并非商品价格）</v>
                                <v class="abd">
                                    <s @loadMore="loadMoreGoodsList" :hasMore="hasMore" :loading="loading" noMoreText="" observerBgColor="#f0f0f0" :rootMargin="1800">
                                        <block v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER && distributionType === DISTRIBUTION.COPY_STATIC">
                                            <v class="dv0" :id="'goods-' + item" v-for="(item, index) in goodsList" :key="index">
                                                <v class="r5">
                                                    <v class="aco">
                                                        <a :src="goodsMap[item].goodsImg" vClass="du6"></a>
                                                    </v>
                                                    <v class="adg">
                                                        <v>
                                                            <v class="d0">{{ goodsMap[item].goodsName }}</v>
                                                            <v class="ai0" v-if="goodsMap[item].goodsDesc">{{ goodsMap[item].goodsDesc }}</v>
                                                        </v>
                                                        <v class="du_">
                                                            <text v-if="goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan">
                                                                ￥{{ goodsMap[item].minPriceInYuan }}
                                                            </text>
                                                            <text v-else>￥{{ goodsMap[item].minPriceInYuan }}-{{ goodsMap[item].maxPriceInYuan }}</text>
                                                        </v>
                                                    </v>
                                                </v>

                                                <v class="dpe">
                                                    <text>你的佣金</text>
                                                    <text class="ll" v-if="goodsMap[item].displayMinSecondYuan === goodsMap[item].displayMaxSecondYuan">
                                                        ￥{{ goodsMap[item].displayMinSecondYuan }}
                                                    </text>
                                                    <text class="ll" v-else>￥{{ goodsMap[item].displayMinSecondYuan }}-{{ goodsMap[item].displayMaxSecondYuan }}</text>
                                                </v>

                                                <v class="agc">
                                                    <v class="dpe ctp">
                                                        <text>给下级帮卖佣金</text>
                                                        <v class="a6c" v-if="goodsMap[item].minSalary === goodsMap[item].maxSalary">
                                                            <v class="bvy">
                                                                <v class="dvv">佣金</v>
                                                                <input
                                                                    @blur="handleFixedChange"
                                                                    class="dv1"
                                                                    :data-unique="item"
                                                                    :disabled="goodsMap[item].disabled"
                                                                    placeholder="请输入"
                                                                    placeholderClass="c"
                                                                    type="digit"
                                                                    :value="goodsMap[item].minSalary"
                                                                />
                                                            </v>
                                                            <v @tap.native="handleInput($event, { unique: item })" class="bvy" :data-unique="item">
                                                                <v class="dvv">比例</v>
                                                                <input
                                                                    @blur="handlePercentChange"
                                                                    class="dv1"
                                                                    :data-unique="item"
                                                                    :disabled="goodsMap[item].disabled"
                                                                    placeholder="请输入"
                                                                    placeholderClass="c"
                                                                    type="digit"
                                                                    :value="goodsMap[item].showRate"
                                                                />
                                                                <v class="dvv">%</v>
                                                            </v>
                                                        </v>
                                                        <v class="bvy" v-else>
                                                            <v class="dvv">比例</v>
                                                            <input
                                                                @blur="handlePercentChange"
                                                                class="dv1"
                                                                :data-unique="item"
                                                                :disabled="goodsMap[item].disabled"
                                                                placeholder="请输入"
                                                                placeholderClass="c"
                                                                type="digit"
                                                                :value="goodsMap[item].showRate"
                                                            />
                                                            <v class="dvv">%</v>
                                                        </v>
                                                    </v>
                                                    <v class="dv3" v-if="goodsMap[item].minSalary !== goodsMap[item].maxSalary">
                                                        佣金
                                                        <text class="ll bqf">
                                                            ¥{{
                                                                goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                    ? goodsMap[item].minSalary
                                                                    : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                            }}
                                                        </text>
                                                    </v>
                                                    <v class="dv2">
                                                        除去下级帮卖佣金后可赚：
                                                        <text class="bqf" v-if="goodsMap[item].showRate">{{ goodsMap[item].showSelfSalary }}</text>
                                                        <text v-else>自动计算</text>
                                                    </v>
                                                </v>
                                            </v>
                                        </block>
                                        <block v-else>
                                            <v class="abe" :id="'goods-' + item" v-for="(item, index) in goodsList" :key="index">
                                                <v class="aco">
                                                    <a :src="goodsMap[item].goodsImg" vClass="du6"></a>
                                                </v>

                                                <v class="adg">
                                                    <v>
                                                        <v class="du7">
                                                            <v class="du8" v-if="goodsMap[item].goodsGroupPurchase"></v>
                                                            <v :class="'d0 ' + (goodsMap[item].goodsGroupPurchase ? 'du9' : '')">{{ goodsMap[item].goodsName }}</v>
                                                        </v>
                                                        <v class="ai0" v-if="goodsMap[item].goodsDesc">{{ goodsMap[item].goodsDesc }}</v>
                                                        <v class="du_">
                                                            <v class="abf dva">
                                                                <text class="azy">￥</text>
                                                                <text class="ka" v-if="goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan">
                                                                    {{ goodsMap[item].minPriceInYuan }}
                                                                </text>
                                                                <text class="ka" v-else>{{ goodsMap[item].minPriceInYuan }}-{{ goodsMap[item].maxPriceInYuan }}</text>
                                                                <block v-if="isSupplyChain && goodsMap[item].costPriceHighYuan">
                                                                    <text class="du-" v-if="goodsMap[item].costPriceLowYuan === goodsMap[item].costPriceHighYuan">
                                                                        成本价{{ goodsMap[item].costPriceHighYuan }}
                                                                    </text>
                                                                    <text class="du-" v-else>
                                                                        成本价{{ goodsMap[item].costPriceLowYuan }}-{{ goodsMap[item].costPriceHighYuan }}
                                                                    </text>
                                                                </block>
                                                                <block v-else-if="isNewSettleChain && goodsMap[item].realCostPriceInterval[1]">
                                                                    <text class="du-" v-if="goodsMap[item].realCostPriceInterval[0] === goodsMap[item].realCostPriceInterval[1]">
                                                                        成本价{{ goodsMap[item].realCostPriceInterval[0] }}
                                                                    </text>
                                                                    <text class="du-" v-else>
                                                                        成本价{{ goodsMap[item].realCostPriceInterval[0] }}-{{ goodsMap[item].realCostPriceInterval[1] }}
                                                                    </text>
                                                                </block>
                                                            </v>
                                                            <v class="abf dvb" v-if="goodsMap[item].goodsGroupPurchase">
                                                                <text>拼团价￥</text>
                                                                <text v-if="goodsMap[item].minGroupBuyPriceInYuan === goodsMap[item].maxGroupBuyPriceInYuan">
                                                                    {{ goodsMap[item].minGroupBuyPriceInYuan }}
                                                                </text>
                                                                <text v-else>{{ goodsMap[item].minGroupBuyPriceInYuan }}-{{ goodsMap[item].maxGroupBuyPriceInYuan }}</text>
                                                            </v>
                                                        </v>
                                                    </v>
                                                    <v class="dvc" v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                                                        <v class="dvd">
                                                            <text class="bourn">佣金</text>
                                                            <text class="dve" v-if="goodsMap[item].displayMinSecondYuan === goodsMap[item].displayMaxSecondYuan">
                                                                ￥{{ goodsMap[item].displayMinSecondYuan }}
                                                            </text>
                                                            <text class="dve" v-else>￥{{ goodsMap[item].displayMinSecondYuan }}-{{ goodsMap[item].displayMaxSecondYuan }}</text>
                                                        </v>
                                                        <v class="dvo">
                                                            <v class="y4">
                                                                <v class="dvv">比例</v>
                                                                <input
                                                                    @blur="handlePercentChange"
                                                                    class="dvq"
                                                                    :data-unique="item"
                                                                    :disabled="goodsMap[item].disabled"
                                                                    placeholder="请输入"
                                                                    placeholderClass="dvu"
                                                                    type="digit"
                                                                    :value="goodsMap[item].showRate"
                                                                />
                                                                <v class="dvv">%</v>
                                                            </v>
                                                        </v>
                                                        <v class="dvf">
                                                            <v class="dvi">
                                                                <block v-if="goodsMap[item].minSecondYuan === goodsMap[item].maxSecondYuan && !goodsMap[item].goodsGroupPurchase">
                                                                    <v class="dvg">分享帮卖</v>
                                                                    <v class="dvo ac2">
                                                                        <v class="y4">
                                                                            <v class="dvv">佣金</v>
                                                                            <input
                                                                                @blur="handleFixedChange"
                                                                                class="dvq"
                                                                                :data-unique="item"
                                                                                :disabled="goodsMap[item].disabled"
                                                                                placeholder="请输入"
                                                                                placeholderClass="dvu"
                                                                                type="digit"
                                                                                :value="goodsMap[item].minSalary"
                                                                            />
                                                                            <v class="dvv">元</v>
                                                                        </v>
                                                                    </v>
                                                                </block>
                                                                <v class="ddj dvh" v-else>
                                                                    分享帮卖佣金
                                                                    <text class="dvn">
                                                                        {{
                                                                            goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                                ? goodsMap[item].minSalary
                                                                                : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                        }}
                                                                    </text>
                                                                    元
                                                                </v>
                                                            </v>
                                                        </v>
                                                    </v>
                                                    <block v-else>
                                                        <v class="dvj" v-if="activiTabIndex === 0">
                                                            <block v-if="canMultiHelpSell">
                                                                <v class="dvk">二级帮卖佣金</v>
                                                                <!-- parse <template is="ProfitSet" :data="item:item,goodsMap:goodsMap,disable:goodsMap[item].scCommissionLimitStatus||goodsMap[item].supplierRestrict&&goodsMap[item].supplierRestrict.isCommissionRestrict"></template> -->
                                                                <block name="ProfitSet">
                                                                    <v class="bjq">
                                                                        <v
                                                                            class="dvo"
                                                                            v-if="
                                                                                goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan &&
                                                                                !goodsMap[item].goodsGroupPurchase &&
                                                                                !(
                                                                                    goodsMap[item].scCommissionLimitStatus ||
                                                                                    (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                )
                                                                            "
                                                                        >
                                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                                <v class="dvv">佣金</v>
                                                                                <input
                                                                                    @blur="handleFixedChange"
                                                                                    class="dvq"
                                                                                    :data-is-multi="isMulti"
                                                                                    :data-unique="item"
                                                                                    :disabled="goodsMap[item].disabled"
                                                                                    placeholder="请输入"
                                                                                    placeholderClass="dvu"
                                                                                    type="digit"
                                                                                    :value="isMulti ? goodsMap[item].multiMinSalary : goodsMap[item].minSalary"
                                                                                />
                                                                                <v class="dvv">元</v>
                                                                            </v>
                                                                        </v>
                                                                        <v
                                                                            class="dvm"
                                                                            v-else-if="
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                            "
                                                                        >
                                                                            *暂不可设置
                                                                        </v>
                                                                        <v
                                                                            :class="
                                                                                'dvo ' +
                                                                                (goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                    ? 'b'
                                                                                    : '')
                                                                            "
                                                                        >
                                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                                <v class="dvv">比例</v>
                                                                                <input
                                                                                    @blur="handlePercentChange"
                                                                                    class="dvq"
                                                                                    :data-is-multi="isMulti"
                                                                                    :data-unique="item"
                                                                                    :disabled="
                                                                                        goodsMap[item].disabled ||
                                                                                        goodsMap[item].scCommissionLimitStatus ||
                                                                                        (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                    "
                                                                                    placeholder="请输入"
                                                                                    placeholderClass="dvu"
                                                                                    type="digit"
                                                                                    :value="isMulti ? goodsMap[item].multiShowRate : goodsMap[item].showRate"
                                                                                />
                                                                                <v class="dvv">%</v>
                                                                            </v>
                                                                        </v>
                                                                    </v>
                                                                    <v class="bjq">
                                                                        <v
                                                                            class="ddj"
                                                                            v-if="
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ||
                                                                                goodsMap[item].minPriceInYuan !== goodsMap[item].maxPriceInYuan ||
                                                                                goodsMap[item].goodsGroupPurchase
                                                                            "
                                                                        >
                                                                            佣金
                                                                            <text class="dvn">
                                                                                <block v-if="isMulti">
                                                                                    {{
                                                                                        goodsMap[item].multiMinSalary === goodsMap[item].multiMaxSalary
                                                                                            ? goodsMap[item].multiMinSalary
                                                                                            : goodsMap[item].multiMinSalary + '-' + goodsMap[item].multiMaxSalary
                                                                                    }}
                                                                                </block>
                                                                                <block v-else>
                                                                                    {{
                                                                                        goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                                            ? goodsMap[item].minSalary
                                                                                            : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                                    }}
                                                                                </block>
                                                                            </text>
                                                                            元
                                                                        </v>
                                                                    </v>
                                                                    <v class="bjq">
                                                                        <v class="ddj" v-if="goodsMap[item].goodsGroupPurchase">
                                                                            拼团佣金
                                                                            <text class="dvn">
                                                                                <block v-if="isMulti">
                                                                                    {{
                                                                                        goodsMap[item].multiMinGroupBuySalary === goodsMap[item].multiMaxGroupBuySalary
                                                                                            ? goodsMap[item].multiMinGroupBuySalary
                                                                                            : goodsMap[item].multiMinGroupBuySalary + '-' + goodsMap[item].multiMaxGroupBuySalary
                                                                                    }}
                                                                                </block>
                                                                                <block v-else>
                                                                                    {{
                                                                                        goodsMap[item].minGroupBuySalary === goodsMap[item].maxGroupBuySalary
                                                                                            ? goodsMap[item].minGroupBuySalary
                                                                                            : goodsMap[item].minGroupBuySalary + '-' + goodsMap[item].maxGroupBuySalary
                                                                                    }}
                                                                                </block>
                                                                            </text>
                                                                            元
                                                                        </v>
                                                                    </v>
                                                                </block>
                                                                <v class="dvk">
                                                                    <text>其中，含三级帮卖佣金(选填)</text>
                                                                    <v @tap.native="showProfitIntroDialog" class="dvl"></v>
                                                                </v>
                                                                <!-- parse <template is="ProfitSet" :data="{item:item,goodsMap:goodsMap,isMulti:true}"></template> -->
                                                                <block name="ProfitSet" v-if="false">
                                                                    <v class="bjq">
                                                                        <v
                                                                            class="dvo"
                                                                            v-if="
                                                                                goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan &&
                                                                                !goodsMap[item].goodsGroupPurchase &&
                                                                                !(
                                                                                    goodsMap[item].scCommissionLimitStatus ||
                                                                                    (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                )
                                                                            "
                                                                        >
                                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                                <v class="dvv">佣金</v>
                                                                                <input
                                                                                    @blur="handleFixedChange"
                                                                                    class="dvq"
                                                                                    :data-is-multi="true"
                                                                                    :data-unique="item"
                                                                                    :disabled="goodsMap[item].disabled"
                                                                                    placeholder="请输入"
                                                                                    placeholderClass="dvu"
                                                                                    type="digit"
                                                                                    :value="true ? goodsMap[item].multiMinSalary : goodsMap[item].minSalary"
                                                                                />
                                                                                <v class="dvv">元</v>
                                                                            </v>
                                                                        </v>
                                                                        <v
                                                                            class="dvm"
                                                                            v-else-if="
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                            "
                                                                        >
                                                                            *暂不可设置
                                                                        </v>
                                                                        <v
                                                                            :class="
                                                                                'dvo ' +
                                                                                (goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                    ? 'b'
                                                                                    : '')
                                                                            "
                                                                        >
                                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                                <v class="dvv">比例</v>
                                                                                <input
                                                                                    @blur="handlePercentChange"
                                                                                    class="dvq"
                                                                                    :data-is-multi="true"
                                                                                    :data-unique="item"
                                                                                    :disabled="
                                                                                        goodsMap[item].disabled ||
                                                                                        goodsMap[item].scCommissionLimitStatus ||
                                                                                        (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                    "
                                                                                    placeholder="请输入"
                                                                                    placeholderClass="dvu"
                                                                                    type="digit"
                                                                                    :value="true ? goodsMap[item].multiShowRate : goodsMap[item].showRate"
                                                                                />
                                                                                <v class="dvv">%</v>
                                                                            </v>
                                                                        </v>
                                                                    </v>
                                                                    <v class="bjq">
                                                                        <v
                                                                            class="ddj"
                                                                            v-if="
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ||
                                                                                goodsMap[item].minPriceInYuan !== goodsMap[item].maxPriceInYuan ||
                                                                                goodsMap[item].goodsGroupPurchase
                                                                            "
                                                                        >
                                                                            佣金
                                                                            <text class="dvn">
                                                                                <block v-if="true">
                                                                                    {{
                                                                                        goodsMap[item].multiMinSalary === goodsMap[item].multiMaxSalary
                                                                                            ? goodsMap[item].multiMinSalary
                                                                                            : goodsMap[item].multiMinSalary + '-' + goodsMap[item].multiMaxSalary
                                                                                    }}
                                                                                </block>
                                                                                <block v-else>
                                                                                    {{
                                                                                        goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                                            ? goodsMap[item].minSalary
                                                                                            : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                                    }}
                                                                                </block>
                                                                            </text>
                                                                            元
                                                                        </v>
                                                                    </v>
                                                                    <v class="bjq">
                                                                        <v class="ddj" v-if="goodsMap[item].goodsGroupPurchase">
                                                                            拼团佣金
                                                                            <text class="dvn">
                                                                                <block v-if="true">
                                                                                    {{
                                                                                        goodsMap[item].multiMinGroupBuySalary === goodsMap[item].multiMaxGroupBuySalary
                                                                                            ? goodsMap[item].multiMinGroupBuySalary
                                                                                            : goodsMap[item].multiMinGroupBuySalary + '-' + goodsMap[item].multiMaxGroupBuySalary
                                                                                    }}
                                                                                </block>
                                                                                <block v-else>
                                                                                    {{
                                                                                        goodsMap[item].minGroupBuySalary === goodsMap[item].maxGroupBuySalary
                                                                                            ? goodsMap[item].minGroupBuySalary
                                                                                            : goodsMap[item].minGroupBuySalary + '-' + goodsMap[item].maxGroupBuySalary
                                                                                    }}
                                                                                </block>
                                                                            </text>
                                                                            元
                                                                        </v>
                                                                    </v>
                                                                </block>
                                                            </block>
                                                            <!-- parse <template is="ProfitSet" :data="item:item,goodsMap:goodsMap,disable:goodsMap[item].scCommissionLimitStatus||goodsMap[item].supplierRestrict&&goodsMap[item].supplierRestrict.isCommissionRestrict" v-else></template> -->
                                                            <block name="ProfitSet" v-if="false" v-else>
                                                                <v class="bjq">
                                                                    <v
                                                                        class="dvo"
                                                                        v-if="
                                                                            goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan &&
                                                                            !goodsMap[item].goodsGroupPurchase &&
                                                                            !(
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                            )
                                                                        "
                                                                    >
                                                                        <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                            <v class="dvv">佣金</v>
                                                                            <input
                                                                                @blur="handleFixedChange"
                                                                                class="dvq"
                                                                                :data-is-multi="true"
                                                                                :data-unique="item"
                                                                                :disabled="goodsMap[item].disabled"
                                                                                placeholder="请输入"
                                                                                placeholderClass="dvu"
                                                                                type="digit"
                                                                                :value="true ? goodsMap[item].multiMinSalary : goodsMap[item].minSalary"
                                                                            />
                                                                            <v class="dvv">元</v>
                                                                        </v>
                                                                    </v>
                                                                    <v
                                                                        class="dvm"
                                                                        v-else-if="
                                                                            goodsMap[item].scCommissionLimitStatus ||
                                                                            (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                        "
                                                                    >
                                                                        *暂不可设置
                                                                    </v>
                                                                    <v
                                                                        :class="
                                                                            'dvo ' +
                                                                            (goodsMap[item].scCommissionLimitStatus ||
                                                                            (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                ? 'b'
                                                                                : '')
                                                                        "
                                                                    >
                                                                        <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                            <v class="dvv">比例</v>
                                                                            <input
                                                                                @blur="handlePercentChange"
                                                                                class="dvq"
                                                                                :data-is-multi="true"
                                                                                :data-unique="item"
                                                                                :disabled="
                                                                                    goodsMap[item].disabled ||
                                                                                    goodsMap[item].scCommissionLimitStatus ||
                                                                                    (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                "
                                                                                placeholder="请输入"
                                                                                placeholderClass="dvu"
                                                                                type="digit"
                                                                                :value="true ? goodsMap[item].multiShowRate : goodsMap[item].showRate"
                                                                            />
                                                                            <v class="dvv">%</v>
                                                                        </v>
                                                                    </v>
                                                                </v>
                                                                <v class="bjq">
                                                                    <v
                                                                        class="ddj"
                                                                        v-if="
                                                                            goodsMap[item].scCommissionLimitStatus ||
                                                                            (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ||
                                                                            goodsMap[item].minPriceInYuan !== goodsMap[item].maxPriceInYuan ||
                                                                            goodsMap[item].goodsGroupPurchase
                                                                        "
                                                                    >
                                                                        佣金
                                                                        <text class="dvn">
                                                                            <block v-if="true">
                                                                                {{
                                                                                    goodsMap[item].multiMinSalary === goodsMap[item].multiMaxSalary
                                                                                        ? goodsMap[item].multiMinSalary
                                                                                        : goodsMap[item].multiMinSalary + '-' + goodsMap[item].multiMaxSalary
                                                                                }}
                                                                            </block>
                                                                            <block v-else>
                                                                                {{
                                                                                    goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                                        ? goodsMap[item].minSalary
                                                                                        : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                                }}
                                                                            </block>
                                                                        </text>
                                                                        元
                                                                    </v>
                                                                </v>
                                                                <v class="bjq">
                                                                    <v class="ddj" v-if="goodsMap[item].goodsGroupPurchase">
                                                                        拼团佣金
                                                                        <text class="dvn">
                                                                            <block v-if="true">
                                                                                {{
                                                                                    goodsMap[item].multiMinGroupBuySalary === goodsMap[item].multiMaxGroupBuySalary
                                                                                        ? goodsMap[item].multiMinGroupBuySalary
                                                                                        : goodsMap[item].multiMinGroupBuySalary + '-' + goodsMap[item].multiMaxGroupBuySalary
                                                                                }}
                                                                            </block>
                                                                            <block v-else>
                                                                                {{
                                                                                    goodsMap[item].minGroupBuySalary === goodsMap[item].maxGroupBuySalary
                                                                                        ? goodsMap[item].minGroupBuySalary
                                                                                        : goodsMap[item].minGroupBuySalary + '-' + goodsMap[item].maxGroupBuySalary
                                                                                }}
                                                                            </block>
                                                                        </text>
                                                                        元
                                                                    </v>
                                                                </v>
                                                            </block>
                                                        </v>
                                                        <v class="z_" v-else>
                                                            <v @tap.native="handleClickCostPrice($event, { unique: item })" class="dvo dvp" :data-unique="item">
                                                                <block
                                                                    v-if="
                                                                        goodsMap[item].needGoToMulSku &&
                                                                        goodsMap[item].costPriceYuanInterval[1] &&
                                                                        goodsMap[item].costPriceYuanInterval[1] !== '0'
                                                                    "
                                                                >
                                                                    供货价
                                                                    <v class="dvq dvr" v-if="goodsMap[item].costPriceYuanInterval[0] === goodsMap[item].costPriceYuanInterval[1]">
                                                                        {{ goodsMap[item].costPriceYuanInterval[0] }}
                                                                    </v>
                                                                    <v class="dvq dvr dvs" v-else>
                                                                        {{ goodsMap[item].costPriceYuanInterval[0] }}-{{ goodsMap[item].costPriceYuanInterval[1] }}
                                                                    </v>
                                                                    <v class="dvv">元</v>
                                                                </block>
                                                                <block v-else-if="!goodsMap[item].needGoToMulSku">
                                                                    供货价
                                                                    <input
                                                                        @blur="handleCostPriceChange"
                                                                        class="dvq dvr"
                                                                        :data-unique="item"
                                                                        placeholder="请输入"
                                                                        placeholderClass="dvu"
                                                                        type="digit"
                                                                        :value="goodsMap[item].skuList[0].commissionCostPriceYuan"
                                                                    />
                                                                    <v class="dvv">元</v>
                                                                </block>
                                                                <v class="cy0" v-else>去设置</v>
                                                            </v>
                                                            <v
                                                                @tap.native="handleClickCostPrice($event, { unique: item })"
                                                                class="dvw"
                                                                :data-unique="item"
                                                                v-if="enableCustomPriceLimit"
                                                            >
                                                                <block
                                                                    v-if="
                                                                        goodsMap[item].needGoToMulSku &&
                                                                        goodsMap[item].limitMinPriceYuanInterval[1] &&
                                                                        goodsMap[item].limitMinPriceYuanInterval[1] !== '0'
                                                                    "
                                                                >
                                                                    <text class="dvx">最低团购价</text>
                                                                    <v class="dvo">
                                                                        控价
                                                                        <v
                                                                            class="dvq dvy"
                                                                            v-if="goodsMap[item].limitMinPriceYuanInterval[0] === goodsMap[item].limitMinPriceYuanInterval[1]"
                                                                        >
                                                                            {{ goodsMap[item].limitMinPriceYuanInterval[0] }}
                                                                        </v>
                                                                        <v class="dvq dvt" v-else>
                                                                            {{ goodsMap[item].limitMinPriceYuanInterval[0] }}-{{ goodsMap[item].limitMinPriceYuanInterval[1] }}
                                                                        </v>
                                                                        <v class="dvv">元</v>
                                                                    </v>
                                                                </block>
                                                                <block v-else-if="!goodsMap[item].needGoToMulSku">
                                                                    <text class="dvx">最低团购价</text>
                                                                    <v class="dvo">
                                                                        控价
                                                                        <input
                                                                            @blur="handleCommissionLimitMinPriceChange"
                                                                            class="dvq dvy"
                                                                            :data-unique="item"
                                                                            placeholder="请输入"
                                                                            placeholderClass="dvu"
                                                                            type="digit"
                                                                            :value="goodsMap[item].skuList[0].commissionLimitMinPriceYuan"
                                                                        />
                                                                        <v class="dvv">元</v>
                                                                    </v>
                                                                </block>
                                                                <v
                                                                    class="dvz"
                                                                    v-else-if="goodsMap[item].costPriceYuanInterval[1] && goodsMap[item].costPriceYuanInterval[1] !== '0'"
                                                                >
                                                                    去设置最低团购价
                                                                </v>
                                                            </v>
                                                        </v>
                                                    </block>
                                                </v>
                                            </v>
                                        </block>
                                    </s>
                                    <v class="du5" v-if="searchResultEmpty">
                                        <bw hintText="暂无搜索结果" type="search"></bw>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <!-- parse <template is="setting" :data="{isDelayCommission:isDelayCommission,HELP_SELL_PROMISE:HELP_SELL_PROMISE,multiHelpSellType:multiHelpSellType,canMultiHelpSell:canMultiHelpSell,activityType:activityType,DISTRIBUTION:DISTRIBUTION,ACTIVITY_TYPE:ACTIVITY_TYPE,type:type,PART_HELP_SELL_TYPE:PART_HELP_SELL_TYPE,distributionType:distributionType,canModify:canModify,allowPartGoodsHelpSell:allowPartGoodsHelpSell,isShowHelpSellRank:isShowHelpSellRank,supplyTips:supplyTips}"></template> -->
                        <block name="setting" v-if="false">
                            <v class="aiy">
                                <block v-if="activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                                    <v class="dv4">选填项</v>
                                    <v class="dv5" v-if="!canMultiHelpSell || multiHelpSellType !== MULTI_SELL.copySell">
                                        <text>选择团长帮卖</text>
                                        <v @tap.native="handleTapPartHelpSell" class="dv6">
                                            {{ type === PART_HELP_SELL_TYPE.ALL ? '所有团长' : '部分团长' }}
                                            <a src="/static/packageCreate/pages/commissionDistribution/wx/5a12.png" vClass="dv7"></a>
                                        </v>
                                    </v>
                                    <block v-if="distributionType === DISTRIBUTION.COPY_STATIC">
                                        <v @tap.native="checkCanModify" class="dv5 age" v-if="!canMultiHelpSell || multiHelpSellType === MULTI_SELL.shareSell">
                                            <text>允许团长任选商品开团</text>
                                            <switch
                                                @change="changeSwitch"
                                                :checked="allowPartGoodsHelpSell"
                                                color="#07C160"
                                                data-path="allowPartGoodsHelpSell"
                                                :disabled="!canModify"
                                                style="scale: 0.88"
                                            ></switch>
                                        </v>
                                        <v class="dv5 age">
                                            <text>允许展示帮卖团长排行</text>
                                            <switch
                                                @change="changeSwitch"
                                                :checked="isShowHelpSellRank"
                                                color="#07C160"
                                                data-path="isShowHelpSellRank"
                                                style="scale: 0.88"
                                            ></switch>
                                        </v>
                                    </block>
                                </block>
                                <v class="dut" v-else>
                                    <text>结款方式</text>
                                    <text class="cyy">供货团长设置{{ isDelayCommission ? '手动发放' : '实时结款' }}</text>
                                </v>
                                <v class="dwb" v-if="!promise.isEmpty(helpSellPromiseEditInfo)">
                                    <v class="dd-" style="display: flex; align-items: center">
                                        <v class="dwk">
                                            <v class="dwc">帮卖承诺</v>
                                            <v class="dwd">设置帮卖承诺可提高帮卖团长开团意愿，若未履行承诺，可能会影响帮卖团长开团积极性</v>
                                        </v>
                                        <v class="dwl">
                                            <switch checked disabled @tap="removeHelpSellEditInfo" color="#07C160" style="scale: 0.88; margin-right: -16rpx"></switch>
                                        </v>
                                    </v>
                                    <v class="dwe dwm">
                                        <v class="dwk">
                                            <v class="dwf">
                                                <v class="dwg"></v>
                                                <v class="b26">发货时间</v>
                                            </v>
                                            <v class="dwh">用户下单后在对应时间内上传物流单号</v>
                                            <v class="dwi">
                                                <v
                                                    @tap.native.stop.prevent="handlePromiseSelect($event, { path: 'deliveryTimeType', type: item.type })"
                                                    :class="'dwj ' + (helpSellPromiseEditInfo.deliveryTimeType === item.type ? 'lz' : '')"
                                                    data-path="deliveryTimeType"
                                                    :data-type="item.type"
                                                    v-for="(item, index) in deliveryTimeList"
                                                    :key="index"
                                                >
                                                    {{ item.label }}
                                                </v>
                                            </v>
                                        </v>
                                        <v @tap.native="checkPromiseTemplate" class="dwl">
                                            <switch
                                                disabled
                                                @change="handlePromiseSelect"
                                                :checked="helpSellPromiseEditInfo.deliverySelected"
                                                color="#07C160"
                                                data-path="deliveryTimeType"
                                                style="scale: 0.88; margin-right: -16rpx"
                                            ></switch>
                                        </v>
                                    </v>
                                    <v class="dwe dwn">
                                        <v class="dwk">
                                            <v class="dwf">
                                                <v class="dwg"></v>
                                                <v class="b26">售后处理时间</v>
                                            </v>
                                            <v class="dwh">
                                                帮卖团长同意退款后对应时间内操作
                                                <v></v>
                                                (同意、拒绝均为操作)
                                            </v>
                                            <v class="dwi">
                                                <v
                                                    @tap.native.stop.prevent="handlePromiseSelect($event, { path: 'afterSaleManagerTimeType', type: item.type })"
                                                    :class="'dwj ' + (helpSellPromiseEditInfo.afterSaleManagerTimeType === item.type ? 'lz' : '')"
                                                    data-path="afterSaleManagerTimeType"
                                                    :data-type="item.type"
                                                    v-for="(item, index) in afterSaleTimeList"
                                                    :key="index"
                                                >
                                                    {{ item.label }}
                                                </v>
                                            </v>
                                        </v>
                                        <v @tap.native="checkPromiseTemplate" class="dwl">
                                            <switch
                                                disabled
                                                @change="handlePromiseSelect"
                                                :checked="helpSellPromiseEditInfo.afterSaleSelected"
                                                color="#07C160"
                                                data-path="afterSaleManagerTimeType"
                                                style="scale: 0.88; margin-right: -16rpx"
                                            ></switch>
                                        </v>
                                    </v>
                                </v>
                                <v class="dwo">
                                    <v class="dwp dwq">帮卖说明</v>
                                    <v class="dws">
                                        <v class="blb">设置以下帮卖承诺可提高帮卖团长开团量</v>
                                        <v class="cdl">
                                            <v
                                                @tap.native.stop.prevent="handleAddIntroduce($event, { index })"
                                                class="lj"
                                                :data-index="index"
                                                v-for="(item, index) in HELP_SELL_PROMISE"
                                                :key="index"
                                            >
                                                {{ item }}
                                            </v>
                                        </v>
                                    </v>
                                    <v class="dwr">
                                        <textarea
                                            @blur="handlerTextareaChange"
                                            @confirm="handlerTextareaChange"
                                            @input="handlerTextareaInput"
                                            class="dei"
                                            cursorSpacing="40"
                                            maxlength="100"
                                            placeholder="请输入想告诉帮卖团长的信息（如：水果破损包赔）"
                                            placeholderStyle="color: #9C9C9C"
                                            :value="supplyTips"
                                        ></textarea>
                                    </v>
                                </v>
                            </v>
                        </block>
                    </v>
                </block>
                <block v-else>
                    <v class="aiy">
                        <ls hiddenTab @handleClick="handleClickTap" :content="SELECTED_COMMISSION_SETTING" :tabIndex="activiTabIndex" title="第1步：设置佣金"></ls>
                    </v>
                    <v :class="activiTabIndex === 0 ? 'duu' : 'duv'">
                        <!-- parse <template is="commissionRate" :data="{title:'请设置佣金比例',canMultiHelpSell:canMultiHelpSell,distributionType:distributionType,DISTRIBUTION:DISTRIBUTION,activiTabIndex:activiTabIndex,activityType:activityType,ACTIVITY_TYPE:ACTIVITY_TYPE,hasMore:hasMore,loading:loading,goodsList:goodsList,noLimitCommissionGoods:noLimitCommissionGoods,isNewSettleChain:isNewSettleChain,goodsMap:goodsMap,searchKeyword:searchKeyword,searchResultEmpty:searchResultEmpty}"></template> -->
                        <block name="commissionRate" v-if="false">
                            <v class="a61 aiy">
                                <v :class="'du1 ' + (distributionType === DISTRIBUTION.COPY_STATIC ? ' du2 baf' : '')">
                                    <v class="b8-">{{ '个人主页' }}</v>
                                    <v @tap.native="showBatchSetDialog" class="agb" v-if="activiTabIndex === 0 && (noLimitCommissionGoods || canMultiHelpSell)">
                                        <text>批量设置</text>
                                    </v>
                                </v>
                                <v class="goods-search-wrap">
                                    <eg
                                        isPlaceHolderAlignLeft
                                        @onSearch="handleSearchGoods"
                                        exClsSearchClass="du4"
                                        :onBlurSearch="false"
                                        placeholder="搜索商品名称"
                                        placeholderStyle="color: #9c9c9c"
                                        :searchValue="searchKeyword"
                                    ></eg>
                                </v>
                                <v class="duw" v-if="distributionType === DISTRIBUTION.COPY_STATIC && activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER && activiTabIndex === 1">
                                    <v class="left">
                                        <text>设置控价</text>
                                        <v @tap.native="showCustomPriceLimitModal" class="dux"></v>
                                    </v>
                                    <v class="right">
                                        <text>{{ enableCustomPriceLimit ? '已开启' : '已关闭' }}</text>
                                        <switch @change="toggleCustomPriceLimitEnable" :checked="enableCustomPriceLimit" color="#07C160" style="scale: 0.88"></switch>
                                    </v>
                                </v>
                                <v class="du3" v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">比例针对你的佣金设置（并非商品价格）</v>
                                <v class="abd">
                                    <s @loadMore="loadMoreGoodsList" :hasMore="hasMore" :loading="loading" noMoreText="" observerBgColor="#f0f0f0" :rootMargin="1800">
                                        <block v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER && distributionType === DISTRIBUTION.COPY_STATIC">
                                            <v class="dv0" :id="'goods-' + item" v-for="(item, index) in goodsList" :key="index">
                                                <v class="r5">
                                                    <v class="aco">
                                                        <a :src="goodsMap[item].goodsImg" vClass="du6"></a>
                                                    </v>
                                                    <v class="adg">
                                                        <v>
                                                            <v class="d0">{{ goodsMap[item].goodsName }}</v>
                                                            <v class="ai0" v-if="goodsMap[item].goodsDesc">{{ goodsMap[item].goodsDesc }}</v>
                                                        </v>
                                                        <v class="du_">
                                                            <text v-if="goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan">
                                                                ￥{{ goodsMap[item].minPriceInYuan }}
                                                            </text>
                                                            <text v-else>￥{{ goodsMap[item].minPriceInYuan }}-{{ goodsMap[item].maxPriceInYuan }}</text>
                                                        </v>
                                                    </v>
                                                </v>

                                                <v class="dpe">
                                                    <text>你的佣金</text>
                                                    <text class="ll" v-if="goodsMap[item].displayMinSecondYuan === goodsMap[item].displayMaxSecondYuan">
                                                        ￥{{ goodsMap[item].displayMinSecondYuan }}
                                                    </text>
                                                    <text class="ll" v-else>￥{{ goodsMap[item].displayMinSecondYuan }}-{{ goodsMap[item].displayMaxSecondYuan }}</text>
                                                </v>

                                                <v class="agc">
                                                    <v class="dpe ctp">
                                                        <text>给下级帮卖佣金</text>
                                                        <v class="a6c" v-if="goodsMap[item].minSalary === goodsMap[item].maxSalary">
                                                            <v class="bvy">
                                                                <v class="dvv">佣金</v>
                                                                <input
                                                                    @blur="handleFixedChange"
                                                                    class="dv1"
                                                                    :data-unique="item"
                                                                    :disabled="goodsMap[item].disabled"
                                                                    placeholder="请输入"
                                                                    placeholderClass="c"
                                                                    type="digit"
                                                                    :value="goodsMap[item].minSalary"
                                                                />
                                                            </v>
                                                            <v @tap.native="handleInput($event, { unique: item })" class="bvy" :data-unique="item">
                                                                <v class="dvv">比例</v>
                                                                <input
                                                                    @blur="handlePercentChange"
                                                                    class="dv1"
                                                                    :data-unique="item"
                                                                    :disabled="goodsMap[item].disabled"
                                                                    placeholder="请输入"
                                                                    placeholderClass="c"
                                                                    type="digit"
                                                                    :value="goodsMap[item].showRate"
                                                                />
                                                                <v class="dvv">%</v>
                                                            </v>
                                                        </v>
                                                        <v class="bvy" v-else>
                                                            <v class="dvv">比例</v>
                                                            <input
                                                                @blur="handlePercentChange"
                                                                class="dv1"
                                                                :data-unique="item"
                                                                :disabled="goodsMap[item].disabled"
                                                                placeholder="请输入"
                                                                placeholderClass="c"
                                                                type="digit"
                                                                :value="goodsMap[item].showRate"
                                                            />
                                                            <v class="dvv">%</v>
                                                        </v>
                                                    </v>
                                                    <v class="dv3" v-if="goodsMap[item].minSalary !== goodsMap[item].maxSalary">
                                                        佣金
                                                        <text class="ll bqf">
                                                            ¥{{
                                                                goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                    ? goodsMap[item].minSalary
                                                                    : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                            }}
                                                        </text>
                                                    </v>
                                                    <v class="dv2">
                                                        除去下级帮卖佣金后可赚：
                                                        <text class="bqf" v-if="goodsMap[item].showRate">{{ goodsMap[item].showSelfSalary }}</text>
                                                        <text v-else>自动计算</text>
                                                    </v>
                                                </v>
                                            </v>
                                        </block>
                                        <block v-else>
                                            <v class="abe" :id="'goods-' + item" v-for="(item, index) in goodsList" :key="index">
                                                <v class="aco">
                                                    <a :src="goodsMap[item].goodsImg" vClass="du6"></a>
                                                </v>

                                                <v class="adg">
                                                    <v>
                                                        <v class="du7">
                                                            <v class="du8" v-if="goodsMap[item].goodsGroupPurchase"></v>
                                                            <v :class="'d0 ' + (goodsMap[item].goodsGroupPurchase ? 'du9' : '')">{{ goodsMap[item].goodsName }}</v>
                                                        </v>
                                                        <v class="ai0" v-if="goodsMap[item].goodsDesc">{{ goodsMap[item].goodsDesc }}</v>
                                                        <v class="du_">
                                                            <v class="abf dva">
                                                                <text class="azy">￥</text>
                                                                <text class="ka" v-if="goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan">
                                                                    {{ goodsMap[item].minPriceInYuan }}
                                                                </text>
                                                                <text class="ka" v-else>{{ goodsMap[item].minPriceInYuan }}-{{ goodsMap[item].maxPriceInYuan }}</text>
                                                                <block v-if="isSupplyChain && goodsMap[item].costPriceHighYuan">
                                                                    <text class="du-" v-if="goodsMap[item].costPriceLowYuan === goodsMap[item].costPriceHighYuan">
                                                                        成本价{{ goodsMap[item].costPriceHighYuan }}
                                                                    </text>
                                                                    <text class="du-" v-else>
                                                                        成本价{{ goodsMap[item].costPriceLowYuan }}-{{ goodsMap[item].costPriceHighYuan }}
                                                                    </text>
                                                                </block>
                                                                <block v-else-if="isNewSettleChain && goodsMap[item].realCostPriceInterval[1]">
                                                                    <text class="du-" v-if="goodsMap[item].realCostPriceInterval[0] === goodsMap[item].realCostPriceInterval[1]">
                                                                        成本价{{ goodsMap[item].realCostPriceInterval[0] }}
                                                                    </text>
                                                                    <text class="du-" v-else>
                                                                        成本价{{ goodsMap[item].realCostPriceInterval[0] }}-{{ goodsMap[item].realCostPriceInterval[1] }}
                                                                    </text>
                                                                </block>
                                                            </v>
                                                            <v class="abf dvb" v-if="goodsMap[item].goodsGroupPurchase">
                                                                <text>拼团价￥</text>
                                                                <text v-if="goodsMap[item].minGroupBuyPriceInYuan === goodsMap[item].maxGroupBuyPriceInYuan">
                                                                    {{ goodsMap[item].minGroupBuyPriceInYuan }}
                                                                </text>
                                                                <text v-else>{{ goodsMap[item].minGroupBuyPriceInYuan }}-{{ goodsMap[item].maxGroupBuyPriceInYuan }}</text>
                                                            </v>
                                                        </v>
                                                    </v>
                                                    <v class="dvc" v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                                                        <v class="dvd">
                                                            <text class="bourn">佣金</text>
                                                            <text class="dve" v-if="goodsMap[item].displayMinSecondYuan === goodsMap[item].displayMaxSecondYuan">
                                                                ￥{{ goodsMap[item].displayMinSecondYuan }}
                                                            </text>
                                                            <text class="dve" v-else>￥{{ goodsMap[item].displayMinSecondYuan }}-{{ goodsMap[item].displayMaxSecondYuan }}</text>
                                                        </v>
                                                        <v class="dvo">
                                                            <v class="y4">
                                                                <v class="dvv">比例</v>
                                                                <input
                                                                    @blur="handlePercentChange"
                                                                    class="dvq"
                                                                    :data-unique="item"
                                                                    :disabled="goodsMap[item].disabled"
                                                                    placeholder="请输入"
                                                                    placeholderClass="dvu"
                                                                    type="digit"
                                                                    :value="goodsMap[item].showRate"
                                                                />
                                                                <v class="dvv">%</v>
                                                            </v>
                                                        </v>
                                                        <v class="dvf">
                                                            <v class="dvi">
                                                                <block v-if="goodsMap[item].minSecondYuan === goodsMap[item].maxSecondYuan && !goodsMap[item].goodsGroupPurchase">
                                                                    <v class="dvg">分享帮卖</v>
                                                                    <v class="dvo ac2">
                                                                        <v class="y4">
                                                                            <v class="dvv">佣金</v>
                                                                            <input
                                                                                @blur="handleFixedChange"
                                                                                class="dvq"
                                                                                :data-unique="item"
                                                                                :disabled="goodsMap[item].disabled"
                                                                                placeholder="请输入"
                                                                                placeholderClass="dvu"
                                                                                type="digit"
                                                                                :value="goodsMap[item].minSalary"
                                                                            />
                                                                            <v class="dvv">元</v>
                                                                        </v>
                                                                    </v>
                                                                </block>
                                                                <v class="ddj dvh" v-else>
                                                                    分享帮卖佣金
                                                                    <text class="dvn">
                                                                        {{
                                                                            goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                                ? goodsMap[item].minSalary
                                                                                : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                        }}
                                                                    </text>
                                                                    元
                                                                </v>
                                                            </v>
                                                        </v>
                                                    </v>
                                                    <block v-else>
                                                        <v class="dvj" v-if="activiTabIndex === 0">
                                                            <block v-if="canMultiHelpSell">
                                                                <v class="dvk">二级帮卖佣金</v>
                                                                <!-- parse <template is="ProfitSet" :data="item:item,goodsMap:goodsMap,disable:goodsMap[item].scCommissionLimitStatus||goodsMap[item].supplierRestrict&&goodsMap[item].supplierRestrict.isCommissionRestrict"></template> -->
                                                                <block name="ProfitSet">
                                                                    <v class="bjq">
                                                                        <v
                                                                            class="dvo"
                                                                            v-if="
                                                                                goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan &&
                                                                                !goodsMap[item].goodsGroupPurchase &&
                                                                                !(
                                                                                    goodsMap[item].scCommissionLimitStatus ||
                                                                                    (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                )
                                                                            "
                                                                        >
                                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                                <v class="dvv">佣金</v>
                                                                                <input
                                                                                    @blur="handleFixedChange"
                                                                                    class="dvq"
                                                                                    :data-is-multi="isMulti"
                                                                                    :data-unique="item"
                                                                                    :disabled="goodsMap[item].disabled"
                                                                                    placeholder="请输入"
                                                                                    placeholderClass="dvu"
                                                                                    type="digit"
                                                                                    :value="isMulti ? goodsMap[item].multiMinSalary : goodsMap[item].minSalary"
                                                                                />
                                                                                <v class="dvv">元</v>
                                                                            </v>
                                                                        </v>
                                                                        <v
                                                                            class="dvm"
                                                                            v-else-if="
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                            "
                                                                        >
                                                                            *暂不可设置
                                                                        </v>
                                                                        <v
                                                                            :class="
                                                                                'dvo ' +
                                                                                (goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                    ? 'b'
                                                                                    : '')
                                                                            "
                                                                        >
                                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                                <v class="dvv">比例</v>
                                                                                <input
                                                                                    @blur="handlePercentChange"
                                                                                    class="dvq"
                                                                                    :data-is-multi="isMulti"
                                                                                    :data-unique="item"
                                                                                    :disabled="
                                                                                        goodsMap[item].disabled ||
                                                                                        goodsMap[item].scCommissionLimitStatus ||
                                                                                        (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                    "
                                                                                    placeholder="请输入"
                                                                                    placeholderClass="dvu"
                                                                                    type="digit"
                                                                                    :value="isMulti ? goodsMap[item].multiShowRate : goodsMap[item].showRate"
                                                                                />
                                                                                <v class="dvv">%</v>
                                                                            </v>
                                                                        </v>
                                                                    </v>
                                                                    <v class="bjq">
                                                                        <v
                                                                            class="ddj"
                                                                            v-if="
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ||
                                                                                goodsMap[item].minPriceInYuan !== goodsMap[item].maxPriceInYuan ||
                                                                                goodsMap[item].goodsGroupPurchase
                                                                            "
                                                                        >
                                                                            佣金
                                                                            <text class="dvn">
                                                                                <block v-if="isMulti">
                                                                                    {{
                                                                                        goodsMap[item].multiMinSalary === goodsMap[item].multiMaxSalary
                                                                                            ? goodsMap[item].multiMinSalary
                                                                                            : goodsMap[item].multiMinSalary + '-' + goodsMap[item].multiMaxSalary
                                                                                    }}
                                                                                </block>
                                                                                <block v-else>
                                                                                    {{
                                                                                        goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                                            ? goodsMap[item].minSalary
                                                                                            : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                                    }}
                                                                                </block>
                                                                            </text>
                                                                            元
                                                                        </v>
                                                                    </v>
                                                                    <v class="bjq">
                                                                        <v class="ddj" v-if="goodsMap[item].goodsGroupPurchase">
                                                                            拼团佣金
                                                                            <text class="dvn">
                                                                                <block v-if="isMulti">
                                                                                    {{
                                                                                        goodsMap[item].multiMinGroupBuySalary === goodsMap[item].multiMaxGroupBuySalary
                                                                                            ? goodsMap[item].multiMinGroupBuySalary
                                                                                            : goodsMap[item].multiMinGroupBuySalary + '-' + goodsMap[item].multiMaxGroupBuySalary
                                                                                    }}
                                                                                </block>
                                                                                <block v-else>
                                                                                    {{
                                                                                        goodsMap[item].minGroupBuySalary === goodsMap[item].maxGroupBuySalary
                                                                                            ? goodsMap[item].minGroupBuySalary
                                                                                            : goodsMap[item].minGroupBuySalary + '-' + goodsMap[item].maxGroupBuySalary
                                                                                    }}
                                                                                </block>
                                                                            </text>
                                                                            元
                                                                        </v>
                                                                    </v>
                                                                </block>
                                                                <v class="dvk">
                                                                    <text>其中，含三级帮卖佣金(选填)</text>
                                                                    <v @tap.native="showProfitIntroDialog" class="dvl"></v>
                                                                </v>
                                                                <!-- parse <template is="ProfitSet" :data="{item:item,goodsMap:goodsMap,isMulti:true}"></template> -->
                                                                <block name="ProfitSet" v-if="false">
                                                                    <v class="bjq">
                                                                        <v
                                                                            class="dvo"
                                                                            v-if="
                                                                                goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan &&
                                                                                !goodsMap[item].goodsGroupPurchase &&
                                                                                !(
                                                                                    goodsMap[item].scCommissionLimitStatus ||
                                                                                    (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                )
                                                                            "
                                                                        >
                                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                                <v class="dvv">佣金</v>
                                                                                <input
                                                                                    @blur="handleFixedChange"
                                                                                    class="dvq"
                                                                                    :data-is-multi="true"
                                                                                    :data-unique="item"
                                                                                    :disabled="goodsMap[item].disabled"
                                                                                    placeholder="请输入"
                                                                                    placeholderClass="dvu"
                                                                                    type="digit"
                                                                                    :value="true ? goodsMap[item].multiMinSalary : goodsMap[item].minSalary"
                                                                                />
                                                                                <v class="dvv">元</v>
                                                                            </v>
                                                                        </v>
                                                                        <v
                                                                            class="dvm"
                                                                            v-else-if="
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                            "
                                                                        >
                                                                            *暂不可设置
                                                                        </v>
                                                                        <v
                                                                            :class="
                                                                                'dvo ' +
                                                                                (goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                    ? 'b'
                                                                                    : '')
                                                                            "
                                                                        >
                                                                            <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                                <v class="dvv">比例</v>
                                                                                <input
                                                                                    @blur="handlePercentChange"
                                                                                    class="dvq"
                                                                                    :data-is-multi="true"
                                                                                    :data-unique="item"
                                                                                    :disabled="
                                                                                        goodsMap[item].disabled ||
                                                                                        goodsMap[item].scCommissionLimitStatus ||
                                                                                        (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                    "
                                                                                    placeholder="请输入"
                                                                                    placeholderClass="dvu"
                                                                                    type="digit"
                                                                                    :value="true ? goodsMap[item].multiShowRate : goodsMap[item].showRate"
                                                                                />
                                                                                <v class="dvv">%</v>
                                                                            </v>
                                                                        </v>
                                                                    </v>
                                                                    <v class="bjq">
                                                                        <v
                                                                            class="ddj"
                                                                            v-if="
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ||
                                                                                goodsMap[item].minPriceInYuan !== goodsMap[item].maxPriceInYuan ||
                                                                                goodsMap[item].goodsGroupPurchase
                                                                            "
                                                                        >
                                                                            佣金
                                                                            <text class="dvn">
                                                                                <block v-if="true">
                                                                                    {{
                                                                                        goodsMap[item].multiMinSalary === goodsMap[item].multiMaxSalary
                                                                                            ? goodsMap[item].multiMinSalary
                                                                                            : goodsMap[item].multiMinSalary + '-' + goodsMap[item].multiMaxSalary
                                                                                    }}
                                                                                </block>
                                                                                <block v-else>
                                                                                    {{
                                                                                        goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                                            ? goodsMap[item].minSalary
                                                                                            : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                                    }}
                                                                                </block>
                                                                            </text>
                                                                            元
                                                                        </v>
                                                                    </v>
                                                                    <v class="bjq">
                                                                        <v class="ddj" v-if="goodsMap[item].goodsGroupPurchase">
                                                                            拼团佣金
                                                                            <text class="dvn">
                                                                                <block v-if="true">
                                                                                    {{
                                                                                        goodsMap[item].multiMinGroupBuySalary === goodsMap[item].multiMaxGroupBuySalary
                                                                                            ? goodsMap[item].multiMinGroupBuySalary
                                                                                            : goodsMap[item].multiMinGroupBuySalary + '-' + goodsMap[item].multiMaxGroupBuySalary
                                                                                    }}
                                                                                </block>
                                                                                <block v-else>
                                                                                    {{
                                                                                        goodsMap[item].minGroupBuySalary === goodsMap[item].maxGroupBuySalary
                                                                                            ? goodsMap[item].minGroupBuySalary
                                                                                            : goodsMap[item].minGroupBuySalary + '-' + goodsMap[item].maxGroupBuySalary
                                                                                    }}
                                                                                </block>
                                                                            </text>
                                                                            元
                                                                        </v>
                                                                    </v>
                                                                </block>
                                                            </block>
                                                            <!-- parse <template is="ProfitSet" :data="item:item,goodsMap:goodsMap,disable:goodsMap[item].scCommissionLimitStatus||goodsMap[item].supplierRestrict&&goodsMap[item].supplierRestrict.isCommissionRestrict" v-else></template> -->
                                                            <block name="ProfitSet" v-if="false" v-else>
                                                                <v class="bjq">
                                                                    <v
                                                                        class="dvo"
                                                                        v-if="
                                                                            goodsMap[item].minPriceInYuan === goodsMap[item].maxPriceInYuan &&
                                                                            !goodsMap[item].goodsGroupPurchase &&
                                                                            !(
                                                                                goodsMap[item].scCommissionLimitStatus ||
                                                                                (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                            )
                                                                        "
                                                                    >
                                                                        <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                            <v class="dvv">佣金</v>
                                                                            <input
                                                                                @blur="handleFixedChange"
                                                                                class="dvq"
                                                                                :data-is-multi="true"
                                                                                :data-unique="item"
                                                                                :disabled="goodsMap[item].disabled"
                                                                                placeholder="请输入"
                                                                                placeholderClass="dvu"
                                                                                type="digit"
                                                                                :value="true ? goodsMap[item].multiMinSalary : goodsMap[item].minSalary"
                                                                            />
                                                                            <v class="dvv">元</v>
                                                                        </v>
                                                                    </v>
                                                                    <v
                                                                        class="dvm"
                                                                        v-else-if="
                                                                            goodsMap[item].scCommissionLimitStatus ||
                                                                            (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                        "
                                                                    >
                                                                        *暂不可设置
                                                                    </v>
                                                                    <v
                                                                        :class="
                                                                            'dvo ' +
                                                                            (goodsMap[item].scCommissionLimitStatus ||
                                                                            (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                ? 'b'
                                                                                : '')
                                                                        "
                                                                    >
                                                                        <v @tap.native="handleInput($event, { unique: item })" class="y4" :data-unique="item">
                                                                            <v class="dvv">比例</v>
                                                                            <input
                                                                                @blur="handlePercentChange"
                                                                                class="dvq"
                                                                                :data-is-multi="true"
                                                                                :data-unique="item"
                                                                                :disabled="
                                                                                    goodsMap[item].disabled ||
                                                                                    goodsMap[item].scCommissionLimitStatus ||
                                                                                    (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict)
                                                                                "
                                                                                placeholder="请输入"
                                                                                placeholderClass="dvu"
                                                                                type="digit"
                                                                                :value="true ? goodsMap[item].multiShowRate : goodsMap[item].showRate"
                                                                            />
                                                                            <v class="dvv">%</v>
                                                                        </v>
                                                                    </v>
                                                                </v>
                                                                <v class="bjq">
                                                                    <v
                                                                        class="ddj"
                                                                        v-if="
                                                                            goodsMap[item].scCommissionLimitStatus ||
                                                                            (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isCommissionRestrict) ||
                                                                            goodsMap[item].minPriceInYuan !== goodsMap[item].maxPriceInYuan ||
                                                                            goodsMap[item].goodsGroupPurchase
                                                                        "
                                                                    >
                                                                        佣金
                                                                        <text class="dvn">
                                                                            <block v-if="true">
                                                                                {{
                                                                                    goodsMap[item].multiMinSalary === goodsMap[item].multiMaxSalary
                                                                                        ? goodsMap[item].multiMinSalary
                                                                                        : goodsMap[item].multiMinSalary + '-' + goodsMap[item].multiMaxSalary
                                                                                }}
                                                                            </block>
                                                                            <block v-else>
                                                                                {{
                                                                                    goodsMap[item].minSalary === goodsMap[item].maxSalary
                                                                                        ? goodsMap[item].minSalary
                                                                                        : goodsMap[item].minSalary + '-' + goodsMap[item].maxSalary
                                                                                }}
                                                                            </block>
                                                                        </text>
                                                                        元
                                                                    </v>
                                                                </v>
                                                                <v class="bjq">
                                                                    <v class="ddj" v-if="goodsMap[item].goodsGroupPurchase">
                                                                        拼团佣金
                                                                        <text class="dvn">
                                                                            <block v-if="true">
                                                                                {{
                                                                                    goodsMap[item].multiMinGroupBuySalary === goodsMap[item].multiMaxGroupBuySalary
                                                                                        ? goodsMap[item].multiMinGroupBuySalary
                                                                                        : goodsMap[item].multiMinGroupBuySalary + '-' + goodsMap[item].multiMaxGroupBuySalary
                                                                                }}
                                                                            </block>
                                                                            <block v-else>
                                                                                {{
                                                                                    goodsMap[item].minGroupBuySalary === goodsMap[item].maxGroupBuySalary
                                                                                        ? goodsMap[item].minGroupBuySalary
                                                                                        : goodsMap[item].minGroupBuySalary + '-' + goodsMap[item].maxGroupBuySalary
                                                                                }}
                                                                            </block>
                                                                        </text>
                                                                        元
                                                                    </v>
                                                                </v>
                                                            </block>
                                                        </v>
                                                        <v class="z_" v-else>
                                                            <v @tap.native="handleClickCostPrice($event, { unique: item })" class="dvo dvp" :data-unique="item">
                                                                <block
                                                                    v-if="
                                                                        goodsMap[item].needGoToMulSku &&
                                                                        goodsMap[item].costPriceYuanInterval[1] &&
                                                                        goodsMap[item].costPriceYuanInterval[1] !== '0'
                                                                    "
                                                                >
                                                                    供货价
                                                                    <v class="dvq dvr" v-if="goodsMap[item].costPriceYuanInterval[0] === goodsMap[item].costPriceYuanInterval[1]">
                                                                        {{ goodsMap[item].costPriceYuanInterval[0] }}
                                                                    </v>
                                                                    <v class="dvq dvr dvs" v-else>
                                                                        {{ goodsMap[item].costPriceYuanInterval[0] }}-{{ goodsMap[item].costPriceYuanInterval[1] }}
                                                                    </v>
                                                                    <v class="dvv">元</v>
                                                                </block>
                                                                <block v-else-if="!goodsMap[item].needGoToMulSku">
                                                                    供货价
                                                                    <input
                                                                        @blur="handleCostPriceChange"
                                                                        class="dvq dvr"
                                                                        :data-unique="item"
                                                                        placeholder="请输入"
                                                                        placeholderClass="dvu"
                                                                        type="digit"
                                                                        :value="goodsMap[item].skuList[0].commissionCostPriceYuan"
                                                                    />
                                                                    <v class="dvv">元</v>
                                                                </block>
                                                                <v class="cy0" v-else>去设置</v>
                                                            </v>
                                                            <v
                                                                @tap.native="handleClickCostPrice($event, { unique: item })"
                                                                class="dvw"
                                                                :data-unique="item"
                                                                v-if="enableCustomPriceLimit"
                                                            >
                                                                <block
                                                                    v-if="
                                                                        goodsMap[item].needGoToMulSku &&
                                                                        goodsMap[item].limitMinPriceYuanInterval[1] &&
                                                                        goodsMap[item].limitMinPriceYuanInterval[1] !== '0'
                                                                    "
                                                                >
                                                                    <text class="dvx">最低团购价</text>
                                                                    <v class="dvo">
                                                                        控价
                                                                        <v
                                                                            class="dvq dvy"
                                                                            v-if="goodsMap[item].limitMinPriceYuanInterval[0] === goodsMap[item].limitMinPriceYuanInterval[1]"
                                                                        >
                                                                            {{ goodsMap[item].limitMinPriceYuanInterval[0] }}
                                                                        </v>
                                                                        <v class="dvq dvt" v-else>
                                                                            {{ goodsMap[item].limitMinPriceYuanInterval[0] }}-{{ goodsMap[item].limitMinPriceYuanInterval[1] }}
                                                                        </v>
                                                                        <v class="dvv">元</v>
                                                                    </v>
                                                                </block>
                                                                <block v-else-if="!goodsMap[item].needGoToMulSku">
                                                                    <text class="dvx">最低团购价</text>
                                                                    <v class="dvo">
                                                                        控价
                                                                        <input
                                                                            @blur="handleCommissionLimitMinPriceChange"
                                                                            class="dvq dvy"
                                                                            :data-unique="item"
                                                                            placeholder="请输入"
                                                                            placeholderClass="dvu"
                                                                            type="digit"
                                                                            :value="goodsMap[item].skuList[0].commissionLimitMinPriceYuan"
                                                                        />
                                                                        <v class="dvv">元</v>
                                                                    </v>
                                                                </block>
                                                                <v
                                                                    class="dvz"
                                                                    v-else-if="goodsMap[item].costPriceYuanInterval[1] && goodsMap[item].costPriceYuanInterval[1] !== '0'"
                                                                >
                                                                    去设置最低团购价
                                                                </v>
                                                            </v>
                                                        </v>
                                                    </block>
                                                </v>
                                            </v>
                                        </block>
                                    </s>
                                    <v class="du5" v-if="searchResultEmpty">
                                        <bw hintText="暂无搜索结果" type="search"></bw>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <!-- parse <template is="settlement" :data="{step:2,isDelayCommission:isDelayCommission,distributionType:distributionType,DISTRIBUTION:DISTRIBUTION}"></template> -->
                        <block name="settlement" v-if="false">
                            <v class="dv8 aiy">
                                <v class="baf">第{{ canSetMultiHelpSell ? '4' : '3' }}步：选择佣金发放方式</v>
                                <v @tap.native="handleDeliveredTap($event, { index: 0 })" class="dv9" :data-index="0">
                                    <m :select="!isDelayCommission"></m>
                                    <v class="dv_">
                                        <v class="dv-">实时结款</v>
                                        <v class="dwa">帮卖团长每卖出1单，就能立即获得1笔帮卖佣金</v>
                                    </v>
                                </v>
                                <v @tap.native="handleDeliveredTap($event, { index: 1 })" class="dv9" :data-index="1">
                                    <m :select="isDelayCommission"></m>
                                    <v class="dv_">
                                        <v class="dv-">手动发放</v>
                                        <v class="dwa">由你手动发放佣金给帮卖团长，售后更可靠（供货团结束5个自然日后未发放佣金将自动发放）</v>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <!-- parse <template is="setting" :data="{isDelayCommission:isDelayCommission,HELP_SELL_PROMISE:HELP_SELL_PROMISE,multiHelpSellType:multiHelpSellType,canMultiHelpSell:canMultiHelpSell,activityType:activityType,DISTRIBUTION:DISTRIBUTION,ACTIVITY_TYPE:ACTIVITY_TYPE,type:type,PART_HELP_SELL_TYPE:PART_HELP_SELL_TYPE,distributionType:distributionType,canModify:canModify,allowPartGoodsHelpSell:allowPartGoodsHelpSell,isShowHelpSellRank:isShowHelpSellRank,supplyTips:supplyTips}"></template> -->
                        <block name="setting" v-if="false">
                            <v class="aiy">
                                <block v-if="activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                                    <v class="dv4">选填项</v>
                                    <v class="dv5" v-if="!canMultiHelpSell || multiHelpSellType !== MULTI_SELL.copySell">
                                        <text>选择团长帮卖</text>
                                        <v @tap.native="handleTapPartHelpSell" class="dv6">
                                            {{ type === PART_HELP_SELL_TYPE.ALL ? '所有团长' : '部分团长' }}
                                            <a src="/static/packageCreate/pages/commissionDistribution/wx/5a12.png" vClass="dv7"></a>
                                        </v>
                                    </v>
                                    <block v-if="distributionType === DISTRIBUTION.COPY_STATIC">
                                        <v @tap.native="checkCanModify" class="dv5 age" v-if="!canMultiHelpSell || multiHelpSellType === MULTI_SELL.shareSell">
                                            <text>允许团长任选商品开团</text>
                                            <switch
                                                @change="changeSwitch"
                                                :checked="allowPartGoodsHelpSell"
                                                color="#07C160"
                                                data-path="allowPartGoodsHelpSell"
                                                :disabled="!canModify"
                                                style="scale: 0.88"
                                            ></switch>
                                        </v>
                                        <v class="dv5 age">
                                            <text>允许展示帮卖团长排行</text>
                                            <switch
                                                @change="changeSwitch"
                                                :checked="isShowHelpSellRank"
                                                color="#07C160"
                                                data-path="isShowHelpSellRank"
                                                style="scale: 0.88"
                                            ></switch>
                                        </v>
                                    </block>
                                </block>
                                <v class="dut" v-else>
                                    <text>结款方式</text>
                                    <text class="cyy">供货团长设置{{ isDelayCommission ? '手动发放' : '实时结款' }}</text>
                                </v>
                                <v class="dwb" v-if="!promise.isEmpty(helpSellPromiseEditInfo)">
                                    <v class="dd-" style="display: flex; align-items: center">
                                        <v class="dwk">
                                            <v class="dwc">帮卖承诺</v>
                                            <v class="dwd">设置帮卖承诺可提高帮卖团长开团意愿，若未履行承诺，可能会影响帮卖团长开团积极性</v>
                                        </v>
                                        <v class="dwl">
                                            <switch checked disabled @tap="removeHelpSellEditInfo" color="#07C160" style="scale: 0.88; margin-right: -16rpx"></switch>
                                        </v>
                                    </v>
                                    <v class="dwe dwm">
                                        <v class="dwk">
                                            <v class="dwf">
                                                <v class="dwg"></v>
                                                <v class="b26">发货时间</v>
                                            </v>
                                            <v class="dwh">用户下单后在对应时间内上传物流单号</v>
                                            <v class="dwi">
                                                <v
                                                    @tap.native.stop.prevent="handlePromiseSelect($event, { path: 'deliveryTimeType', type: item.type })"
                                                    :class="'dwj ' + (helpSellPromiseEditInfo.deliveryTimeType === item.type ? 'lz' : '')"
                                                    data-path="deliveryTimeType"
                                                    :data-type="item.type"
                                                    v-for="(item, index) in deliveryTimeList"
                                                    :key="index"
                                                >
                                                    {{ item.label }}
                                                </v>
                                            </v>
                                        </v>
                                        <v @tap.native="checkPromiseTemplate" class="dwl">
                                            <switch
                                                disabled
                                                @change="handlePromiseSelect"
                                                :checked="helpSellPromiseEditInfo.deliverySelected"
                                                color="#07C160"
                                                data-path="deliveryTimeType"
                                                style="scale: 0.88; margin-right: -16rpx"
                                            ></switch>
                                        </v>
                                    </v>
                                    <v class="dwe dwn">
                                        <v class="dwk">
                                            <v class="dwf">
                                                <v class="dwg"></v>
                                                <v class="b26">售后处理时间</v>
                                            </v>
                                            <v class="dwh">
                                                帮卖团长同意退款后对应时间内操作
                                                <v></v>
                                                (同意、拒绝均为操作)
                                            </v>
                                            <v class="dwi">
                                                <v
                                                    @tap.native.stop.prevent="handlePromiseSelect($event, { path: 'afterSaleManagerTimeType', type: item.type })"
                                                    :class="'dwj ' + (helpSellPromiseEditInfo.afterSaleManagerTimeType === item.type ? 'lz' : '')"
                                                    data-path="afterSaleManagerTimeType"
                                                    :data-type="item.type"
                                                    v-for="(item, index) in afterSaleTimeList"
                                                    :key="index"
                                                >
                                                    {{ item.label }}
                                                </v>
                                            </v>
                                        </v>
                                        <v @tap.native="checkPromiseTemplate" class="dwl">
                                            <switch
                                                disabled
                                                @change="handlePromiseSelect"
                                                :checked="helpSellPromiseEditInfo.afterSaleSelected"
                                                color="#07C160"
                                                data-path="afterSaleManagerTimeType"
                                                style="scale: 0.88; margin-right: -16rpx"
                                            ></switch>
                                        </v>
                                    </v>
                                </v>
                                <v class="dwo">
                                    <v class="dwp dwq">帮卖说明</v>
                                    <v class="dws">
                                        <v class="blb">设置以下帮卖承诺可提高帮卖团长开团量</v>
                                        <v class="cdl">
                                            <v
                                                @tap.native.stop.prevent="handleAddIntroduce($event, { index })"
                                                class="lj"
                                                :data-index="index"
                                                v-for="(item, index) in HELP_SELL_PROMISE"
                                                :key="index"
                                            >
                                                {{ item }}
                                            </v>
                                        </v>
                                    </v>
                                    <v class="dwr">
                                        <textarea
                                            @blur="handlerTextareaChange"
                                            @confirm="handlerTextareaChange"
                                            @input="handlerTextareaInput"
                                            class="dei"
                                            cursorSpacing="40"
                                            maxlength="100"
                                            placeholder="请输入想告诉帮卖团长的信息（如：水果破损包赔）"
                                            placeholderStyle="color: #9C9C9C"
                                            :value="supplyTips"
                                        ></textarea>
                                    </v>
                                </v>
                            </v>
                        </block>
                    </v>
                </block>
                <v class="ha">
                    <v class="c9h">
                        <v class="dwu"></v>
                        <v @tap.native="cancelDistribution" class="btn u6">取消帮卖</v>
                        <v class="dwu"></v>
                        <v @tap.native="confirmDistribution" class="btn lm">确认设置</v>
                        <v class="dwu"></v>
                    </v>
                    <t></t>
                </v>
                <t></t>
            </v>
            <lq
                @cancel="hideBatchSetDialog"
                @confirm="batchSetRate"
                :maxCommissionRate="maxCommissionRate"
                :needSetMultiRate="canMultiHelpSell && activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                :noLimitCommissionGoods="noLimitCommissionGoods"
                v-if="showBatchSetDialog"
            ></lq>
            <lr @cancel="hideBatchSetCostPriceDialog" @confirm="batchBatchSetCostPrice" v-if="showBatchSetCostPriceDialog"></lr>
            <an id="_wxModal"></an>
            <i customWXContentSlot highlightBtn overDialog wxModal id="customPriceLimitDialog">
                <v class="dwv">由你控制团购最低价格，帮卖团长售卖价格将高于你设置的最低价，便于控制售价。</v>
            </i>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/y');
var i = require('../../../@babel/runtime/a');
var a = require('../../../@babel/runtime/w');
var t = require('../../../c');
var s = require('../../$/a5');
var o = require('../../$/e2');
var l = require('../../c');
var r = require('../../$/fl');
var n = require('../../$/fv');
var c = ['unique', 'skuList'];
var m = /^\d+(\.\d{0,})?$/;
var u = (0, t.u)('wx/31ea');
function p(e) {
    return e ? +(e / 1000).toFixed(l.aE) : 0;
}
(0, s.p)({
    pageProperties: l.aG,
    data: {
        HANDLE_DELIVERED_COMMISSION: l.aH,
        SELECTED_COMMISSION_SETTING: l.aI,
        MULTI_HELP_SELL_COMMISSION_SETTING: l.aJ,
        HELP_SELL_PROMISE: l.aK,
        ACTIVITY_TYPE: t.cm,
        activiTabIndex: 0,
        showBatchSetDialog: false,
        showBatchSetCostPriceDialog: false,
        allGoodsEnableMaxPriceYuan: 1 / 0,
        allGoodsEnableMinPriceYuan: 0,
        goodsList: [],
        goodsMap: {},
        searchKeyword: '',
        searchResultEmpty: false,
        hasMore: false,
        loading: false,
        distributionInfo: {},
        isDelayCommission: 0,
        supplyTips: '',
        showTab: true,
        isSupplyChain: false,
        isNewSettleChain: false,
        title: '复制帮卖设置',
        ActivityStatus: t.M,
        canModify: true,
        canShowFreePricingEntry: true,
        maxCommissionRate: l.aD,
        informType: t.gU.INFORM_ALL,
        commissionTypeOptions: l.aI,
        collectionActivityNo: '',
        PART_HELP_SELL_TYPE: l.az,
        type: l.az.ALL,
        helpSellUserDesignatedMap: {},
        DISTRIBUTION: l.aL,
        allowPartGoodsHelpSell: false,
        canMultiHelpSell: false,
        multiHelpSellType: l.aM.unset,
        MULTI_SELL: l.aM,
        isShowHelpSellRank: true,
        isMultiHelpSell: false,
        enableCustomPriceLimit: false,
        helpSellPromiseEditInfo: null,
        deliveryTimeList: [
            {
                type: l.aN.DAY,
                label: '24小时'
            },
            {
                type: l.aN.TWO_DAY,
                label: '48小时'
            },
            {
                type: l.aN.THREE_DAY,
                label: '72小时'
            },
            {
                type: l.aN.WEEK,
                label: '7天内'
            }
        ],
        afterSaleTimeList: [
            {
                type: l.aO.DAY,
                label: '24小时'
            },
            {
                type: l.aO.TWO_DAY,
                label: '48小时'
            },
            {
                type: l.aO.THREE_DAY,
                label: '72小时'
            }
        ],
        guideImgList: [
            {
                url: (0, t.u)('wx/db4a'),
                top: 654,
                height: 802
            },
            {
                url: (0, t.u)('wx/8919'),
                bottom: 168,
                height: 762
            },
            {
                url: (0, t.u)('wx/b61f'),
                top: 176,
                height: 478
            }
        ],
        userInfo: {},
        currentUserInfo: {},
        isFirstCanCopyShare: false,
        canSetMultiHelpSell: false,
        isExpressOnly: false
    },
    checkPromiseTemplate() {
        this.$showToast({
            title: '承诺时间可在[服务承诺]功能内进行设置'
        });
        return true;
    },
    onLoad() {
        var that = this;
        var i = this;
        this.loadIndex = 0;
        t.J.listen(
            113,
            (0, t._)(function (e) {
                var a = false;
                var s = false;
                var {
                    list: n = [],
                    supplyTips: c = '',
                    distributionInfo: h,
                    distributionType: d,
                    activityType: y,
                    isModify: S,
                    collectionActivityNo: g,
                    isDesignateHelpSellUser: T,
                    isSupplyChain: M,
                    isNewSettleChain: C,
                    status: f,
                    isDelayCommission: P,
                    commissionConfigType: v,
                    helpSellUserDesignatedMap: I,
                    allowPartGoodsHelpSell: E,
                    isShowHelpSellRank: L,
                    canMultiHelpSell: R,
                    maxCommissionRate: D,
                    canShowFreePricingEntry: x,
                    multiLevelHelpSellInfoMap: N,
                    multiHelpSellType: w,
                    showLastHelpSellSet: G,
                    copyMyChain: H,
                    expressList: b,
                    informType: _ = t.gU.INFORM_ALL,
                    preDistribution: O,
                    helpSellPromiseEditInfo: Y
                } = (0, t.dB)(e || {});
                (0, t.c5)(i, 'staticData.preDistribution', O);
                (0, l.a7)().setDistributionType(d);
                n.sort((e, i) => {
                    var a = e.goodsGroupPurchase ? 1 : 0;
                    return (i.goodsGroupPurchase ? 1 : 0) - a;
                });
                var B = 0;
                var A = 1 / 0;
                var k = false;
                var U = true;
                var K = (n || []).map((e) => {
                    var {
                        galleryUrl: o = [],
                        supplyGoodsConfig: r = {},
                        unique: n,
                        priceInYuan: c,
                        skuList: d,
                        _goodsId: S,
                        goodsId: g,
                        goodsMaterialType: T,
                        scCommissionLimitStatus: M,
                        supplierRestrict: C = {}
                    } = e;
                    U = U && !M && !C.isCommissionRestrict;
                    if (T === l.h.SYNCHRONIZE) {
                        s = true;
                    }
                    e.goodsImg = (o[0] && o[0].url) || u;
                    var f = (e.skuList || []).some((e) => {
                        var { priceInYuan: i, groupPrice: a } = e;
                        return +i < l.aR || !!(a && +a < 100 * l.aR) || void 0;
                    });
                    var P = '';
                    var v = '';
                    var I = e.commissionCostPriceYuan;
                    var E = '';
                    var L = '';
                    if (Object.prototype.hasOwnProperty.call(h || {}, n)) {
                        var { commissionRate: R, multiCommissionRate: D } = h[n];
                        E = P = p(R);
                        L = v = p(D);
                        Object.assign(h[n], {
                            commissionRate: R,
                            multiCommissionRate: D
                        });
                    } else {
                        var { commissionRate: x, recMultiLevelCommissionRate: w } = r || {};
                        h[n] = {};
                        m.test(x) ? ((h[n].commissionRate = x), (E = P = p(x))) : (h[n].commissionRate = 0);
                        m.test(w) ? ((h[n].multiCommissionRate = w), (L = v = p(w))) : (h[n].multiCommissionRate = 0);
                    }
                    if (f) {
                        P = 0;
                        v = 0;
                        I = c;
                        h[n] = {
                            commissionRate: 0,
                            multiCommissionRate: 0
                        };
                        E = 0;
                        L = 0;
                    }
                    var G = [];
                    var H = [];
                    (d || []).forEach((e) => {
                        G.push(Number(e.priceInYuan));
                        if (e.groupPrice) {
                            H.push(e.groupPrice);
                        }
                        if (e.commissionLimitMinPrice) {
                            k = true;
                        }
                    });
                    var b = Math.min(...G);
                    var _ = Math.max(...G);
                    var O = i.getEmptyPrice(P, t.N.price((P || 0) * b, 100));
                    var Y = i.getEmptyPrice(v, t.N.price((v || 0) * O, 100));
                    var K = i.getEmptyPrice(P, t.N.price((P || 0) * _, 100));
                    var F = i.getEmptyPrice(v, t.N.price((v || 0) * K, 100));
                    e.minPriceInYuan = String(b);
                    e.maxPriceInYuan = String(_);
                    if (H.length > 0) {
                        a = true;
                        e.minGroupBuyPriceInYuan = t.N.price(Math.min(...H), 100);
                        e.maxGroupBuyPriceInYuan = t.N.price(Math.max(...H), 100);
                        e.minGroupBuySalary = t.N.price((P || 0) * e.minGroupBuyPriceInYuan, 100);
                        e.multiMinGroupBuySalary = t.N.price((v || 0) * e.minGroupBuySalary, 100);
                        e.maxGroupBuySalary = t.N.price((P || 0) * e.maxGroupBuyPriceInYuan, 100);
                        e.multiMaxGroupBuySalary = t.N.price((v || 0) * e.maxGroupBuySalary, 100);
                    }
                    if (y === t.cm.DISTRIBUTION_HELPER) {
                        var q = ((N || {})[g || S || ''] || {}).commissionRate;
                        var V = (v = p(q));
                        (0, t.c5)(h, n + '.commissionRate', q || 0);
                        e.showRate = V;
                        e.commissionRate = v;
                        e.minSecondYuan = O;
                        e.maxSecondYuan = K;
                        e.minFmtPrice = Number(O);
                        e.maxFmtPrice = Number(K);
                        e.minSalary = i.getEmptyPrice(O, t.N.price(Number(O) * (v || 0), 100));
                        e.maxSalary = i.getEmptyPrice(K, t.N.price(Number(K) * (v || 0), 100));
                        e.displayMinSecondYuan = Math.min(e.minSecondYuan, e.goodsGroupPurchase ? e.minGroupBuySalary : Number.MAX_VALUE);
                        e.displayMaxSecondYuan = Math.max(e.maxSecondYuan, e.goodsGroupPurchase ? e.maxGroupBuySalary : 0);
                        e.minGroupBuySalary = t.N.price(Number(e.minGroupBuySalary) * (v || 0), 100);
                        e.maxGroupBuySalary = t.N.price(Number(e.maxGroupBuySalary) * (v || 0), 100);
                        e.minSalary = Math.min(e.minSalary, e.goodsGroupPurchase ? e.minGroupBuySalary : Number.MAX_VALUE);
                        e.maxSalary = Math.max(e.maxSalary, e.goodsGroupPurchase ? e.maxGroupBuySalary : 0);
                        e.showSelfSalary =
                            e.minSalary === e.maxSalary
                                ? Math.round(100 * (e.displayMinSecondYuan - e.minSalary)) / 100
                                : Math.round(100 * (e.displayMinSecondYuan - e.minSalary)) / 100 + '-' + Math.round(100 * (e.displayMaxSecondYuan - e.maxSalary)) / 100;
                    } else {
                        e.commissionRate = P;
                        e.multiCommissionRate = v;
                        e.commissionCostPriceYuan = I;
                        e.canDistribute = !f;
                        e.showRate = E;
                        e.multiShowRate = L;
                        A = Math.max(b, A);
                        B = Math.min(_, B);
                        e.minFmtPrice = b;
                        e.maxFmtPrice = _;
                        e.minSalary = O;
                        e.maxSalary = K;
                        e.multiMinSalary = Y;
                        e.multiMaxSalary = F;
                        e.disabled = f;
                    }
                    return e;
                });
                var F = b.filter((e) => e.expressStatus === o.E.VALID);
                var q = 1 === F.length && F[0].expressType === t.bE.express;
                var V = v === r.C.FREE_PRICING && d === l.aL.COPY_STATIC ? 1 : 0;
                k = k && d === l.aL.COPY_STATIC && y !== t.cm.DISTRIBUTION_HELPER && 1 === V;
                var $ = !S || f === t.M.PREVIEW;
                var { deliveryTimeType: J = l.aN.NONE, afterSaleManagerTimeType: j = l.aO.NONE } = Y || {};
                var z = {
                    activiTabIndex: V,
                    searchKeyword: '',
                    distributionInfo: h,
                    isExpressOnly: q,
                    multiHelpSellType: i.getDefaultMultiHelpSellType({
                        canMultiHelpSell: R,
                        isExpressOnly: q,
                        multiHelpSellType: w
                    }),
                    supplyTips: c,
                    isSupplyChain: M,
                    isNewSettleChain: C,
                    distributionType: d,
                    activityType: y,
                    ACTIVITY_TYPE: t.cm,
                    status: f,
                    isDelayCommission: +P,
                    title: d === l.aL.DIRECT_STATIC ? '分享帮卖设置' : i.title,
                    canModify: $,
                    collectionActivityNo: g,
                    type: l.aQ.ALL === T ? l.az.ALL : l.az.PART,
                    helpSellUserDesignatedMap: I,
                    allowPartGoodsHelpSell: E,
                    isShowHelpSellRank: L,
                    canMultiHelpSell: R,
                    noLimitCommissionGoods: U,
                    allGoodsEnableMaxPriceYuan: A,
                    allGoodsEnableMinPriceYuan: B,
                    maxCommissionRate: D,
                    canShowFreePricingEntry: x,
                    hasGroupBuyGoods: a,
                    hasSynchronizeGoods: s,
                    copyMyChain: H,
                    informType: _,
                    enableCustomPriceLimit: k,
                    helpSellPromiseEditInfo: {
                        deliveryTimeType: J,
                        deliverySelected: J !== l.aN.NONE,
                        afterSaleManagerTimeType: j,
                        afterSaleSelected: j !== l.aO.NONE
                    }
                };
                if (d === l.aL.COPY_STATIC && y !== t.cm.DISTRIBUTION_HELPER) {
                    var {
                        currentUserInfo: { isFirstCanCopyShare: Q, canMultiCopyHelpSell: W }
                    } = i;
                    z.isFirstCanCopyShare = Q;
                    z.canSetMultiHelpSell = Q || (W && q);
                }
                y === t.cm.DISTRIBUTION_HELPER
                    ? ((z.isMultiHelpSell = true), (z.maxCommissionRate = 100))
                    : D ||
                      (0, l.V)().then((e) => {
                          i.setData({
                              maxCommissionRate: e
                          });
                      });
                i._initGoodsStore(K);
                Object.assign(z, i._getGoodsViewData());
                i.setData(z);
                return (0, t.d)(
                    function () {
                        if (d !== l.aL.COPY_STATIC || y !== t.cm.DISTRIBUTION_HELPER) {
                            return (0, t.a8)(
                                i.queryLastSetConfig({
                                    showLastHelpSellSet: G,
                                    distributionType: d,
                                    activityType: y
                                })
                            );
                        }
                    },
                    function () {
                        i._changeCommissionTypeOptions();
                    }
                );
            })
        );
        t.J.listen(154, function () {
            that.onPartHelpSellInfoChange(...arguments);
        });
    },
    onUnload() {
        t.J.cancel(113);
        t.J.cancel(154);
        if (this.cancelSetSkuToCreateActivityV2) {
            this.cancelSetSkuToCreateActivityV2();
        }
    },
    getEmptyPrice: (e, i) => ('' === e ? '' : i),
    setGoodsRate(e, i) {
        var { paramRate: a, rate: s, isMulti: o } = i;
        var { activityType: l } = this;
        l === t.cm.DISTRIBUTION_HELPER
            ? ((e.minSalary = this.getEmptyPrice(a, t.N.price(e.displayMinSecondYuan * a, 100))), (e.maxSalary = this.getEmptyPrice(a, t.N.price(e.displayMaxSecondYuan * a, 100))))
            : o
            ? ((e.multiMinGroupBuySalary = this.getEmptyPrice(a, t.N.price(a * e.minGroupBuySalary, 100))),
              (e.multiMaxGroupBuySalary = this.getEmptyPrice(a, t.N.price(a * e.maxGroupBuySalary, 100))),
              (e.multiMinSalary = this.getEmptyPrice(a, t.N.price(a * e.minSalary, 100))),
              (e.multiMaxSalary = this.getEmptyPrice(a, t.N.price(a * e.maxSalary, 100))))
            : ((e.minGroupBuySalary = this.getEmptyPrice(a, t.N.price(a * e.minGroupBuyPriceInYuan, 100))),
              (e.maxGroupBuySalary = this.getEmptyPrice(a, t.N.price(a * e.maxGroupBuyPriceInYuan, 100))),
              (e.minSalary = this.getEmptyPrice(a, t.N.price(a * e.minFmtPrice, 100))),
              (e.maxSalary = this.getEmptyPrice(a, t.N.price(a * e.maxFmtPrice, 100))),
              (e.multiMinGroupBuySalary = this.getEmptyPrice(a, t.N.price(e.multiCommissionRate * e.minGroupBuySalary, 100))),
              (e.multiMaxGroupBuySalary = this.getEmptyPrice(a, t.N.price(e.multiCommissionRate * e.maxGroupBuySalary, 100))),
              (e.multiMinSalary = this.getEmptyPrice(a, t.N.price(e.multiCommissionRate * e.minSalary, 100))),
              (e.multiMaxSalary = this.getEmptyPrice(a, t.N.price(e.multiCommissionRate * e.maxSalary, 100))));
        e.showSelfSalary =
            e.minSalary === e.maxSalary
                ? Math.round(100 * (e.displayMinSecondYuan - e.minSalary)) / 100
                : Math.round(100 * (e.displayMinSecondYuan - e.minSalary)) / 100 + '-' + Math.round(100 * (e.displayMaxSecondYuan - e.maxSalary)) / 100;
        o ? ((e.multiCommissionRate = a), (e.multiShowRate = s)) : ((e.commissionRate = a), (e.showRate = s));
    },
    _initGoodsStore(e) {
        this.goodsMap = e.reduce((e, i) => ((e[i.unique] = i), e), {});
        this.goodsKeys = e.map((e) => e.unique);
        this.viewKeys = this.goodsKeys;
        this.searchKey = '';
        this.loadIndex = 0;
    },
    _filterGoodsKeys(e) {
        var { goodsMap: i } = this;
        var a = this.goodsKeys || [];
        return e ? a.filter((a) => ((i[a] || {}).goodsName || '').toLowerCase().indexOf(e) > -1) : a;
    },
    _getGoodsViewData() {
        for (
            var e = this.viewKeys || [],
                { goodsMap: i } = this,
                a = e.length < l.aP,
                t = a ? e.length : Math.min(10, e.length),
                s = {
                    goodsList: e.slice(0, t),
                    searchResultEmpty: !!this.searchKey && !e.length,
                    hasMore: !a && t < e.length,
                    loading: false
                },
                o = 0;
            o < t;
            o++
        ) {
            var r = e[o];
            s['goodsMap.' + r] = i[r];
        }
        this.loadIndex = t;
        return s;
    },
    handleSearchGoods(e) {
        var { value: i = '' } = e.detail || {};
        var t = (i || '').trim();
        var s = t.toLowerCase();
        s !== this.searchKey
            ? ((this.searchKey = s),
              (this.viewKeys = this._filterGoodsKeys(s)),
              this.setData(
                  a(
                      {
                          searchKeyword: t
                      },
                      this._getGoodsViewData()
                  )
              ))
            : this.setData({
                  searchKeyword: t
              });
    },
    clearGoodsSearch(e) {
        this.searchKey = '';
        this.viewKeys = this.goodsKeys;
        this.setData(
            a(
                {
                    searchKeyword: ''
                },
                this._getGoodsViewData()
            ),
            e
        );
    },
    loadGoodsUntil(e, i) {
        var a = this.viewKeys || [];
        var t = Math.min(e, this.loadIndex + 10 - 1, a.length - 1);
        if (t < this.loadIndex) {
            if (i) {
                i();
            }
        } else {
            for (var { goodsMap: s } = this, o = {}, l = this.loadIndex; l <= t; l++) {
                var r = a[l];
                o['goodsList[' + l + ']'] = r;
                o['goodsMap.' + r] = s[r];
            }
            o.hasMore = t + 1 < a.length;
            this.setData(o, () => {
                this.loadIndex = t + 1;
                t < e ? this.loadGoodsUntil(e, i) : i && i();
            });
        }
    },
    genNextPageData() {
        for (
            var e = this.viewKeys || [],
                { goodsMap: i } = this,
                a = Math.min(this.loadIndex + 10, e.length),
                t = {
                    hasMore: a < e.length
                },
                s = this.loadIndex;
            s < a;
            s++
        ) {
            var o = e[s];
            t['goodsList[' + s + ']'] = o;
            t['goodsMap.' + o] = i[o];
        }
        this.loadIndex = a;
        return t;
    },
    refreshCurData() {
        for (var e = {}, { goodsMap: i } = this, a = 0; a < this.loadIndex; a++) {
            var t = this.viewKeys[a];
            e['goodsMap.' + t] = i[t];
        }
        return e;
    },
    loadMoreGoodsList: (0, t._)(function () {
        var that = this;
        return (0, t.G)(
            (0, t.o)(
                function () {
                    that.setData({
                        loading: true
                    });
                    return (0, t.f)(that.$setDataAsync(that.genNextPageData()), function () {
                        that.setData({
                            loading: false
                        });
                    });
                },
                function (e) {
                    (0, t.aJ)({
                        e: e,
                        msg: 'loadMoreGoodsList error'
                    });
                }
            )
        );
    }),
    checkIsLimitPriceOrCommission() {
        var { isSupplyChain: e, isNewSettleChain: i } = this;
        if (!e && !i) {
            return false;
        }
        var { goodsMap: a } = this;
        return (this.goodsKeys || []).some((e) => this.checkIsLimitPriceOrCommissionByItem(a[e]));
    },
    checkIsLimitPriceOrCommissionByItem: (e) =>
        (e.supplierRestrict && (e.supplierRestrict.isCommissionRestrict || e.supplierRestrict.isPriceRestrict)) ||
        e.scCommissionLimitStatus ||
        e.skuList.some((e) => e.scPriceLimitStatus),
    checkCanCustomCommission() {
        var { canMultiHelpSell: e, canShowFreePricingEntry: i } = this;
        return !e && i && !this.checkIsLimitPriceOrCommission();
    },
    queryLastSetConfig: (0, t._)(function (e) {
        var { distributionType: i, activityType: s, showLastHelpSellSet: o } = e;
        var that = this;
        var m = (0, l.a7)();
        if (o) {
            return (0, t.f)(
                that
                    .$baseRequest(
                        a(
                            a({}, l.aU),
                            {},
                            {
                                data: {
                                    query_supply_copy_config: i === l.aL.COPY_STATIC,
                                    query_supply_share_config: i === l.aL.DIRECT_STATIC
                                }
                            }
                        )
                    )
                    .catch(t.e),
                function (e) {
                    e = e || {};
                    var { lastSupplyCopyConfig: o, lastSupplyShareConfig: u } = e.result || {};
                    return (function () {
                        if ((i === l.aL.COPY_STATIC && o) || (i === l.aL.DIRECT_STATIC && u)) {
                            return (function () {
                                if (i === l.aL.COPY_STATIC) {
                                    var { supplyTypeList: e, allowPartGoodsHelpSell: p, isShowHelpSellRank: h, canMultiHelpSell: d } = o || {};
                                    var y = (0, n.g)({
                                        supplyTypeList: e,
                                        activityType: s
                                    });
                                    var S = y === r.C.FREE_PRICING && i === l.aL.COPY_STATIC ? 1 : 0;
                                    if (1 === S && !that.checkCanCustomCommission()) {
                                        return;
                                    }
                                    return (0, t.f)(that.confirmUseLastSetConfig(), function (e) {
                                        if (e) {
                                            if (1 === S) {
                                                m.setCommissionConfigType(r.C.FREE_PRICING);
                                            }
                                            that.setData(
                                                a(
                                                    {
                                                        allowPartGoodsHelpSell: p,
                                                        isShowHelpSellRank: h,
                                                        canMultiHelpSell: d,
                                                        commissionConfigType: y,
                                                        activiTabIndex: S
                                                    },
                                                    that.handleSetConfig(o)
                                                )
                                            );
                                        }
                                    });
                                }
                                return (0, t.f)(that.confirmUseLastSetConfig(), function (e) {
                                    if (e) {
                                        that.setData(a({}, that.handleSetConfig(u)));
                                    }
                                });
                            })();
                        }
                    })();
                }
            );
        }
    }),
    confirmUseLastSetConfig: (0, t._)(function () {
        return (0, t.f)(
            t.w.showModal({
                title: '是否沿用上次设置？',
                content: '与上次开团的选填项功能设置相同',
                cancelText: '否',
                confirmText: '是',
                confirmColor: '#07C160'
            }),
            function (e) {
                return e.confirm;
            }
        );
    }),
    handleSetConfig(e) {
        if (void 0 === e) {
            e = {};
        }
        var { isDesignateHelpSellUser: i, isDelayCommission: a, designateHelpSellUserNoList: t } = e;
        return {
            helpSellUserDesignatedMap: (t || []).reduce((e, i) => ((e[i] = l.aA.selected), e), {}),
            type: l.aQ.ALL === i ? l.az.ALL : l.az.PART,
            isDelayCommission: a,
            isDesignateHelpSellUser: i
        };
    },
    handleClickTap(e) {
        var { activiTabIndex: i, hasGroupBuyGoods: a } = this;
        var { index: s } = (0, t.g)(e);
        if (i !== +s) {
            a
                ? (0, t.h)({
                      title: '拼团商品不支持自由定价',
                      icon: 'none'
                  })
                : this.setData({
                      activiTabIndex: +s
                  });
        }
    },
    handleDeliveredTap(e) {
        var { isDelayCommission: i, canModify: a, activityType: s } = this;
        var o = '';
        s === t.cm.DISTRIBUTION_HELPER ? (o = '结款方式由供货团长设置，不可更改') : a || (o = '已发布的团购不允许修改发放佣金方式');
        if (o) {
            (0, t.h)({
                title: o,
                icon: 'none'
            });
        } else {
            var { index: l } = (0, t.g)(e);
            if (+i !== l) {
                this.setData({
                    isDelayCommission: l
                });
            }
        }
    },
    handleInput(e) {
        var { unique: i } = (0, t.g)(e);
        var a = this.goodsMap[i] || {};
        var { disabled: s } = a;
        var { isMultiHelpSell: o } = this;
        if (s) {
            this.$showToast({
                title: (o ? '佣金' : '团购价') + '低于' + l.aR + '元的商品，暂不支持分佣'
            });
        }
    },
    showBatchSetDialog() {
        var { activiTabIndex: e } = this;
        (this.goodsKeys || []).length
            ? 0 === e
                ? this.setData({
                      showBatchSetDialog: true
                  })
                : this.setData({
                      showBatchSetCostPriceDialog: true
                  })
            : (0, t.h)({
                  title: '暂无商品',
                  icon: 'none'
              });
    },
    batchSetRate(e) {
        var { rate: i = 0, multiRate: a = 0 } = e.detail || {};
        var { canMultiHelpSell: s, activityType: o, noLimitCommissionGoods: l } = this;
        if (l) {
            this._batchSetRate(i, i);
        }
        if (s && o !== t.cm.DISTRIBUTION_HELPER) {
            this._batchSetRate(a, a, true);
        }
        this.setData({
            showBatchSetDialog: false
        });
    },
    hideBatchSetCostPriceDialog() {
        this.setData({
            showBatchSetCostPriceDialog: false
        });
    },
    batchBatchSetCostPrice(e) {
        var { commissionCostPriceYuan: i } = e.detail || {};
        var { allGoodsEnableMaxPriceYuan: t, allGoodsEnableMinPriceYuan: s } = this;
        i - t <= 0 && i - s >= 0
            ? (this.goodsKeys.forEach((e) => {
                  var t = this.goodsMap[e];
                  var { skuList: s, canDistribute: o } = t;
                  t.skuList = s.map((e) => {
                      var t = o
                          ? this.getCostPrice({
                                originPriceYuan: i,
                                skuInfo: e
                            })
                          : '0';
                      return a(
                          a({}, e),
                          {},
                          {
                              commissionCostPriceYuan: t
                          }
                      );
                  });
              }),
              this.setData(
                  a(
                      {
                          showBatchSetCostPriceDialog: false
                      },
                      this.refreshCurData()
                  )
              ))
            : this.$showToast({
                  title: '当前设置供货价高于部分商品团购价，请重新设置'
              });
    },
    handleFixedChange(e) {
        var { distributionInfo: a, maxCommissionRate: s } = this;
        var { isMulti: o, unique: r } = e.currentTarget.dataset;
        var n = this.goodsMap[r];
        if (n) {
            var c = o ? l.aF : s;
            var { minFmtPrice: u, displayMinSecondYuan: h, minSalary: d } = n;
            var { value: y = '' } = e.detail;
            var S = '';
            var g = '';
            var T = '';
            if ((y = y.trim().replace(/(\.)+/g, '.')) && m.test(y)) {
                S = Math.floor((y / 10) * 1000) / 100;
                if ((g = T = p(o ? (y / d) * 100000 : (y / u) * 100000)) > c) {
                    (S = t.N.price(c * u, 100)),
                        (g = c),
                        (T = c),
                        (0, t.h)({
                            title: '佣金比例最高不可超过' + c + '%',
                            icon: 'none'
                        });
                }
            }
            if (o) {
                n.multiMinSalary = Math.min(S, n.minSalary);
                n.multiMaxSalary = Math.min(S, n.maxSalary);
                n.multiCommissionRate = T;
                n.multiShowRate = g;
                (0, t.c5)(a, r + '.multiCommissionRate', +(1000 * T).toFixed(0));
            } else {
                n.minSalary = S;
                n.maxSalary = S;
                n.commissionRate = T;
                n.showRate = g;
                n.showSelfSalary = Math.round(100 * (h - S)) / 100;
                (0, t.c5)(a, r + '.commissionRate', +(1000 * T).toFixed(0));
                var M = t.N.price(n.multiCommissionRate * S, 100);
                n.multiMinSalary = M;
                n.multiMaxSalary = M;
            }
            this.setData(i(i({}, 'goodsMap.' + r, n), 'distributionInfo', a));
        }
    },
    _batchSetRate(e, i, s, o) {
        if (void 0 === s) {
            s = false;
        }
        var { distributionInfo: r, goodsMap: n } = this;
        (o ? o.map((e) => n[e]).filter(Boolean) : (this.goodsKeys || []).map((e) => n[e])).forEach((a) => {
            a.minFmtPrice < l.aR ||
                (this.setGoodsRate(a, {
                    paramRate: i,
                    rate: e,
                    isMulti: s
                }),
                (0, t.c5)(r, a.unique + '.' + (s ? 'multiCommissionRate' : 'commissionRate'), +(1000 * i).toFixed(0)));
        });
        this.setData(
            a(
                {
                    distributionInfo: r
                },
                this.refreshCurData()
            )
        );
    },
    handlePercentChange(e) {
        var { isMulti: i, unique: a, value: s } = (0, t.g)(e);
        var { maxCommissionRate: o } = this;
        var r = i ? l.aF : o;
        var n = '';
        var c = '';
        if ((s = s.trim().replace(/(\.)+/g, '.')) && m.test(s)) {
            var u = s.split('');
            if (u.includes('.')) {
                var p = u.indexOf('.');
                var h = +u.slice(0, p).join('');
                var d = u.slice(p, p + l.aE + 1).join('');
                n = +('' + h + d);
                c = +('' + h + d);
            } else {
                n = +s;
                c = +s;
            }
            if (n > r) {
                n = r;
                c = r;
                (0, t.h)({
                    title: '佣金比例最高不可超过' + r + '%',
                    icon: 'none'
                });
            }
        }
        this._batchSetRate(n, c, i, [a]);
    },
    handleCostPriceChange(e) {
        var { unique: a } = e.currentTarget.dataset;
        var { value: t = '' } = e.detail;
        var s = this.goodsMap[a];
        if (s) {
            var o = (0, l.a7)();
            var { status: r, errMsg: n, value: c } = o.checkCostPrice(t, s);
            if ('error' === r) {
                this.$showToast({
                    title: n,
                    duration: l.a8
                });
            }
            this.setData(i({}, 'goodsMap.' + a + '.skuList[0].commissionCostPriceYuan', c));
        }
    },
    handleCommissionLimitMinPriceChange(e) {
        var { unique: a, value: s = '' } = (0, t.g)(e);
        var o = this.goodsMap[a];
        if (o) {
            var r = (0, l.a7)();
            var { errMsg: n, value: c } = r.checkCommissionLimitMinPrice(s, o);
            if (n) {
                this.$showToast({
                    title: n,
                    duration: l.a8
                });
            }
            this.setData(i({}, 'goodsMap.' + a + '.skuList[0].commissionLimitMinPriceYuan', c));
        }
    },
    getCostPrice(e) {
        var { originPriceYuan: i, skuInfo: a } = e;
        var { priceInYuan: s } = a;
        return Math.min(t.N.price(100 * i, 100), s);
    },
    handleTapPartHelpSell(e) {
        var { collectionActivityNo: i = '', type: a, helpSellUserDesignatedMap: s, copyMyChain: o } = this;
        t.J.trigger(155, {
            map: s
        });
        var l = o ? '' : i;
        (0, t.O)({
            url: t.L.chooseHelpSell,
            params: {
                collection_activity_no: l,
                type: a
            }
        });
    },
    handlerTextareaInput(e) {
        var { value: i } = e.detail;
        (0, t.c5)(this, 'supplyTips', i);
    },
    handlerTextareaChange(e) {
        var { value: i } = e.detail;
        this.setData({
            supplyTips: i
        });
    },
    cancelDistribution: (0, t._)(function () {
        var { activityType: e, canModify: i, informType: a, canMultiHelpSell: s, multiHelpSellType: o } = this;
        if (i || e === t.cm.NORMAL || (0, t.k)(this.staticData, 'preDistribution') === l.aL.UNSET) {
            return s && e === t.cm.DISTRIBUTION_HELPER && o === l.aM.copySell
                ? (0, t.h)({
                      title: '复制复制帮卖团不能取消帮卖'
                  })
                : (0, t.d)(
                      function () {
                          if (a === t.gU.INFORM_HELPSELLER) {
                              return (0, t.a8)(
                                  (0, t.aj)({
                                      title: '非帮卖团的开团通知默认推送给全部订阅用户，可前往团购设置修改',
                                      duration: 2500
                                  })
                              );
                          }
                      },
                      function () {
                          t.J.trigger(115);
                          (0, t.dy)();
                      }
                  );
        }
        (0, t.h)({
            title: '已发布的帮卖团不能取消帮卖',
            icon: 'none'
        });
    }),
    goToKnownHelpSell() {
        (0, t.T)({
            pageName: 'ktt_help_sell',
            params: {
                is_share: 1 === this.distributionType ? '' : 'true'
            }
        });
    },
    hideBatchSetDialog() {
        this.setData({
            showBatchSetDialog: false
        });
    },
    onPartHelpSellInfoChange(e) {
        var { type: i = l.az.ALL, helpSellUserDesignatedMap: a = {} } = e;
        this.setData({
            type: i,
            helpSellUserDesignatedMap: a
        });
    },
    getShowGoodsName(e) {
        if (void 0 === e) {
            e = '';
        }
        var i = e.length;
        return i <= 9 ? e : (0, t.eK)(e, 4) + '...' + e.slice((0, t.eK)(e, i - 4).length);
    },
    scrollToGoodsCard(e) {
        var i = (this.viewKeys || []).indexOf(e);
        var a = () => {
            (0, t.gi)(this, '#goods-' + e, {
                skipNavBar: true
            });
        };
        -1 === i && this.searchKey ? this.clearGoodsSearch(() => this.scrollToGoodsCard(e)) : i > -1 && i >= this.loadIndex ? this.loadGoodsUntil(i, a) : a();
    },
    confirmDistribution() {
        var that = this;
        var s = (this.goodsKeys || []).map((e) => this.goodsMap[e]);
        var {
            activityType: o,
            distributionType: n,
            distributionInfo: u,
            supplyTips: p,
            type: h,
            isDelayCommission: d,
            helpSellUserDesignatedMap: y,
            allowPartGoodsHelpSell: S,
            activiTabIndex: g,
            isShowHelpSellRank: T,
            canMultiHelpSell: M,
            isMultiHelpSell: C,
            multiHelpSellType: f,
            helpSellPromiseEditInfo: P
        } = this;
        var v = this.enableCustomPriceLimit && 1 === g;
        if (0 === g) {
            var I = false;
            var E = (s || []).filter((e) => ((I = I || e.commissionRate > 50), !m.test(e.commissionRate)));
            if (E.length) {
                var { goodsName: L, unique: R } = E[0] || {};
                var D = this.getShowGoodsName(L);
                this.scrollToGoodsCard(R);
                return void (0, t.h)({
                    title: D + '商品请设置佣金',
                    icon: 'none'
                });
            }
        } else {
            for (
                var x,
                    N = function () {
                        var { goodsName: e, skuList: a, canDistribute: o, unique: r } = s[w];
                        var n = that.getShowGoodsName(e);
                        var c = new t.bN({
                            errorPrefix: n + '商品'
                        });
                        a.forEach((e) => {
                            var { commissionCostPriceYuan: i, commissionLimitMinPriceYuan: a } = e;
                            c.add('equalValue', !i || (o && !+i), true, '请设置供货价');
                            if (a) {
                                (0, l.a5)(c, a, i);
                            }
                        });
                        var m = c.validate();
                        if (m) {
                            return {
                                v:
                                    (that.scrollToGoodsCard(r),
                                    that.$showToast({
                                        title: m
                                    }))
                            };
                        }
                    },
                    w = 0,
                    G = (s || []).length;
                w < G;
                w++
            ) {
                if ((x = N())) {
                    return x.v;
                }
            }
        }
        var H = {};
        if (C) {
            var b = {};
            (s || []).forEach((e) => {
                var { unique: i, goodsId: s, _goodsId: o } = e;
                var l = s || o;
                b[l] = a(
                    a({}, b[l] || {}),
                    {},
                    {
                        commissionRate: (0, t.k)(u, i + '.commissionRate') || 0
                    }
                );
            });
            H = {
                multiLevelHelpSellInfoMap: b,
                isDelayCommission: d,
                supplyTips: p
            };
        } else {
            M ||
                Object.keys(u).forEach((e) => {
                    delete u[e].multiCommissionRate;
                });
            var _ = (0, l.a7)();
            var O = 0 === g ? r.C.COMMISSION_RATE : r.C.FREE_PRICING;
            H = {
                isDelayCommission: d,
                distributionInfo: u,
                goodsList:
                    0 !== g
                        ? s.map((i) => {
                              var { unique: t, skuList: s } = i;
                              var o = e(i, c);
                              return a(
                                  a({}, o),
                                  {},
                                  {
                                      unique: t,
                                      skuList: (0, l.F)(
                                          s.map((e) =>
                                              a(
                                                  a({}, e),
                                                  {},
                                                  {
                                                      commissionLimitMinPriceYuan: v ? e.commissionLimitMinPriceYuan : void 0
                                                  }
                                              )
                                          )
                                      )
                                  }
                              );
                          })
                        : [],
                supplyTips: p,
                isDesignateHelpSellUser: l.aQ[h],
                helpSellUserDesignatedMap: y,
                allowPartGoodsHelpSell: S,
                isShowHelpSellRank: T,
                canMultiHelpSell: M,
                commissionConfigType: O,
                multiHelpSellType: f
            };
            if (n === l.aL.COPY_STATIC && o !== t.cm.DISTRIBUTION_HELPER && P) {
                var { deliveryTimeType: Y, afterSaleManagerTimeType: B } = P;
                H.helpSellPromiseEditInfo = {
                    deliveryTimeType: Y,
                    afterSaleManagerTimeType: B
                };
            }
            _.setCommissionConfigType(O);
        }
        if (M && f === l.aM.copySell) {
            Object.assign(H, {
                allowPartGoodsHelpSell: false,
                isDesignateHelpSellUser: l.aQ.ALL,
                helpSellUserDesignatedMap: {}
            });
        }
        t.J.trigger(114, H);
        (0, t.dy)();
    },
    changeSwitch(e) {
        var { path: a, value: s } = (0, t.g)(e);
        this.setData(i({}, a, s));
    },
    getDefaultMultiHelpSellType(e) {
        var { canMultiHelpSell: i = this.canMultiHelpSell, isExpressOnly: a = this.isExpressOnly, multiHelpSellType: t = this.multiHelpSellType } = e;
        return i ? (t !== l.aM.unset && t ? t : a && this.currentUserInfo.canMultiCopyHelpSell ? l.aM.copySell : l.aM.shareSell) : l.aM.unset;
    },
    changeSecondShareSellSwitch(e) {
        var { value: i } = e.detail || {};
        var { activiTabIndex: a, canModify: t, multiHelpSellType: s, isFirstCanCopyShare: o } = this;
        var r = o
            ? this.getDefaultMultiHelpSellType({
                  canMultiHelpSell: i
              })
            : l.aM.copySell;
        var n = i ? r : s;
        if (t) {
            this.setData({
                canMultiHelpSell: i,
                activiTabIndex: i ? 0 : a,
                multiHelpSellType: n
            });
            this._changeCommissionTypeOptions();
        }
    },
    _changeCommissionTypeOptions() {
        var { canMultiHelpSell: e } = this;
        var i = l.aI;
        e
            ? (i = l.aJ)
            : this.checkIsLimitPriceOrCommission() &&
              (i = [
                  l.aS,
                  a(
                      a({}, l.aT),
                      {},
                      {
                          disabled: true,
                          disableMsg: '该团购暂不可设置自由定价'
                      }
                  )
              ]);
        this.setData({
            commissionTypeOptions: i
        });
    },
    handleClickCostPrice(e) {
        var { unique: i } = (0, t.g)(e);
        var { enableCustomPriceLimit: a } = this;
        var s = this.goodsMap[i];
        if (s) {
            var { needGoToMulSku: o, skuList: r } = s;
            if (o) {
                t.J.trigger(124, {
                    skuList: (0, l.F)((0, l.a9)(r)),
                    editConfig: {
                        canEditPrice: false,
                        canEditCostPrice: true,
                        showCostPrice: true,
                        canEditLimitMinPrice: a,
                        showLimitMinPrice: a,
                        showPrice: true,
                        showQuantity: false,
                        showImage: false,
                        showBatSetQuantity: false,
                        showBatSetPrice: false
                    },
                    isFrom: true
                });
                if (this.cancelSetSkuToCreateActivityV2) {
                    this.cancelSetSkuToCreateActivityV2();
                }
                this.cancelSetSkuToCreateActivityV2 = t.J.listen(141, (e) => {
                    var { skuList: a } = e;
                    var t = this.goodsMap[i];
                    if (t) {
                        var s = (0, l.D)(a, t);
                        Object.assign(t, s);
                        this.setData(Object.keys(s).reduce((e, a) => ((e['goodsMap.' + i + '.' + a] = s[a]), e), {}));
                    }
                });
                (0, t.O)({
                    url: t.L.addGoodsMultiSpec
                });
            }
        }
    },
    checkCanModify() {
        this.canModify ||
            (0, t.h)({
                title: '已发布的团购不可修改',
                icon: 'none'
            });
    },
    handleAddIntroduce(e) {
        var { index: i } = (0, t.g)(e);
        var { supplyTips: a } = this;
        var s = l.aK[i] || '';
        var o = a.length > 0 ? a + '，' + s : s;
        o.length > 100
            ? (0, t.h)({
                  title: '帮卖说明不能大于100个字',
                  icon: 'none'
              })
            : this.setData({
                  supplyTips: o
              });
    },
    switchMultiHelpSellType(e) {
        var { type: i } = (0, t.g)(e);
        var {
            isExpressOnly: a,
            canModify: s,
            currentUserInfo: { canMultiCopyHelpSell: o }
        } = this;
        var r = parseInt(i, 10);
        var n = r === l.aM.copySell;
        if (!s) {
            return this.$showToast({
                title: '已发布的团购不可修改'
            });
        }
        if (n) {
            if (!o) {
                return this.$showToast({
                    title: '敬请期待'
                });
            }
            if (!a) {
                return this.$showModal({
                    content: '复制-复制帮卖团只支持快递物流，暂不支持其他物流方式',
                    showCancel: false
                });
            }
        }
        this.setData({
            multiHelpSellType: r
        });
    },
    showProfitIntroDialog() {
        this.$showModal({
            title: '佣金比例说明',
            content: '三级帮卖佣金需要在二级帮卖佣金里支出，因此二级帮卖佣金需大于三级帮卖佣金，三级帮卖佣金和比例为选填',
            showCancel: false,
            confirmText: '知道了'
        });
    },
    toggleCustomPriceLimitEnable() {
        this.setData({
            enableCustomPriceLimit: !this.enableCustomPriceLimit
        });
    },
    showCustomPriceLimitModal() {
        this.$showModal({
            id: 'customPriceLimitDialog',
            title: '设置控价',
            showCancel: false,
            confirmText: '知道了'
        });
    },
    handlePromiseSelect(e) {
        if (!this.checkPromiseTemplate()) {
            var { path: i, type: a, value: s } = (0, t.g)(e);
            var { helpSellPromiseEditInfo: o } = this;
            (a && a === o[i]) ||
                (a
                    ? o[i] !== a && ((o[i] = a), 'deliveryTimeType' === i ? (o.deliverySelected = true) : 'afterSaleManagerTimeType' === i && (o.afterSaleSelected = true))
                    : 'deliveryTimeType' === i
                    ? ((o[i] = s ? l.aN.THREE_DAY : l.aN.NONE), (o.deliverySelected = s))
                    : 'afterSaleManagerTimeType' === i && ((o[i] = s ? l.aO.TWO_DAY : l.aO.NONE), (o.afterSaleSelected = s)),
                this.setData({
                    helpSellPromiseEditInfo: o
                }));
        }
    },
    removeHelpSellEditInfo: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            (0, t.eQ)({
                content: '关闭后无法恢复，是否仍要关闭？',
                confirmText: '确定'
            }),
            function (i) {
                if (null == i ? void 0 : i.confirm) {
                    that.setData({
                        helpSellPromiseEditInfo: null
                    });
                }
            }
        );
    })
});
</script>
<style>
.a6c {
    align-items: center;
    display: flex;
}
.a6c .c_2 {
    margin-left: 24rpx;
}
.a6c .c_2 .hj {
    margin-left: 8rpx;
}
.aiy {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.aiy .baf {
    font-weight: 700;
    height: 104rpx;
}
.aiy .baf,
.aiy .dut {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    justify-content: space-between;
    padding: 0 32rpx;
}
.aiy .dut {
    height: 96rpx;
}
.aiy .bki,
.aiy .dut .cyy {
    color: #58595b;
}
.aiy .bki {
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 24rpx 32rpx;
}
.duu,
.duv {
    padding-bottom: 138rpx;
}
.duw {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.duw,
.duw .left {
    align-items: center;
    display: flex;
}
.duw .left {
    color: #151516;
    font-size: 32rpx;
}
.duw .dux {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c55f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.duw .right {
    align-items: center;
    color: rgba(0, 0, 0, 0.4);
    display: flex;
    font-size: 26rpx;
}
.duw switch {
    margin-left: 16rpx;
    margin-right: -14rpx;
}
.duy .duz {
    align-items: center;
    background-color: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.duy .duz .btn {
    color: #9c9c9c;
}
.duy .du1 {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 32rpx 32rpx 0;
}
.duy .du1.du2 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: none;
    padding: 24rpx 32rpx;
}
.duy .du1 .b8- {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
}
.duy .du1 .agb {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    display: flex;
    font-weight: 400;
    padding: 0 14rpx;
}
.duy .du1 .agb text {
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    line-height: 26px;
}
.duy .du3 {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    font-weight: 400;
    height: 70rpx;
    line-height: 70rpx;
    padding-left: 32rpx;
}
.duy .du4 {
    padding: 16rpx 32rpx 24rpx;
}
.duy .abd .du5 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 400rpx;
    position: relative;
}
.duy .abd .abe {
    display: flex;
    padding: 32rpx;
}
.duy .abd .du6 {
    border-radius: 10rpx;
    display: block;
    height: 200rpx;
    margin-right: 16rpx;
    width: 200rpx;
}
.duy .abd .adg {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 200rpx;
    width: 470rpx;
}
.duy .abd .du7 {
    position: relative;
}
.duy .abd .du8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a66d.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-right: 8rpx;
    position: absolute;
    top: 4rpx;
    width: 62rpx;
}
.duy .abd .d0 {
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 40rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.duy .abd .du9 {
    text-indent: 70rpx;
}
.duy .abd .ai0 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 8rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.duy .abd .du_ {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    margin-top: 16rpx;
}
.duy .abd .abf {
    color: #151516;
    font-weight: 700;
    height: 32rpx;
    line-height: 32rpx;
}
.duy .abd .abf .azy {
    font-size: 24rpx;
    vertical-align: initial;
}
.duy .abd .abf .ka {
    font-size: 32rpx;
}
.duy .abd .abf .du- {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    margin-left: 8rpx;
}
.duy .abd .dva {
    margin-right: 12rpx;
}
.duy .abd .dvb {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
}
.duy .abd .dvc {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
}
.duy .abd .dvc .dvd {
    align-items: center;
    display: flex;
    height: 28rpx;
    margin-top: 24rpx;
}
.duy .abd .dvc .dvd text {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
}
.duy .abd .dvc .dvd .dve {
    color: #ff6722;
}
.duy .abd .dvc .dvf {
    margin-top: 12rpx;
}
.duy .abd .dvc .dvf .dvg {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    margin-right: 12rpx;
}
.duy .abd .dvc .dvf .dvh {
    margin: 0;
}
.duy .abd .dvc .dvi {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
.duy .abd .dvj {
    margin-top: 24rpx;
}
.duy .abd .dvj .dvk {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
}
.duy .abd .dvj .dvk .dvl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e9ed.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 4rpx;
    margin-top: 4rpx;
    position: relative;
    width: 28rpx;
}
.duy .abd .dvj .dvk .dvl::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.duy .abd .dvj .bjq {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
.duy .abd .dvj .dvm {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-right: 8rpx;
    margin-top: 12rpx;
}
.duy .abd .dvj .bjq + .dvk,
.duy .abd .z_ {
    margin-top: 16rpx;
}
.duy .abd .z_ {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
}
.duy .abd .ddj {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-top: 12rpx;
}
.duy .abd .ddj .dvn {
    color: #ff6722;
    margin: 0 8rpx;
    word-break: break-all;
}
.duy .abd .dvo {
    align-items: center;
    border: 1px solid #ededed;
    border-radius: 6rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    margin-right: 16rpx;
    margin-top: 12rpx;
    padding: 0 12rpx;
}
.duy .abd .dvo:last-child {
    margin-right: 0;
}
.duy .abd .dvo.ac2 {
    margin-top: 0rpx;
}
.duy .abd .dvo.dvp {
    margin-right: 0rpx;
}
.duy .abd .dvo.b {
    opacity: 0.5;
}
.duy .abd .dvo .y4 {
    align-items: center;
    color: #ff6722;
    display: flex;
    height: 60rpx;
}
.duy .abd .dvo .dvq {
    color: #ff6722;
    flex: 1;
    margin: 0 8rpx;
    width: 102rpx;
}
.duy .abd .dvo .dvr {
    width: 126rpx;
}
.duy .abd .dvo .dvs {
    width: 224rpx;
}
.duy .abd .dvo .dvt {
    width: 186rpx;
}
.duy .abd .dvo .dvu {
    color: #9c9c9c;
    font-size: 26rpx;
}
.duy .abd .dvo .dvv {
    color: #58595b;
}
.duy .abd .dvo .cy0 {
    padding: 0 4rpx;
}
.duy .abd .dvw {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
}
.duy .abd .dvw .dvx {
    display: block;
    height: 60rpx;
    line-height: 60rpx;
    margin-top: 12rpx;
}
.duy .abd .dvw .dvo {
    margin-left: 16rpx;
}
.duy .abd .dvw .dvo .dvy {
    width: 154rpx;
}
.duy .abd .dvw .dvz {
    align-items: center;
    display: flex;
    line-height: 48rpx;
    margin-top: 6rpx;
}
.duy .abd .dvw .dvz::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b9f9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.duy .dv0 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.duy .dv0:last-child {
    border: none;
}
.duy .dv0 .r5 {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    margin: 24rpx 24rpx 0;
    padding: 24rpx;
}
.duy .dv0 .du6 {
    border-radius: 10rpx;
    height: 160rpx;
    margin-right: 16rpx;
    width: 160rpx;
}
.duy .dv0 .adg {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 160rpx;
}
.duy .dv0 .d0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    line-height: 40rpx;
    white-space: normal;
    word-break: break-all;
}
.duy .dv0 .ai0,
.duy .dv0 .d0 {
    overflow: hidden;
    text-overflow: ellipsis;
}
.duy .dv0 .ai0 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 42rpx;
    white-space: nowrap;
}
.duy .dv0 .du_ {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
}
.duy .dv0 .dpe {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    justify-content: space-between;
    margin-left: 30rpx;
    padding-right: 32rpx;
}
.duy .dv0 .dpe.ctp {
    border: none;
}
.duy .dv0 .ll {
    font-size: 28rpx;
    font-weight: 700;
}
.duy .dv0 .bvy {
    align-items: center;
    border: 1px solid #ededed;
    border-radius: 6rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    margin-left: 8rpx;
    padding: 0 12rpx;
    white-space: nowrap;
    width: 226rpx;
}
.duy .dv0 .c {
    font-size: 26rpx;
}
.duy .dv0 .dv1 {
    color: #9c9c9c;
    flex: 1;
    text-align: right;
}
.duy .dv0 .dv1,
.duy .dv0 .dvv {
    margin-left: 8rpx;
}
.duy .dv0 .dv2 {
    color: #9c9c9c;
    padding: 10rpx 32rpx 27rpx;
}
.duy .dv0 .dv2,
.duy .dv0 .dv3 {
    font-size: 28rpx;
    text-align: right;
}
.duy .dv0 .dv3 {
    color: #58595b;
    height: 36rpx;
    margin-top: -10rpx;
    padding-right: 32rpx;
}
.duy .dv0 .bqf {
    color: #ff6722;
    line-height: 1;
    margin-left: 8rpx;
}
.duy .dv4 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
    padding: 36rpx 32rpx;
}
.duy .dv5 {
    align-items: center;
    box-shadow: 0 1px 0 0 rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-family: PingFangSC-Regular, PingFang SC;
    justify-content: space-between;
}
.duy .dv5,
.duy .dv5.age {
    height: 96rpx;
    padding: 0 32rpx;
}
.duy .dv5.age switch {
    margin-right: -14rpx;
}
.duy .dv5 text {
    font-size: 32rpx;
}
.duy .dv5 .dv6 {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 28rpx;
    line-height: 30rpx;
}
.duy .dv5 .dv6 .dv7 {
    height: 22rpx;
    margin-left: 6rpx;
    vertical-align: middle;
    width: 12rpx;
}
.duy .dv8 {
    align-items: flex-start;
    color: #151516;
    flex-direction: column;
    padding-bottom: 32rpx;
}
.duy .dv8 .dv9 {
    align-items: flex-start;
    display: flex;
    padding: 32rpx 32rpx 0;
}
.duy .dv8 .dv_ {
    margin-left: 12rpx;
}
.duy .dv8 .dv- {
    font-size: 30rpx;
    height: 36rpx;
    line-height: 36rpx;
}
.duy .dv8 .dwa {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 9rpx;
}
.duy .ctp {
    border: none;
}
.duy .dwb {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 0 32rpx;
}
.duy .dwb .dd- {
    padding: 32rpx 0 16rpx;
}
.duy .dwb .dd- .dwc {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.duy .dwb .dd- .dwd {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 38rpx;
    margin-top: 16rpx;
}
.duy .dwb .dwe {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 16rpx 0;
}
.duy .dwb .dwe .dwf {
    display: flex;
}
.duy .dwb .dwe .dwf .dwg {
    margin-right: 8rpx;
}
.duy .dwb .dwe .dwf .b26 {
    color: #151516;
    font-size: 28rpx;
    line-height: 32rpx;
}
.duy .dwb .dwe .dwh {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 38rpx;
    margin-top: 16rpx;
}
.duy .dwb .dwe .dwi {
    display: flex;
    flex-wrap: wrap;
}
.duy .dwb .dwe .dwi .dwj {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    margin: 16rpx 16rpx 0 0;
    padding: 16rpx 24rpx;
}
.duy .dwb .dwe .dwi .dwj.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.duy .dwb .dwe .dwk {
    flex-grow: 1;
}
.duy .dwb .dwe .dwl {
    display: flex;
    flex-shrink: 0;
    justify-content: flex-end;
    width: 84rpx;
}
.duy .dwb .dwm .dwg {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/af8d.png.slim.png');
}
.duy .dwb .dwm .dwg,
.duy .dwb .dwn .dwg {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.duy .dwb .dwn .dwg {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f45a.png.slim.png');
}
.duy .dwb .dwn {
    padding-bottom: 32rpx;
}
.duy .dwo {
    padding: 32rpx;
}
.duy .dwo .dwp {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
}
.duy .dwo .dwq {
    font-weight: 500;
}
.duy .dwo .dwr {
    margin-top: 36rpx;
}
.duy .dwo .dws {
    margin-top: 24rpx;
}
.duy .dwo .dws .blb {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.duy .dwo .dws .cdl {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    margin-top: 24rpx;
    width: 686rpx;
}
.duy .dwo .dws .cdl .lj {
    border: 2rpx solid hsla(0, 0%, 61%, 0.5);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-right: 16rpx;
    padding: 14rpx 12rpx;
}
.duy .dwo .dws .cdl .lj:nth-child(n + 5) {
    margin-top: 16rpx;
}
.duy .dwo .dws .cdl .lj:nth-child(4n + 4) {
    margin-right: 0;
}
.duy .ha {
    background-color: #fff;
    bottom: 0;
    box-shadow: 0-1px 0 0#f4f4f4;
    left: 0;
    position: fixed;
    right: 0;
    z-index: 10;
}
.duy .c9h {
    align-items: center;
    display: flex;
    padding-bottom: 24rpx;
    padding-top: 24rpx;
}
.duy .c9h .dwu {
    flex-grow: 1;
}
.duy .c9h .btn {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 340rpx;
}
.duy .c9h .u6 {
    border: 1rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.duy .c9h .lm {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.duy .dei {
    background-color: #f5f5f5;
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 208rpx;
    line-height: 28rpx;
    padding: 24rpx;
    white-space: pre-wrap;
    width: 100%;
    word-break: break-all;
}
.dwv {
    text-align: left;
}
@import '@/packageCreate/pages/commissionDistribution/index.css';
</style>
