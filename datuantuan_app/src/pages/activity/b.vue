<template>
    <view>
        <block v-if="visibleControler.isNotSimpleCustomer({ isB: isB, isHelpSellAct: isHelpSellAct, isSiteManagerDistribution: isSiteManagerDistribution })">
            <block v-if="isHelpSellAct">
                <v class="be9" v-if="!(hasHSProtocol || visibleControler.checkShowD11LhbBottomBar(isInDoubleEleven, hidePositiveInfo, helpSellRewardInfo, groupHelpSellAward))">
                    {{ isDelayCommission ? '手动分佣' : '实时结款' }}，{{ commissionConfigType === COMMISSION_CONFIG_TYPE.FREE_PRICING ? '自由定价' : '固定佣金' }}
                </v>
                <v class="be_">
                    <v class="be-">
                        <v class="ac6 bfk" v-if="status === ActivityStatus.PREVIEW">未开始</v>
                        <block v-else-if="activityType === allActivityType.DISTRIBUTION || isSecondCopyHelpSell">
                            <v class="bfb" v-if="helpSellCopyActivity.status && helpSellCopyActivity.status === currentHelpSellStatus.HAS_SELL">
                                <v class="bfc" v-if="showHelpSellBtn && !userInfo.inRecBlackList">
                                    <v @tap.native="showRecommendHelpSellDialog" class="bfd">
                                        <v class="bfe bff"></v>
                                        <v class="bfg">推荐赚</v>
                                    </v>
                                </v>
                                <v @tap.native="abb" class="ac6">前往我的帮卖团</v>
                            </v>
                            <v class="bfa" v-else>
                                <bn @checkboxChange="checkboxChange" :checkItems="needCheckItems" :checked="kttIsAgree" wrapStyle="margin: 0 0 24rpx 0" v-if="hasHSProtocol"></bn>
                                <v class="bfb">
                                    <v class="bfh">
                                        <v @tap.native="showRecommendHelpSellDialog" class="bfd" v-if="showHelpSellBtn && !userInfo.inRecBlackList">
                                            <v class="bfe bff"></v>
                                            <v class="bfg">推荐赚</v>
                                        </v>
                                        <v @tap.native="abg" class="bfd bfi">
                                            <v class="bfe bfj"></v>
                                            <e useNew @onImpr="abe">
                                                <v class="bfg">编辑后帮卖</v>
                                            </e>
                                        </v>
                                    </v>
                                    <v @tap.native="abg" class="ac9" v-if="isFromOfficialHelpSellActivityList">一键开始帮卖</v>
                                    <v class="bfl" v-else-if="canOneCreateHelpSell">
                                        <v @tap.native="abc" :class="'ac1 bfp dr bgc ' + (isInDoubleEleven && hasDoubleElevenActivity ? 'bgd' : '')">
                                            <e useNew @onImpr="abd" observerClass="bfm">
                                                一键帮卖
                                                <v class="bfn" v-if="helpSellCommissionPrice">
                                                    赚
                                                    <v class="bfo">￥</v>
                                                    <v class="g5">{{ helpSellCommissionPrice }}</v>
                                                </v>
                                            </e>
                                            <v class="bge" v-if="helpSellCopyActivity.alreadyHelpSellCount >= MIN_ALREADY_HELPSELL_COUNT">
                                                已有{{ helpSellCopyActivity.alreadyHelpSellCount }}位团长帮卖
                                            </v>
                                        </v>
                                    </v>
                                    <v class="bfl" v-else>
                                        <v @tap.native="abg" class="ac1 bfi bfq">
                                            <e useNew @onImpr="abe">开团帮卖赚佣金</e>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <v class="bfr bfz" v-else-if="canMultiLevelHelpSell && activityType === allActivityType.DISTRIBUTION_HELPER">
                            <v @tap.native="incomeStatistic" class="bf0">
                                <text class="bf1">收入统计：</text>
                                <v class="bf2">
                                    ￥
                                    <text>{{ curUserActualIncome }}</text>
                                </v>
                                <v class="bf3"></v>
                            </v>
                            <v @tap.native="abl" class="bfx">
                                <v class="bfy"></v>
                                <v class="bfu">分享帮卖</v>
                            </v>
                        </v>
                        <v class="bfr" v-else>
                            <v @tap.native="orderManage" class="bfs">
                                <v class="bft"></v>
                                <v class="bfu">订单管理</v>
                            </v>
                            <v @tap.native="incomeStatistic" class="bfs">
                                <v class="ep">
                                    <text class="bfw">￥</text>
                                    <text class="g5">{{ curUserActualIncome }}</text>
                                </v>
                                <v class="bfu bfv">收入统计</v>
                            </v>
                            <v @tap.native="abl" class="bfx">
                                <v class="bfy"></v>
                                <v class="bfu">分享帮卖</v>
                            </v>
                        </v>
                    </v>
                </v>
            </block>
            <v class="be_" v-else-if="isSiteManagerDistribution">
                <v class="be-">
                    <v class="bfr">
                        <v @tap.native="orderManage" class="bfs">
                            <v class="bft"></v>
                            <v class="bfu">订单管理</v>
                        </v>
                        <v @tap.native="incomeStatistic" class="bfs">
                            <v class="ep">
                                <text class="bfw">￥</text>
                                <text class="g5">{{ curUserActualIncome }}</text>
                            </v>
                            <v class="bfu bfv">我的奖励</v>
                        </v>
                        <v @tap.native="abn" class="bfx">
                            <v class="bfy"></v>
                            <v class="bfu">分享</v>
                        </v>
                    </v>
                </v>
            </v>
        </block>
    </view>
</template>

<style></style>
