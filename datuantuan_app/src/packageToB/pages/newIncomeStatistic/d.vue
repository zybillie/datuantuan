<template>
    <view>
        <v
            class="gq0"
            v-if="!isUserDataTab && !(isDistribution || isShareSelfSell) && !(isHelpDistribution || isShareHelpSell) && !isSiteCommission && fromMall && showMallHelpSell"
        >
            <v class="t">我是供货/自卖</v>
            <v class="dd">
                <v class="left">
                    <v @tap.native="handleMallInComeMark" class="e_8">
                        收入
                        <v class="bxs" v-if="showHelpSellOther"></v>
                    </v>
                    <v class="gq2">
                        <v class="lj">自卖金额</v>
                        <v class="g5">+{{ mallInfo.mallIncome || '0.00' }}</v>
                    </v>
                    <v class="gq2">
                        <v class="lj">帮卖金额</v>
                        <v class="g5">+{{ mallInfo.mallHelpSellIncome || '0.00' }}</v>
                    </v>
                </v>
                <v class="right">
                    <v class="e_8">支出</v>
                    <v class="gq2">
                        <v class="lj">帮卖佣金</v>
                        <v class="gq3">-{{ mallInfo.helpSellOutcome || '0.00' }}</v>
                    </v>
                    <v class="gq2">
                        <v class="lj">推荐佣金</v>
                        <v class="gq3">-{{ mallInfo.helpSellRecommendOutcome || '0.00' }}</v>
                    </v>
                    <v class="gq2">
                        <v class="lj">退款金额</v>
                        <v class="gq3">-{{ mallInfo.refundOutcome || '0.00' }}</v>
                    </v>
                    <v @tap.native="jumpToFreeService" class="gq2">
                        <v class="lj">
                            技术服务费
                            <v class="d"></v>
                        </v>
                        <v class="gq3">-{{ mallInfo.techOutcome || '0.00' }}</v>
                    </v>
                    <v class="gq2">
                        <v class="lj">团长专属佣金</v>
                        <v class="gq3">{{ mallInfo.captainOutcome < 0 ? '' : '-' }}{{ mallInfo.captainOutcome || '0.00' }}</v>
                    </v>
                </v>
            </v>
        </v>
        <v
            class="gq1"
            v-if="
                !isUserDataTab &&
                !(isDistribution || isShareSelfSell) &&
                !(isHelpDistribution || isShareHelpSell) &&
                !isSiteCommission &&
                fromMall &&
                showMallHelpSell &&
                showHelpSellOther
            "
        >
            <v class="t">我是帮卖</v>
            <v class="dd">
                <v class="left">
                    <v @tap.native="handleMallInComeMark" class="e_8">
                        收入
                        <v class="bxs"></v>
                    </v>
                    <v class="gq2">
                        <v class="lj">帮卖佣金收入</v>
                        <v class="g5">+{{ mallInfo.helpSellOtherIncome || '0.00' }}</v>
                    </v>
                    <v class="gq2">
                        <v class="lj">推荐佣金收入</v>
                        <v class="g5">+{{ mallInfo.recommendHelpSellIncome || '0.00' }}</v>
                    </v>
                    <v class="gq2">
                        <v class="lj">专属佣金收入</v>
                        <v class="g5">+{{ mallInfo.specifiedHelpSellIncome || '0.00' }}</v>
                    </v>
                </v>
                <v class="right">
                    <v class="e_8">支出</v>
                    <v class="gq2">
                        <v class="lj">退款帮卖佣金</v>
                        <v class="gq3">-{{ mallInfo.refundHelpSellOutcome || '0.00' }}</v>
                    </v>
                    <v class="gq2">
                        <v class="lj">退款专属佣金</v>
                        <v class="gq3">-{{ mallInfo.refundSpecifiedOutcome || '0.00' }}</v>
                    </v>
                    <v class="gq2">
                        <v class="lj">退款推荐金额</v>
                        <v class="gq3">-{{ mallInfo.refundRecommendOutcome || '0.00' }}</v>
                    </v>
                </v>
            </v>
        </v>
        <v class="gq4" v-if="isUserDataTab && !(isDistribution || isShareSelfSell) && !(isHelpDistribution || isShareHelpSell) && !isSiteCommission && fromMall">
            <v class="gq5">用户概况</v>
            <v class="gq6">
                <v class="gq7">下单人数</v>
                <v class="gq8">
                    <v class="gq9">
                        <v class="gq_">{{ userVo.currentOrderUserCnt || 0 }}</v>
                        <v class="gq-">今日</v>
                    </v>
                    <v class="gq9">
                        <v class="gq_">{{ userVo.orderUserCnt || 0 }}</v>
                        <v class="gq-">总计</v>
                    </v>
                </v>
            </v>
            <v class="gq6">
                <v class="gq7">访客人数</v>
                <v class="gq8">
                    <v class="gq9">
                        <v class="gq_">{{ userVo.currentUv || 0 }}</v>
                        <v class="gq-">今日</v>
                    </v>
                    <v class="gq9">
                        <v class="gq_">{{ userVo.uv || 0 }}</v>
                        <v class="gq-">总计</v>
                    </v>
                </v>
            </v>
        </v>
        <v class="gq4 cpt gqp" v-if="isUserDataTab && !(isDistribution || isShareSelfSell) && !(isHelpDistribution || isShareHelpSell) && !isSiteCommission && fromMall">
            <v class="gq5">用户明细</v>
            <v class="gqq" v-if="userList.length">
                <s @loadMore="getUserStat" :hasMore="userStatHasMore" :loading="pendingGetUserList" noMoreBgColor="#fff" noMoreText="" :rootMargin="200">
                    <v class="gqr" v-for="(item, index) in userList" :key="index">
                        <v class="gqs">
                            <bv :avatarUrl="item.avatar" externalClass="gl9" :userNo="item.userNo"></bv>
                            <v class="fgx">
                                <v @tap.native.stop.prevent="goToChat" class="fd9" :data-user-no="item.userNo">
                                    <v class="et">
                                        <text class="j2">{{ item.nickname }}</text>
                                        <v class="am0" v-if="!!item.remark">
                                            <text class="r0">(</text>
                                            <text class="am1">{{ item.remark }}</text>
                                            <text class="r0">)</text>
                                        </v>
                                    </v>
                                    <v class="abm" v-if="item.type === 1">新用户</v>
                                    <v class="ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(item.vipTagImg) + ');'" v-if="item.vipTagImg"></v>
                                    <a :src="imgUtil.getCDNImgURL('wx/f1ac')" vClass="adp"></a>
                                </v>
                                <v class="dl">
                                    <text>{{ item.formattedTime }}{{ item.activityText }}</text>
                                    <block v-if="item.activeType === MEMBER_ACTIVITY_TYPE.VISIT && item.visitCount">
                                        <text class="cld">{{ item.visitCount }}</text>
                                        <text>次</text>
                                    </block>
                                    <v class="gqt" v-if="item.attractCount"></v>
                                    <text v-if="item.attractCount">
                                        <text>分享带来</text>
                                        <text class="cld">{{ item.attractCount }}</text>
                                        <text>人</text>
                                    </text>
                                </v>
                            </v>
                        </v>

                        <v @tap.native.stop.prevent="navToUserStatistic" class="gqv gra" :data-item="item">
                            <v class="ev"></v>
                        </v>
                    </v>
                </s>
            </v>
            <v class="tt" v-if="!userList.length">
                <bw hintText="暂无用户访问信息" type="search"></bw>
            </v>
        </v>
    </view>
</template>

<style></style>
