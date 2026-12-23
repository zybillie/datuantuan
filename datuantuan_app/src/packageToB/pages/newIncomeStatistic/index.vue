<template>
    <view>
        <r style="display: contents">
            <el usePlace title="数据统计"></el>
            <e @onImpr="switchTabImprLogger" :style="'margin-bottom: ' + (fromMall ? 24 : 0) + 'rpx'" v-if="topTab.length">
                <v class="gok">
                    <v @tap.native="switchTab($event, { item })" class="gol" :data-item="item" v-for="(item, index) in topTab" :key="index">
                        <text :class="item.key === activeTab ? 'lz' : ''">{{ item.desc }}</text>
                    </v>
                </v>
            </e>
            <v class="gom go_" v-if="!isUserDataTab">
                <e @onImpr="bonusHintBarImprLogger" v-if="!(isShareHelpSell || isHelpDistribution || isSiteCommission) && commissionDtos.preCommissionAmount > 0">
                    <v @tap.native="navToCommissionToBePay" class="gpf">
                        <v class="di2">您有{{ commissionDtos.preCommissionAmount }}元帮卖佣金待发放</v>
                        <v class="di4"></v>
                    </v>
                </e>
                <swiper autoplay circular vertical @change="bE" class="nw" duration="1000" easingFunction="linear" :interval="tipsSwiperInterval" v-if="tipsVos.length">
                    <swiper-item @touchmove.stop.prevent="bG" v-for="(item, index) in tipsVos" :key="index">
                        <v @tap.native="bH($event, { item })" class="gpf" :data-item="item">
                            <v class="di2">
                                <h5
                                    :content="item.content"
                                    :fontSize="tipsSwiperMarqueeFontSize"
                                    :isActive="tipsSwiperCurrent === index"
                                    :maxWidth="tipsSwiperMarqueeMaxWidth"
                                ></h5>
                            </v>
                            <v class="di4" v-if="item.item"></v>
                        </v>
                    </swiper-item>
                </swiper>
                <v class="gon">收入分析</v>
                <v class="cmf" v-if="isHelpDistribution || isShareHelpSell">帮卖团长佣金到账有10分钟左右延迟，请耐心等待</v>
                <v :class="'go- ' + (!isDistribution && !isShareSelfSell && !isHelpDistribution && !isShareHelpSell && !isSiteCommission && showMallHelpSell ? 'goj' : '')">
                    <v class="gpg">
                        <v class="gph">
                            <v class="gpi gps" v-if="(isShareHelpSell || isHelpDistribution || isSiteCommission) && commissionDtos.preCommissionAmount > 0 ? 'flex-row' : ''">
                                <v class="gpm">已入账收入</v>
                                <v class="gpj">
                                    <text class="gpk">¥</text>
                                    <text class="gpl">{{ incomeAnalysis.actualIncome }}</text>
                                </v>
                            </v>
                            <v class="gpi" v-else>
                                <v class="gpj">
                                    <text class="gpk">¥</text>
                                    <text class="gpl">{{ incomeAnalysis.actualIncome }}</text>
                                </v>
                                <v class="gpm">已入账收入</v>
                            </v>
                            <v class="gpn">
                                <e @onImpr="incomeAnalyseImprLogger">
                                    <v @tap.native="jumpToDraw" class="gpo">提现</v>
                                </e>
                            </v>
                        </v>
                        <v class="gpq" v-if="(isShareHelpSell || isHelpDistribution || isSiteCommission) && commissionDtos.preCommissionAmount > 0">
                            <v class="gpi gps">
                                <v class="gpm">待入账收入</v>
                                <v class="gpj">
                                    <text class="gpk">¥</text>
                                    <text class="gpl">{{ commissionDtos.preCommissionAmount }}</text>
                                </v>
                            </v>
                            <v class="gpn">
                                <v class="gpp">何时到账</v>
                                <v @tap.native="openRequestDialog" class="gpr"></v>
                            </v>
                        </v>
                    </v>
                    <v class="gpt" v-if="isDistribution || isShareSelfSell">
                        <v class="gpu">
                            <v class="gpw">
                                收入
                                <v @tap.native="showStatIncomeHint" class="gpx"></v>
                            </v>
                            <v class="dcb" v-if="!isHelpSellTab">
                                <v class="gpy">自卖金额</v>
                                <v class="gp1">+{{ incomeAnalysis.selfIncome }}</v>
                            </v>
                            <v class="dcb" v-if="!isSelfTab">
                                <v class="gpy">帮卖金额</v>
                                <v class="gp1">+{{ incomeAnalysis.helpSellIncome }}</v>
                            </v>
                        </v>
                        <v class="gpv">
                            <v class="gpw">支出</v>
                            <v class="dcb" v-if="isSetMentionCommission && !isHelpSellTab">
                                <v class="gpy">自提点佣金</v>
                                <v class="gp1">-{{ incomeAnalysis.siteBonusRealOut || 0 }}</v>
                            </v>
                            <v class="dcb" v-if="isTotalTab || isHelpSellTab">
                                <v class="gpy">帮卖佣金</v>
                                <v class="gp1">
                                    <text>-</text>
                                    <text v-if="incomeAnalysis.copyFixedCommission > 0">{{ incomeAnalysis.copyFixedCommission }}</text>
                                    <text v-else>{{ incomeAnalysis.commissionOut }}</text>
                                </v>
                            </v>
                            <v class="dcb" v-if="isTotalTab || isHelpSellTab">
                                <v class="gpy">推荐佣金</v>
                                <v class="gp1">-{{ incomeAnalysis.recommendCommission }}</v>
                            </v>
                            <block v-if="isTotalTab">
                                <v class="dcb">
                                    <v class="gpy">退款金额</v>
                                    <v class="gp1">-{{ incomeAnalysis.totalRefundAmount }}</v>
                                </v>
                                <v class="dcb gpz">
                                    <v @tap.native="jumpToFreeService" class="gpy gpz">
                                        技术服务费
                                        <v class="gp0"></v>
                                    </v>
                                    <v class="gp1">-{{ incomeAnalysis.totalServiceFee }}</v>
                                </v>
                            </block>
                            <v class="dcb" v-if="isTotalTab || isHelpSellTab">
                                <v class="gpy">团长专属佣金</v>
                                <v class="gp1">-{{ incomeAnalysis.extraCommission }}</v>
                            </v>
                            <block v-if="isTotalTab">
                                <v class="dcb">
                                    <v class="gpy">其他技术服务费</v>
                                    <v class="gp1">-{{ incomeAnalysis.supplyCaptTradingCommissionOut }}</v>
                                </v>
                                <v class="dcb">
                                    <v class="gpy">附加技术服务费</v>
                                    <v class="gp1">-{{ incomeAnalysis.topCaptPlateFeeCommissionOut || 0 }}</v>
                                </v>
                            </block>
                            <block v-if="isSelfTab">
                                <v class="dcb">
                                    <v class="gpy">退款金额</v>
                                    <v class="gp1">-{{ incomeAnalysis.selfRefundAmount }}</v>
                                </v>
                                <v class="dcb gpz">
                                    <v @tap.native="jumpToFreeService" class="gpy gpz">
                                        技术服务费
                                        <v class="gp0"></v>
                                    </v>
                                    <v class="gp1">-{{ incomeAnalysis.selfServiceFee }}</v>
                                </v>
                            </block>
                            <block v-if="isHelpSellTab">
                                <v class="dcb">
                                    <v class="gpy">退款金额</v>
                                    <v class="gp1">-{{ incomeAnalysis.helpSellRefundAmount }}</v>
                                </v>
                                <v class="dcb gpz">
                                    <v @tap.native="jumpToFreeService" class="gpy gpz">
                                        技术服务费
                                        <v class="gp0"></v>
                                    </v>
                                    <v class="gp1">-{{ incomeAnalysis.helpSellServiceFee }}</v>
                                </v>
                            </block>
                            <v class="dcb" v-if="isDistribution && incomeAnalysis.channelAndPlatCommissionNumber && (isTotalTab || isHelpSellTab)">
                                <v class="gpy">管道佣金</v>
                                <v class="gp1">-{{ incomeAnalysis.channelAndPlatCommission }}</v>
                            </v>
                        </v>
                    </v>
                    <v class="gpt" v-else-if="isHelpDistribution || isShareHelpSell">
                        <v class="gpu">
                            <v class="gpw">
                                收入
                                <v @tap.native="showStatIncomeHint" class="gpx"></v>
                            </v>
                            <block v-if="isSecondLevelHelpSell || isCopyCopyMiddleOwner">
                                <v class="dcb">
                                    <v class="gpy">帮卖佣金收入</v>
                                    <v class="gp1">+{{ incomeAnalysis.commissionIn }}</v>
                                </v>
                                <v class="dcb">
                                    <v class="gpy">推荐佣金收入</v>
                                    <v class="gp1">+{{ incomeAnalysis.recommendCommissionIn }}</v>
                                </v>
                                <v class="dcb">
                                    <v class="gpy">专属佣金收入</v>
                                    <v class="gp1">+{{ incomeAnalysis.extraCommissionIn }}</v>
                                </v>
                            </block>
                            <block v-else>
                                <v class="dcb" v-if="!isHelpSellTab">
                                    <v class="gpy">帮卖佣金收入</v>
                                    <v class="gp1">
                                        <text>+</text>
                                        <text v-if="incomeAnalysis.copyFixedCommission > 0">{{ incomeAnalysis.copyFixedCommission }}</text>
                                        <text v-else>{{ incomeAnalysis.commissionIn }}</text>
                                    </v>
                                </v>
                                <v class="dcb">
                                    <v class="gpy">推荐佣金收入</v>
                                    <v class="gp1">+{{ incomeAnalysis.recommendCommissionIn || 0 }}</v>
                                </v>
                                <v class="dcb" v-if="incomeAnalysis.extraCommission">
                                    <v class="gpy">专属佣金收入</v>
                                    <v class="gp1">+{{ incomeAnalysis.extraCommission }}</v>
                                </v>
                            </block>
                            <v class="dcb" v-if="isSiteCommission">
                                <v class="gpy">自提点佣金收入</v>
                                <v class="gp1">+{{ incomeAnalysis.siteBonusIn }}</v>
                            </v>
                        </v>
                        <v class="gpv">
                            <v class="gpw">支出</v>
                            <block v-if="isSecondLevelHelpSell || isCopyCopyMiddleOwner">
                                <v class="dcb">
                                    <v class="gpy">帮卖佣金支出</v>
                                    <v class="gp1">-{{ incomeAnalysis.commissionOut }}</v>
                                </v>
                                <v class="dcb">
                                    <v class="gpy">推荐佣金</v>
                                    <v class="gp1">-{{ incomeAnalysis.recommendCommissionOut }}</v>
                                </v>
                                <v class="dcb">
                                    <v class="gpy">专属佣金</v>
                                    <v class="gp1">-{{ incomeAnalysis.extraCommissionOut }}</v>
                                </v>
                                <v class="dcb">
                                    <v class="gpy">退款帮卖佣金</v>
                                    <v class="gp1">-{{ incomeAnalysis.commissionBackByRefund }}</v>
                                </v>
                                <v class="dcb">
                                    <v class="gpy">退款专属佣金</v>
                                    <v class="gp1">-{{ incomeAnalysis.extraCommissionDrawBack }}</v>
                                </v>
                                <v class="dcb">
                                    <v class="gpy">退款推荐佣金</v>
                                    <v class="gp1">-{{ incomeAnalysis.recommendCommissionInDrawBack || 0 }}</v>
                                </v>
                            </block>
                            <block v-else>
                                <v class="dcb">
                                    <v class="gpy">退款帮卖佣金</v>
                                    <v class="gp1">
                                        <text>-</text>
                                        <text v-if="incomeAnalysis.copyFixedCommissionDrawBack > 0">{{ incomeAnalysis.copyFixedCommissionDrawBack }}</text>
                                        <text v-else>{{ incomeAnalysis.commissionBackByRefund }}</text>
                                    </v>
                                </v>
                                <v class="dcb" v-if="incomeAnalysis.extraCommissionDrawBack">
                                    <v class="gpy">退款专属佣金</v>
                                    <v class="gp1">-{{ incomeAnalysis.extraCommissionDrawBack }}</v>
                                </v>
                                <v class="dcb">
                                    <v class="gpy">退款推荐佣金</v>
                                    <v class="gp1">-{{ incomeAnalysis.recommendCommissionInDrawBack || 0 }}</v>
                                </v>
                            </block>
                            <v class="dcb" v-if="isSiteCommission">
                                <v class="gpy">退款自提点佣金</v>
                                <v class="gp1">-{{ incomeAnalysis.siteBonusBackByRefund }}</v>
                            </v>
                        </v>
                    </v>
                    <v class="gpt" v-else-if="isSiteCommission">
                        <v class="gpu">
                            <v class="gpw">收入</v>
                            <v class="dcb">
                                <v class="gpy">自提点佣金</v>
                                <v class="gp1">+{{ incomeAnalysis.siteBonusIn }}</v>
                            </v>
                        </v>
                        <v class="gpv">
                            <v class="gpw">支出</v>
                            <v class="dcb">
                                <v class="gpy">自提点佣金回收</v>
                                <v class="gp1">-{{ incomeAnalysis.siteBonusBackByRefund }}</v>
                            </v>
                        </v>
                    </v>
                    <v class="goz" v-else-if="!showMallHelpSell">
                        <v class="go1">
                            <v class="go2">{{ incomeAnalysis.totalIncome }}</v>
                            <v class="go4 gpz">
                                <text>总收入</text>
                                <v @tap.native="showIncomeSubsidyHint" class="gpa" v-if="subsidyNumber > 0">
                                    <v class="gpb" v-if="incomeSubsidyHintVisible">
                                        <v>
                                            含平台补贴
                                            <text>{{ subsidyNumber }}</text>
                                            元
                                        </v>
                                        <v v-if="couponCount">，共使用红包{{ couponCount }}个</v>
                                        <v @tap.native.stop.prevent="hideIncomeSubsidyHint" class="gpc"></v>
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v class="go1">
                            <v class="go2">{{ incomeAnalysis.totalRefundAmount }}</v>
                            <v class="go4">已退款</v>
                        </v>
                        <v class="go1">
                            <v class="go2">{{ incomeAnalysis.totalServiceFee }}</v>
                            <v @tap.native="jumpToFreeService" class="go4">
                                技术服务费
                                <text class="gpe">0.6%</text>
                                <v class="gpd"></v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <!-- parse <include src="d.wxml"></include> -->
            <block>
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
                                        <v @tap.native.stop.prevent="goToChat($event, { userNo: item.userNo })" class="fd9" :data-user-no="item.userNo">
                                            <v class="et">
                                                <text class="j2">{{ ownSellRecord.nickname }}</text>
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

                                <v @tap.native.stop.prevent="navToUserStatistic($event, { item })" class="gqv gra" :data-item="item">
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </s>
                    </v>
                    <v class="tt" v-if="!userList.length">
                        <bw hintText="暂无用户访问信息" type="search"></bw>
                    </v>
                </v>
            </block>
            <v class="gom gp2" v-if="followPathAnalyseVisible && isUserDataTab">
                <v class="gon">
                    <v class="gqg">跟团路径分析</v>
                    <v class="goo">
                        <v @tap.native="navToTrafficDictionary" class="gop">流量宝典</v>
                        <v class="goq"></v>
                    </v>
                </v>
                <v class="gp3" style="padding-bottom: 32rpx">
                    <v class="gp4">
                        <v class="gp5">
                            <v class="gp6">团访问人数</v>
                            <v class="gp7">{{ flowStatsAnalysisVO.uv }}</v>
                        </v>
                        <v class="gp5">
                            <v class="gp6">商品访问人数</v>
                            <v class="gp7">{{ flowStatsAnalysisVO.goodsImprUv }}</v>
                        </v>
                        <v class="gp5">
                            <v class="gp6">下单页访问人数</v>
                            <v class="gp7">{{ flowStatsAnalysisVO.orderPageUv }}</v>
                        </v>
                        <v class="gp5">
                            <v class="gp6">支付人数</v>
                            <v class="gp7">{{ flowStatsAnalysisVO.orderUserCnt }}</v>
                        </v>
                        <v class="gp8">
                            <v class="gp9">
                                <v class="gp_">转化率</v>
                                <v class="gp-">{{ flowStatsAnalysisVO.activityUvGoodsImprUvRate }}%</v>
                            </v>
                            <v class="gp9">
                                <v class="gp_">转化率</v>
                                <v class="gp-">{{ flowStatsAnalysisVO.goodsImprUvOrderPageUvRate }}%</v>
                            </v>
                            <v class="gp9">
                                <v class="gp_">转化率</v>
                                <v class="gp-">{{ flowStatsAnalysisVO.orderPageUvOrderUserCntRate }}%</v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="gom gki" v-if="userSortVisible && isUserDataTab">
                <v class="gon">
                    <v class="gqg">用户分类</v>
                    <v class="goo">
                        <v @tap.native="nvToUserProfile" class="gop">用户画像</v>
                        <v class="goq"></v>
                    </v>
                </v>
                <v class="user-sort__type-container">
                    <v class="gqa">
                        <v class="gqb">
                            <v>已下单用户</v>
                            <v
                                @tap.native="handleUserAnalyseHint($event, { hintType: USER_ANALYSE_HINT_TYPE.NEW_OLD_USER })"
                                class="gqc"
                                :data-hint-type="USER_ANALYSE_HINT_TYPE.NEW_OLD_USER"
                            ></v>
                        </v>
                        <v class="goz go0">
                            <e @onImpr="orderUserAnalysisImprLogger" observerClass="ca2"></e>
                            <v @tap.native="jumpToUserStatistic($event, { userType: USER_TYPE.NEW })" class="go1" :data-user-type="USER_TYPE.NEW">
                                <v class="go4">
                                    新用户
                                    <v class="go5"></v>
                                </v>
                                <v class="go2">{{ orderUserAnalysis.newCount }}</v>
                            </v>
                            <v @tap.native="jumpToUserStatistic($event, { userType: USER_TYPE.OLD })" class="go1" :data-user-type="USER_TYPE.OLD">
                                <v class="go4">
                                    老用户
                                    <v class="go5"></v>
                                </v>
                                <v class="go2">{{ orderUserAnalysis.oldDriverCount }}</v>
                            </v>
                            <v @tap.native="jumpToUserStatistic($event, { userType: USER_TYPE.RETURN })" class="go1" :data-user-type="USER_TYPE.RETURN">
                                <v class="go4">
                                    回流用户
                                    <v class="go5"></v>
                                </v>
                                <v class="go2">{{ orderUserAnalysis.backCount }}</v>
                            </v>
                        </v>
                    </v>
                    <v class="gqa">
                        <v class="gqb">
                            <v>潜力下单用户</v>
                            <v
                                @tap.native="handleUserAnalyseHint($event, { hintType: USER_ANALYSE_HINT_TYPE.POTENTIAL_USER })"
                                class="gqc"
                                :data-hint-type="USER_ANALYSE_HINT_TYPE.POTENTIAL_USER"
                            ></v>
                        </v>
                        <v class="goz go0">
                            <e @onImpr="potentialUserImprLogger" observerClass="ca2"></e>
                            <v
                                @tap.native="navToPotentialUser($event, { userType: POTENTIAL_USER_TYPE.NON_ACTIVATE_USER_CNT })"
                                class="go1"
                                :data-user-type="POTENTIAL_USER_TYPE.NON_ACTIVATE_USER_CNT"
                            >
                                <v class="go4">
                                    待激活用户
                                    <v class="go5"></v>
                                </v>
                                <v class="go2">{{ potentialUserAnalysisVO.nonActivateUserCnt }}</v>
                            </v>
                            <v
                                @tap.native="navToPotentialUser($event, { userType: POTENTIAL_USER_TYPE.HIGH_POTENTIAL_USER_CNT })"
                                class="go1"
                                :data-user-type="POTENTIAL_USER_TYPE.HIGH_POTENTIAL_USER_CNT"
                            >
                                <v class="go4">
                                    高潜下单用户
                                    <v class="go5"></v>
                                </v>
                                <v class="go2">{{ potentialUserAnalysisVO.highPotentialUserCnt }}</v>
                            </v>
                            <v
                                @tap.native="navToPotentialUser($event, { userType: POTENTIAL_USER_TYPE.REPEAT_ORDER_USER_CNT })"
                                class="go1"
                                :data-user-type="POTENTIAL_USER_TYPE.REPEAT_ORDER_USER_CNT"
                            >
                                <v class="go4">
                                    复购用户
                                    <v class="go5"></v>
                                </v>
                                <v class="go2">{{ potentialUserAnalysisVO.repeatOrderUserCnt }}</v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <block v-if="isTotalTab">
                <v class="gom go9" v-if="orderAmountYuan">
                    <v class="gon">
                        多多商品库进货
                        <a
                            @tap.native="setDataBooleanChange($event, { path: 'showSupplyDes' })"
                            data-path="showSupplyDes"
                            src="https://promotion.pddpic.com/promo/ktt/wx/6c3a.png.slim.png"
                            vClass="dux"
                        ></a>
                    </v>
                    <v class="go-">
                        <v class="goz go0">
                            <v class="go1">
                                <v class="go4">订单金额</v>
                                <v class="go2">{{ orderAmountYuan }}</v>
                            </v>
                            <v class="go1">
                                <v class="go4">退款金额</v>
                                <v class="go2">{{ orderRefundAmountYuan }}</v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="gom gqd" v-if="isSiteCommission">
                    <v class="gon">
                        <v class="gqg">自提点佣金数据统计</v>
                        <v @tap.native="jumpToOrderDetail" class="goo">
                            <v class="gop">查看</v>
                            <v class="goq"></v>
                        </v>
                    </v>
                    <v class="go-">
                        <v class="gor">
                            <v class="gos">
                                <v class="got">自提点佣金</v>
                                <v class="gou">
                                    <text class="gov">¥</text>
                                    {{ incomeAnalysis.siteBonusRealIn }}
                                </v>
                            </v>
                        </v>
                        <v class="goz">
                            <v class="go1">
                                <v class="go2">{{ incomeAnalysis.siteBonusManageOrderCount }}</v>
                                <v class="go4">跟团总数</v>
                            </v>
                            <v class="go1">
                                <v class="go2">{{ incomeAnalysis.siteBonusManageOrderTotalAmount }}</v>
                                <v class="go4">订单总金额</v>
                            </v>
                            <v class="go1">
                                <v class="go2">{{ incomeAnalysis.bonusPercentConfig }}%</v>
                                <v class="go4">当前佣金比例</v>
                            </v>
                        </v>
                        <v class="awe">
                            <v @tap.native="nvToMentionCommissionDetail" class="go7">查看自提点详情</v>
                            <v class="go8"></v>
                        </v>
                    </v>
                </v>
                <v class="gom gqf" v-if="isSetMentionCommission">
                    <v class="gon">
                        <v class="gqg">
                            <v>自提点佣金支出</v>
                            <v class="gqh"></v>
                            <v class="gqi" v-if="incomeAnalysis.bonusPercentConfig">每单{{ incomeAnalysis.bonusPercentConfig }}%提成</v>
                        </v>
                    </v>
                    <v class="go-">
                        <v class="goz go0 go6">
                            <v class="go1">
                                <v class="go2">{{ incomeAnalysis.siteBonusManageUserNum }}</v>
                                <v class="go4">自提点管理员(人)</v>
                            </v>
                            <v class="go1">
                                <v class="go2">{{ incomeAnalysis.siteBonusOrderTotalAmount }}</v>
                                <v class="go4">订单总额</v>
                            </v>
                            <v class="go1">
                                <v class="go2">{{ incomeAnalysis.siteBonusRealOut }}</v>
                                <v class="go4">奖励支出</v>
                            </v>
                        </v>
                        <v class="awe">
                            <v @tap.native="goToCaptainDetail" class="go7">查看自提点详情</v>
                            <v class="go8"></v>
                        </v>
                    </v>
                </v>
            </block>
            <v
                class="gom order-data"
                v-if="!isSiteCommission && (isSecondLevelHelpSell || isCopyCopyMiddleOwner || !isShareHelpSellActivity || (isShareSelfSell && isTotalTab)) && !isUserDataTab"
            >
                <v class="gon">
                    <v class="gqg">订单数据</v>
                    <e @onImpr="participationAnalyseImprLogger">
                        <v @tap.native="jumpToOrderDetailFromMall" class="goo">
                            <v class="gop">查看</v>
                            <v class="goq"></v>
                        </v>
                    </e>
                </v>
                <v class="go-">
                    <v class="gor">
                        <v class="gos">
                            <v class="got">跟团订单数</v>
                            <v class="gou">{{ participationAnalysis.orderCount }}</v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="gom gqk" v-if="isShareHelpSell">
                <v class="gon">
                    <v class="gqg">分享帮卖佣金分析</v>
                    <v @tap.native="nvToCommissionDetail" class="goo" v-if="!isThirdLevelHelpSell">
                        <v class="gop">查看</v>
                        <v class="goq"></v>
                    </v>
                </v>
                <v class="go-">
                    <v class="gor">
                        <v class="gos">
                            <v class="got">分享帮卖佣金</v>
                            <v class="gou">
                                <text class="gov">¥</text>
                                {{ incomeAnalysis.commissionInWithoutDrawBack }}
                            </v>
                        </v>
                    </v>
                    <v class="goz">
                        <v class="go1">
                            <v class="go2">{{ participationAnalysis.visitCount }}</v>
                            <v class="go4">查看人数</v>
                        </v>
                        <v class="go1">
                            <v class="go2">{{ participationAnalysis.orderCount }}</v>
                            <v class="go4">跟团单数</v>
                        </v>
                        <v class="go1">
                            <v class="go2">{{ incomeAnalysis.helpSellOrderAmount }}</v>
                            <v class="go4">订单总额</v>
                        </v>
                        <v class="go1">
                            <v class="go2">{{ participationAnalysis.rateRange }}%</v>
                            <v class="go4">当前佣金比例</v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="gom gql" v-if="!isSiteCommission && (isSelfTab || (isNormalActivity && isUserDataTab))">
                <v class="gon">开团通知分析</v>
                <v class="go-">
                    <v class="goz go0 go6">
                        <v class="go1">
                            <v class="go2">{{ pushMsgAnalysis.uv || 0 }}</v>
                            <v class="go4">团访问人数</v>
                        </v>
                        <v class="go1">
                            <v class="go2">{{ pushMsgAnalysis.orderUserCnt || 0 }}</v>
                            <v class="go4">跟团人数</v>
                        </v>
                        <v class="go1">
                            <v class="go2">{{ pushMsgAnalysis.orderAmt || 0 }}</v>
                            <v class="go4">下单金额</v>
                        </v>
                    </v>
                </v>
            </v>
            <!-- parse <include src="c/a.wxml" v-if="(!isSiteCommission&&isHelpDistribution&&isTotalTab)"></include> -->
            <block v-if="!isSiteCommission && isHelpDistribution && isTotalTab">
                <v class="gom gqm">
                    <v class="gon">
                        <v class="gqg">复制帮卖佣金分析</v>
                        <v @tap.native="nvToCommissionDetail" class="goo">
                            <v class="gop">查看</v>
                            <v class="goq"></v>
                        </v>
                    </v>
                    <v class="go-">
                        <v class="gor">
                            <v class="gos">
                                <v class="got">帮卖收入</v>
                                <v class="gou">
                                    <text class="gov">¥</text>
                                    {{ incomeAnalysis.helpSellCommissionIn || 0 }}
                                </v>
                            </v>
                        </v>
                        <v class="goz">
                            <v class="go1">
                                <v class="go2">{{ participationAnalysis.orderCount || 0 }}</v>
                                <v class="go4">跟团订单数</v>
                            </v>
                            <v class="go1">
                                <v class="go2">{{ participationAnalysis.orderTotAmtYuan || 0 }}</v>
                                <v class="go4">订单总金额</v>
                            </v>
                            <v class="go1" v-if="participationAnalysis.supplyType === SUPPLY_TYPE.FIXED">
                                <v class="go2">{{ participationAnalysis.rateRange || 0 }}%</v>
                                <v class="go4">当前佣金比例</v>
                            </v>
                            <v class="go1" v-else>
                                <v class="go2">{{ participationAnalysis.deltaPriceRange || 0 }}</v>
                                <v class="go4">当前佣金</v>
                            </v>
                        </v>
                    </v>
                </v>
            </block>
            <v class="gom gqx" v-if="showHelpSellCaptainRank && (isTotalTab || isHelpSellTab) && helpSellerList.length">
                <v class="gon">帮卖团长分析</v>
                <v class="exs" v-if="isTotalTab || isHelpSellTab">
                    <v class="c24">
                        <text class="ext">排名/团长</text>
                        <text class="ext">支付金额/退款</text>
                        <text class="ext">帮卖佣金</text>
                    </v>
                    <s @loadMore="getRankStat" :hasMore="rankStatHasMore" :loading="pendingGetRankList" noMoreBgColor="#fff" noMoreText="" :rootMargin="200">
                        <v
                            @tap.native="nvToHelpSellerCommissionDetail($event, { userNo: item.userNo })"
                            class="ack"
                            :data-user-no="item.userNo"
                            v-for="(item, index) in helpSellerList"
                            :key="index"
                        >
                            <v class="exu">
                                <v :class="'exv __' + ('rank-' + item.rankNo)" v-if="index < 3"></v>
                                <v class="exv" v-else>{{ ownSellRecord.rankNo }}</v>
                                <v class="left">
                                    <j
                                        @tap.native.stop.prevent="gotoCaptainPage($event, { userNo: item.userNo })"
                                        :data-user-no="item.userNo"
                                        externalClass="exw"
                                        :src="item.avatar"
                                    ></j>
                                </v>
                                <v class="right">
                                    <v class="exx">
                                        {{ item.nickname }}
                                        <text v-if="item.remark">{{ item.remark }}</text>
                                    </v>
                                </v>
                            </v>

                            <v class="exy">
                                <v class="elu">¥{{ item.sellAmountYuan }}</v>
                                <v class="ry">退¥{{ item.refundAmountYuan }}</v>
                            </v>

                            <v class="exz">
                                ¥{{ item.commissionYuan }}
                                <v class="asx"></v>
                            </v>
                        </v>
                    </s>
                    <v class="awe" v-if="showMoreShareHelpSeller">
                        <v @tap.native="navToHelpSellerRankList" class="go7">查看全部</v>
                        <v class="go8"></v>
                    </v>
                </v>
            </v>
            <v class="gom gqp" v-if="showActivityUserStatistic && isUserDataTab && (showSearchInput || userList.length)">
                <v class="gon">用户明细</v>
                <v class="dac">提示：仅展示近一年用户明细数据</v>
                <e @onImpr="actUserStatisticImprLogger">
                    <v class="t7" v-if="showSearchInput">
                        <eg
                            @onSearch="handleSearchUser"
                            exClsSearchAreaClass="epl"
                            exClsSearchClass="bys"
                            inputClass="search-input"
                            placeholder="搜索用户昵称"
                            placeholderStyle="color: #9C9C9C"
                        ></eg>
                    </v>
                    <v class="gqq" v-if="userList.length">
                        <s @loadMore="getUserStat" :hasMore="userStatHasMore" :loading="pendingGetUserList" noMoreBgColor="#fff" noMoreText="" :rootMargin="200">
                            <v class="gqr" v-for="(item, index) in userList" :key="index">
                                <v class="gqs">
                                    <bv :avatarUrl="item.avatar" externalClass="gl9" :userNo="item.userNo"></bv>
                                    <v class="fgx">
                                        <v @tap.native.stop.prevent="goToChat($event, { userNo: item.userNo })" class="fd9" :data-user-no="item.userNo">
                                            <v class="et">
                                                <text class="j2">{{ ownSellRecord.nickname }}</text>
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
                                        <v @tap.native.stop.prevent="navToUserStatistic($event, { item })" class="dl" :data-item="item">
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
                                            <v class="gqu"></v>
                                        </v>
                                    </v>
                                </v>

                                <v class="gqv">
                                    <text class="gqw lz" v-if="item.hasOrder">已跟团</text>
                                    <text class="gqw" v-else>未跟团</text>
                                </v>
                            </v>
                        </s>
                    </v>
                    <v class="tt" v-if="showSearchInput && !userList.length">
                        <bw hintText="暂无搜索结果" type="search"></bw>
                    </v>
                </e>
            </v>
            <t></t>
            <ud @close="closeRequestDialog" :content="requestTip.content" :title="requestTip.title" v-if="requestTip.visible"></ud>
            <c @close="hideStatIncomeHint" :showClose="false" v-if="statIncomeHintVisible">
                <v class="gqy">
                    <v class="dd">
                        <text v-if="isDistribution || isShareSelfSell">帮卖团长佣金支出有10分钟左右延迟，请耐心等待，佣金收入以团员实付订单金额计算</text>
                        <text v-else-if="isHelpDistribution || isShareHelpSell">帮卖佣金收入到账有10分钟左右延迟，请耐心等待，佣金收入以团员实付订单金额计算</text>
                        <text v-else-if="isCopyCopyMiddleOwner">帮卖佣金到账/支出有10分钟左右延迟，请耐心等待，佣金收入以团员实付订单金额计算</text>
                    </v>
                    <v @tap.native="hideStatIncomeHint" class="lm">知道了</v>
                </v>
            </c>
            <c :showClose="false" v-if="userAnalyseHintDialogVisible">
                <v class="gqz">
                    <v class="fxr">
                        <v class="t">{{ userAnalyseHint.title }}</v>
                        <v class="h1">{{ userAnalyseHint.subTitle }}</v>
                        <v class="dd">
                            <v class="ao5" v-for="(item, index) in userAnalyseHint.content" :key="index">
                                <v class="ly"></v>

                                <v>
                                    <text class="lj">{{ item.label }}</text>
                                    <text>{{ item.desc }}</text>
                                </v>
                            </v>
                            <text class="gre" v-if="userAnalyseHint.type === 2">*数据T+1更新</text>
                        </v>
                    </v>
                    <v @tap.native="hideUserAnalyseHintDialog" class="lm">知道了</v>
                </v>
            </c>
            <c @close="hideMallIncomeTip" :showClose="false" v-if="showMallIncomeTip">
                <v class="gqy">
                    <v class="dd">
                        <text class="bgq">帮卖佣金收入到账有10分钟左右延迟，请耐心等待，佣金收入以团员实付订单金额计算</text>
                    </v>
                    <v @tap.native="hideMallIncomeTip" class="lm">知道了</v>
                </v>
            </c>
            <c @close="setDataBooleanChange($event, { path: 'showSupplyDes' })" data-path="showSupplyDes" :showClose="false" v-if="showSupplyDes">
                <v class="grb">
                    <v class="t">多多商品库进货</v>
                    <v class="h9">
                        <text class="ll">进货订单金额：</text>
                        此团在多多商品库进货支付的总金额（包含退款金额）
                    </v>
                    <v class="h9">
                        <text class="ll">进货订单退款金额：</text>
                        此团在多多商品库已支付订单的退款金额
                    </v>
                    <v @tap.native="setDataBooleanChange($event, { path: 'showSupplyDes' })" class="lm" data-path="showSupplyDes">知道了</v>
                </v>
            </c>
            <v @tap.native="clickHideHighGuide" class="grc" v-if="showHighGuide">
                <a src="https://promotion.pddpic.com/promo/ktt/wx/e43c.png.slim.png" vClass="grd"></a>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../@babel/runtime/a');
var i = require('../../../c');
var a = require('../../$/a5');
var s = require('../../$/fp');
var o = require('../../$/fn');
var l = require('../../c');
require('../../../n/bh/a');
var n = require('../../$/kg');
var r = {
    data: {
        SUPPLY_TYPE: l.bK
    },
    nvToCommissionDetail() {
        (0, i.O)({
            url: i.L.commissionDetail,
            params: {
                sense_type: l.bm.COPY_HELP_SELL,
                collection_activity_no: this.collectionActivityNo
            }
        });
    }
};
var c = {
    NONE: 0,
    ALL: 1,
    SELF_SELL: 2,
    HELP_SELL: 3
};
var u = [
    {
        key: c.ALL,
        desc: '资金明细'
    },
    {
        key: c.NONE,
        desc: '用户数据'
    },
    {
        key: c.SELF_SELL,
        desc: '自卖数据'
    },
    {
        key: c.HELP_SELL,
        desc: '帮卖数据'
    }
];
var m = [
    {
        key: c.ALL,
        desc: '收入分析'
    },
    {
        key: c.NONE,
        desc: '用户数据'
    }
];
var h = {
    NEW_OLD_USER: 1,
    POTENTIAL_USER: 2
};
var p = e(
    e({}, h.NEW_OLD_USER, {
        title: '已下单用户',
        subTitle: '分析已下单用户构成，有助分析团购情况',
        content: [
            {
                label: '新用户',
                desc: ': 第一次参与跟团的用户'
            },
            {
                label: '老用户',
                desc: ': 已多次参与跟团的用户'
            },
            {
                label: '回流用户',
                desc: ': 上一次跟团在30天之前的用户'
            }
        ]
    }),
    h.POTENTIAL_USER,
    {
        title: '潜力下单用户',
        subTitle: '指有极大概率下单但仍未下单的用户',
        content: [
            {
                label: '待激活用户',
                desc: ': 近7日内，查看团购≥3次或分享团购，但未下单用户'
            },
            {
                label: '高潜下单用户',
                desc: ': 近7日内，将本团购商品加入购物车或收藏团购，但未下单的用户'
            },
            {
                label: '累计复购用户',
                desc: ': 在当前团订单数量≥2的用户'
            }
        ],
        type: h.POTENTIAL_USER
    }
);
var d = t(
    {
        data: {}
    },
    {
        getSwitchTabLogParams(t) {
            if (void 0 === t) {
                t = c.ALL;
            }
            var e = 4062018;
            switch (t) {
                case c.ALL:
                    e = 4062018;
                    break;
                case c.NONE:
                    e = 4990874;
                    break;
                case c.SELF_SELL:
                    e = 4062019;
                    break;
                case c.HELP_SELL:
                    e = 4062020;
            }
            return e;
        },
        getPotentialUserTypeLogParams(t) {
            if (void 0 === t) {
                t = l.bL.NON_ACTIVATE_USER_CNT;
            }
            var e = 4990875;
            switch (t) {
                case l.bL.NON_ACTIVATE_USER_CNT:
                    e = 4990875;
                    break;
                case l.bL.HIGH_POTENTIAL_USER_CNT:
                    e = 4990876;
                    break;
                case l.bL.REPEAT_ORDER_USER_CNT:
                    e = 4990877;
            }
            return e;
        },
        getOrderUserAnalysisLogParams(t) {
            if (void 0 === t) {
                t = l.aO.NEW;
            }
            var e = 3432421;
            switch (t) {
                case l.aO.NEW:
                    e = 3432421;
                    break;
                case l.aO.OLD:
                    e = 3432422;
                    break;
                case l.aO.RETURN:
                    e = 3432423;
            }
            return e;
        },
        bonusHintBarImprLogger() {
            this.$impr({
                page_el_sn: 3502814
            });
        },
        switchTabImprLogger() {
            var { topTab: t = [] } = this;
            t.forEach((t) => {
                this.$impr({
                    page_el_sn: this.getSwitchTabLogParams(t.key)
                });
            });
        },
        actUserStatisticImprLogger() {
            this.$impr({
                page_el_sn: 3432424
            });
        },
        potentialUserImprLogger() {
            Object.values(l.bL).forEach((t) => {
                this.$impr({
                    page_el_sn: this.getPotentialUserTypeLogParams(t)
                });
            });
        },
        orderUserAnalysisImprLogger() {
            Object.values(l.aO).forEach((t) => {
                this.$impr({
                    page_el_sn: this.getOrderUserAnalysisLogParams(t)
                });
            });
        },
        participationAnalyseImprLogger() {
            this.$impr({
                page_el_sn: 3432420
            });
        },
        incomeAnalyseImprLogger() {
            this.$impr({
                page_el_sn: 3432417
            });
        },
        bonusHintBarClickLogger() {
            this.$click({
                page_el_sn: 3502814
            });
        },
        switchTabClickLogger(t) {
            this.$click({
                page_el_sn: this.getSwitchTabLogParams(t)
            });
        },
        actUserStatisticClickLogger() {
            this.$click({
                page_el_sn: 3432424
            });
        },
        potentialUserClickLogger(t) {
            if (void 0 === t) {
                t = l.bL.NON_ACTIVATE_USER_CNT;
            }
            this.$click({
                page_el_sn: this.getPotentialUserTypeLogParams(t)
            });
        },
        orderUserAnalysisClickLogger(t) {
            if (void 0 === t) {
                t = l.aO.NEW;
            }
            this.$click({
                page_el_sn: this.getOrderUserAnalysisLogParams(t)
            });
        },
        participationAnalyseClickLogger() {
            this.$click({
                page_el_sn: 3432420
            });
        },
        incomeAnalyseClickLogger() {
            this.$click({
                page_el_sn: 3432417
            });
        }
    }
);
var v = t(
    {
        data: {}
    },
    {
        goToChat(t) {
            var { userNo: e } = (0, i.g)(t);
            (0, i.Y)({
                toUserNo: e
            });
        },
        navToCommissionToBePay() {
            var { collectionActivityNo: t, commissionDtos: e } = this;
            this.bonusHintBarClickLogger();
            (0, i.O)({
                url: i.L.commissionManager,
                params: {
                    collectionActivityNo: t,
                    actualCommission: e.actualCommission,
                    preCommissionCnt: e.preCommissionCnt,
                    preCommissionAmount: e.preCommissionAmount,
                    commission: e.commission
                }
            });
        },
        nvToUserProfile() {
            (0, i.O)({
                url: i.L.userProfile,
                params: {
                    collection_activity_no: this.$query.collection_activity_no
                }
            });
        },
        jumpToFreeService() {
            this.setData({
                showServiceChargesHint: false
            });
            if (this.checkPerm('service_charges')) {
                (0, i.T)({
                    pageName: 'ktt_free_charge'
                });
            }
        },
        navToHelpSellerRankList() {
            (0, i.O)({
                url: i.L.helpSellerRankList,
                params: {
                    collection_activity_no: this.collectionActivityNo
                }
            });
        },
        nvToHelpSellerCommissionDetail(t) {
            var { userNo: e } = (0, i.g)(t);
            (0, i.O)({
                url: i.L.commissionDetail,
                params: {
                    user_no: e,
                    sense_type: l.bm.COPY_HELP_SELL,
                    collection_activity_no: this.collectionActivityNo
                }
            });
        },
        gotoCaptainPage(t) {
            var { userNo: e } = (0, i.g)(t);
            (0, i.O)({
                url: i.L.captain,
                params: {
                    user_no: e
                }
            });
        },
        nvToMentionCommissionDetail() {
            (0, i.O)({
                url: i.L.commissionDetail,
                params: {
                    collection_activity_no: this.collectionActivityNo,
                    sense_type: l.bm.MENTION
                }
            });
        },
        jumpToDraw() {
            if (this.$getCurrentProxyUserNo()) {
                (0, i.h)({
                    title: '管理员不可提现团长资金',
                    icon: 'none'
                });
            } else {
                this.incomeAnalyseClickLogger();
                (0, i.O)({
                    url: i.L.finance
                });
            }
        },
        jumpToOrderDetail() {
            var { collectionActivityNo: t, isShareSell: e, isSiteCommission: a } = this;
            if (t && this.checkPerm('order_management')) {
                this.participationAnalyseClickLogger();
                (0, i.O)({
                    url: i.L.orderManage,
                    params: {
                        collection_activity_no: t,
                        is_share_sell: e ? '1' : '',
                        is_site_commission: a ? '1' : ''
                    }
                });
            }
        },
        jumpToUserStatistic(t) {
            var { userType: e } = (0, i.g)(t);
            var { collectionActivityNo: a } = this;
            this.orderUserAnalysisClickLogger(e);
            (0, i.O)({
                url: i.L.incomeStatisticUser,
                params: {
                    collection_activity_no: a,
                    type: e
                }
            });
        },
        goToCaptainDetail() {
            var { incomeAnalysis: t, collectionActivityNo: e } = this;
            var { siteBonusManageUserNum: a = 0, siteBonusOrderTotalAmount: s = 0, siteBonusRealOut: o = 0 } = t;
            var { bonusPercentConfig: l = '' } = this.incomeAnalysis;
            (0, i.O)({
                url: i.L.mentionAddressSalary,
                params: {
                    collection_activity_no: e,
                    manage_num: a,
                    order_total_amount: s,
                    bonus_out: o,
                    bonus_percent_config: l
                }
            });
        },
        navToTrafficDictionary() {
            (0, i.T)({
                pageName: 'ktt_traffic_dictionary'
            });
        },
        navToPotentialUser(t) {
            var { userType: e } = (0, i.g)(t);
            var { collectionActivityNo: a } = this;
            this.potentialUserClickLogger(e);
            (0, i.O)({
                url: i.L.potentialUser,
                params: {
                    collection_activity_no: a,
                    type: e
                }
            });
        },
        navToUserStatistic(t) {
            var { item: e } = (0, i.g)(t);
            var { collectionActivityNo: a } = this;
            (0, i.O)({
                url: i.L.userStatistic,
                params: {
                    collection_activity_no: a,
                    user_no: e.userNo,
                    nick_name: e.nickname,
                    attract_count: e.attractCount,
                    avatar: e.avatar,
                    vip_tag_img: e.vipTagImg,
                    visit_count: e.visitCount,
                    activity_text: e.activityText
                }
            });
        }
    }
);
var S = t(
    {
        data: {
            statIncomeHintVisible: false,
            incomeSubsidyHintVisible: false,
            requestTip: {
                visible: false,
                title: '佣金由供货团长手动发放',
                content: '若供货团长不发放，则供货团结束5个自然日后自动发放'
            },
            userAnalyseHintDialogVisible: false,
            userAnalyseHint: p[h.NEW_OLD_USER]
        }
    },
    {
        handleUserAnalyseHint(t) {
            var { hintType: e } = (0, i.g)(t);
            this.setData({
                userAnalyseHint: p[e]
            });
            this.showUserAnalyseHintDialog();
        },
        showStatIncomeHint() {
            this.setData({
                statIncomeHintVisible: true
            });
        },
        hideStatIncomeHint() {
            this.setData({
                statIncomeHintVisible: false
            });
        },
        showIncomeSubsidyHint() {
            this.setData({
                incomeSubsidyHintVisible: true
            });
        },
        hideIncomeSubsidyHint() {
            this.setData({
                incomeSubsidyHintVisible: false
            });
        },
        openRequestDialog() {
            this.setData({
                'requestTip.visible': true
            });
        },
        closeRequestDialog() {
            this.setData({
                'requestTip.visible': false
            });
        },
        showUserAnalyseHintDialog() {
            this.setData({
                userAnalyseHintDialogVisible: true
            });
        },
        hideUserAnalyseHintDialog() {
            this.setData({
                userAnalyseHintDialogVisible: false
            });
        }
    }
);
var y = t(
    {
        data: {
            userProfileEntryVisible: true,
            userSortVisible: false,
            followPathAnalyseVisible: false
        }
    },
    {
        initTobTab() {
            var { isDistribution: t, isHelpDistribution: e, isShareSelfSell: i, isShareHelpSell: a, isNormalActivity: s, isSiteCommission: o, fromMall: l } = this;
            l
                ? this.setData({
                      topTab: m
                  })
                : o
                ? this.setData({
                      topTab: []
                  })
                : t || i
                ? this.setData({
                      topTab: u
                  })
                : e
                ? this.setData({
                      topTab: u.reduce((t, e) => ([c.ALL, c.NONE].includes(e.key) && t.push(e), t), [])
                  })
                : a
                ? this.setData({
                      topTab: []
                  })
                : s &&
                  this.setData({
                      topTab: u.reduce((t, e) => ([c.ALL, c.NONE].includes(e.key) && t.push(e), t), [])
                  });
        },
        getAuth(t) {
            if (void 0 === t) {
                t = [];
            }
            var e = {};
            (t || []).forEach((t) => {
                if (t === l.bM.COPY_HS_COPY_OWNER_SHARE_HS_OWNER) {
                    Object.assign(e, {
                        isSecondLevelHelpSell: true,
                        isShareHelpSellActivity: true
                    });
                }
                if (t === l.bM.COPY_HS_SHARE_HS_PARTNER) {
                    Object.assign(e, {
                        isHelpDistribution: false,
                        isShareHelpSell: true,
                        isShareHelpSellActivity: true,
                        isThirdLevelHelpSell: true
                    });
                }
                if (t === l.bM.COPY_COPY_MIDDLE_OWNER) {
                    Object.assign(e, {
                        isCopyCopyMiddleOwner: true
                    });
                }
                if (t === l.bM.COPY_COPY_PARTNER) {
                    Object.assign(e, {
                        isCopyCopyPartner: true
                    });
                }
            });
            return e;
        },
        initListAuth() {
            var {
                isSiteCommission: t,
                isDistribution: e,
                isShareSelfSell: i,
                isCopyCopyMiddleOwner: a,
                isShareHelpSell: s,
                fromMall: o,
                isThirdLevelHelpSell: l,
                isUserDataTab: n
            } = this;
            var r = n && !t && !s && !l && !o;
            var c = e || i || a;
            this.setData({
                showActivityUserStatistic: r,
                showHelpSellCaptainRank: !!c
            });
            if (this.showActivityUserStatistic || this.fromMall) {
                this.getUserStat();
            }
            if (this.showHelpSellCaptainRank) {
                this.getRankStat();
            }
        },
        initFollowPathAnalyseVisible() {
            var { isDistribution: t, isHelpDistribution: e, isCopyCopyMiddleOwner: i, isShareSelfSell: a, isNormalActivity: s } = this;
            var o = t || e || i || a || s;
            this.setData({
                followPathAnalyseVisible: o
            });
        },
        initUserSortVisible() {
            var { isDistribution: t, isHelpDistribution: e, isCopyCopyMiddleOwner: i, isShareSelfSell: a, isNormalActivity: s } = this;
            var o = t || e || i || a || s;
            this.setData({
                userSortVisible: o
            });
        }
    }
);
function g(t, e) {
    var { is_site_commission: a = '', is_set_mention_commission: s = '', is_share_sell: o = '', is_share_help_captain: l = '' } = t || {};
    var n = e === i.cm.DISTRIBUTION;
    var r = e === i.cm.DISTRIBUTION_HELPER;
    var c = e === i.cm.SHRAE_HELP_SELL;
    return {
        isDistribution: n,
        isHelpDistribution: r,
        isShareHelpSellActivity: c,
        isShareSell: !!o,
        isShareSelfSell: c && l,
        isShareHelpSell: c && o,
        isSetMentionCommission: !!s,
        isSiteCommission: !!a,
        isNormalActivity: e === i.cm.NORMAL
    };
}
var _ = (0, i._)(function (e, a) {
    if (void 0 === a) {
        a = {};
    }
    return (0, i.b)(
        t(
            t(
                {
                    url: '/api/ktt/papeete/activity/mall/statistics',
                    $s: true,
                    $c: true,
                    method: 'GET'
                },
                a
            ),
            {},
            {
                data: {
                    activityNo: e
                }
            }
        )
    ).catch(i.e);
});
(0, a.p)({
    mixins: [i.h9, r, d, v, S, y, i.jy, i.gl, i.gZ],
    pageProperties: l.bN,
    pageNumOfGetUser: 1,
    pageNumOfGetRank: 1,
    searchUser: false,
    data: t(
        {},
        {
            ACTIVITY_TYPE: i.cm,
            USER_ANALYSE_HINT_TYPE: h,
            USER_TYPE: l.aO,
            POTENTIAL_USER_TYPE: l.bL,
            MEMBER_ACTIVITY_TYPE: s.M,
            rankStatHasMore: true,
            userStatHasMore: true,
            incomeAnalysis: {},
            pushMsgAnalysis: {},
            participationAnalysis: {},
            orderUserAnalysis: {},
            potentialUserAnalysisVO: {},
            flowStatsAnalysisVO: {},
            mentionAddressAnalysis: {},
            siteIncomeAnalysis: {},
            siteParticipationAnalysis: {},
            orderAmountYuan: '',
            orderRefundAmountYuan: '',
            userList: [],
            helpSellerList: [],
            topTab: [],
            activeTab: u[0].key,
            activityType: 0,
            isSiteCommission: false,
            isSetMentionCommission: false,
            showActivityUserStatistic: false,
            showHelpSellCaptainRank: false,
            isTotalTab: true,
            isUserDataTab: false,
            commissionDtos: {},
            isDistribution: false,
            isHelpDistribution: false,
            isShareHelpSellActivity: false,
            isShareSelfSell: false,
            isShareHelpSell: false,
            userKeyword: '',
            showSearchInput: false,
            shareHelpSellCommissionAnalyse: {
                commissionInAmountYuan: '0',
                helpSellOrderCnt: 0,
                helpSellOrderAmtYuan: '0',
                shareCount: 0
            },
            isSecondLevelHelpSell: false,
            isThirdLevelHelpSell: false,
            pendingGetUserList: false,
            pendingGetRankList: false,
            mallInfo: {},
            showMallHelpSell: false,
            showHelpSellOther: false,
            isShareSell: false,
            collectionActivityNo: '',
            fromMall: false,
            showHighGuide: false,
            freqShowStore: {
                showHighPotentialUserGuide: false
            }
        }
    ),
    userListHelper: null,
    onLoad() {
        this.userListHelper = new i.ap({
            uniqueKey: 'userNo'
        });
        var { collection_activity_no: t } = this.$query;
        var e = !!this.$query.from_mall;
        this.collectionActivityNo = t;
        this.setData({
            fromMall: e,
            collectionActivityNo: t
        });
        e ? this.initMall(t) : this.init(t);
        this.checkHighUserGuide();
    },
    checkHighUserGuide: (0, i._)(function () {
        var that = this;
        var { activeTab: e } = that.$query;
        return (0, i.D)(function () {
            if (void 0 !== e) {
                that.setData({
                    activeTab: Number(e),
                    isUserDataTab: Number(e) === c.NONE
                });
                return (0, i.D)(function () {
                    if (Number(e) === c.NONE) {
                        return (0, i.f)(that.checkFrequencyShow(['showHighPotentialUserGuide']), function () {
                            var { freqShowStore: e } = that;
                            var i = e.showHighPotentialUserGuide;
                            that.setData({
                                showHighGuide: i
                            });
                        });
                    }
                });
            }
        });
    }),
    jumpToOrderDetailFromMall() {
        var { collection_activity_no: t } = this.$query;
        var { isShareSell: e, isSiteCommission: a } = this;
        if (t && this.checkPerm('order_management')) {
            this.participationAnalyseClickLogger();
            (0, i.O)({
                url: i.L.orderManage,
                params: {
                    group_type: o.G.mall,
                    collection_activity_no: t,
                    is_share_sell: e ? '1' : '',
                    is_site_commission: a ? '1' : ''
                }
            });
        }
    },
    initMall: (0, i._)(function (t) {
        var e;
        var a;
        var s;
        var o;
        var l;
        var r;
        var c;
        var u;
        var m;
        var h;
        var p;
        var d;
        var v;
        var S;
        var y;
        var g;
        var A;
        var b;
        var L;
        var that = this;
        return (0, i.f)((0, n.f)(t), function (n) {
            return (0, i.f)(_(t), function (_) {
                var N = (null === (e = null == _ ? void 0 : _.result) || void 0 === e ? void 0 : e.userVo) || {};
                that.setData({
                    userVo: N
                });
                if ((null == n ? void 0 : n.result) && (null == _ ? void 0 : _.result)) {
                    var { enableHelpSell: f } = (null == n ? void 0 : n.result) || {};
                    var { supplyVo: D, helpSellVo: k, baseVo: O } = (null == _ ? void 0 : _.result) || {};
                    var H =
                        f ||
                        parseFloat((null == D ? void 0 : D.helpSellAmount) || '') > 0 ||
                        ((null === (a = null == k ? void 0 : k.commissionStatisticVolist) || void 0 === a ? void 0 : a.length) || 0) > 0;
                    f ||
                    parseFloat((null == D ? void 0 : D.helpSellAmount) || '') > 0 ||
                    ((null === (s = null == k ? void 0 : k.commissionStatisticVolist) || void 0 === s ? void 0 : s.length) || 0) > 0
                        ? (that.setData({
                              showMallHelpSell: H
                          }),
                          that.solveMallStaticData(O, k, D),
                          that.initMallData(t))
                        : (that.setData({
                              showMallHelpSell: H
                          }),
                          that.setData({
                              'incomeAnalysis.actualIncome':
                                  null === (l = null === (o = null == _ ? void 0 : _.result) || void 0 === o ? void 0 : o.baseVo) || void 0 === l ? void 0 : l.totalIncome,
                              'incomeAnalysis.totalIncome': i.N.price(
                                  null === (c = null === (r = null == _ ? void 0 : _.result) || void 0 === r ? void 0 : r.baseVo) || void 0 === c ? void 0 : c.orderAmount,
                                  100
                              ),
                              'incomeAnalysis.totalRefundAmount': i.N.price(
                                  null === (m = null === (u = null == _ ? void 0 : _.result) || void 0 === u ? void 0 : u.baseVo) || void 0 === m ? void 0 : m.orderRefundAmount,
                                  100
                              ),
                              'incomeAnalysis.totalServiceFee':
                                  null === (p = null === (h = null == _ ? void 0 : _.result) || void 0 === h ? void 0 : h.supplyVo) || void 0 === p ? void 0 : p.totalServiceFee
                          }),
                          that.initMallData(t));
                } else {
                    that.setData({
                        'incomeAnalysis.actualIncome':
                            null === (v = null === (d = null == _ ? void 0 : _.result) || void 0 === d ? void 0 : d.baseVo) || void 0 === v ? void 0 : v.totalIncome,
                        'incomeAnalysis.totalIncome': i.N.price(
                            null === (y = null === (S = null == _ ? void 0 : _.result) || void 0 === S ? void 0 : S.baseVo) || void 0 === y ? void 0 : y.orderAmount,
                            100
                        ),
                        'incomeAnalysis.totalRefundAmount': i.N.price(
                            null === (A = null === (g = null == _ ? void 0 : _.result) || void 0 === g ? void 0 : g.baseVo) || void 0 === A ? void 0 : A.orderRefundAmount,
                            100
                        ),
                        'incomeAnalysis.totalServiceFee':
                            null === (L = null === (b = null == _ ? void 0 : _.result) || void 0 === b ? void 0 : b.supplyVo) || void 0 === L ? void 0 : L.totalServiceFee
                    });
                    that.initMallData(t);
                }
            });
        });
    }),
    solveMallStaticData(t, e, i) {
        var { totalIncome: a, orderCnt: s } = t || {};
        this.setData({
            'incomeAnalysis.actualIncome': a,
            'participationAnalysis.orderCount': s
        });
        var { commissionStatisticVolist: o = [] } = e || {};
        var { selfSellAmount: l, totalServiceFee: n, helpSellAmount: r, totalRefund: c, commissionStatisticVolist: u = [] } = i || {};
        var m = 0;
        var h = 0;
        var p = 0;
        u.forEach((t) => {
            var { commissionType: e } = t;
            switch (e) {
                case 3:
                    h += parseFloat((null == t ? void 0 : t.totalCommissionOut) || '') || 0;
                    break;
                case 1:
                    m += parseFloat((null == t ? void 0 : t.totalCommissionOut) || '') || 0;
                    break;
                case 4:
                    p += parseFloat((null == t ? void 0 : t.totalCommissionOut) || '') || 0;
            }
        });
        var d = 0;
        var v = 0;
        var S = 0;
        var y = 0;
        var g = 0;
        var _ = 0;
        o.forEach((t) => {
            var { commissionType: e } = t;
            switch (e) {
                case 3:
                    v += parseFloat((null == t ? void 0 : t.commissionIn) || '') || 0;
                    _ += parseFloat((null == t ? void 0 : t.commissionInBack) || '') || 0;
                    break;
                case 1:
                    d += parseFloat((null == t ? void 0 : t.commissionIn) || '') || 0;
                    y += parseFloat((null == t ? void 0 : t.commissionInBack) || '') || 0;
                    break;
                case 4:
                    S += parseFloat((null == t ? void 0 : t.commissionIn) || '') || 0;
                    g += parseFloat((null == t ? void 0 : t.commissionInBack) || '') || 0;
            }
        });
        this.setData({
            mallInfo: {
                mallIncome: l,
                mallHelpSellIncome: r,
                techOutcome: n,
                refundOutcome: c,
                helpSellOutcome: m.toFixed(2),
                helpSellRecommendOutcome: h.toFixed(2),
                helpSellOtherIncome: d.toFixed(2),
                recommendHelpSellIncome: v.toFixed(2),
                refundHelpSellOutcome: y.toFixed(2),
                refundRecommendOutcome: _.toFixed(2),
                specifiedHelpSellIncome: S.toFixed(2),
                refundSpecifiedOutcome: g.toFixed(2),
                captainOutcome: p.toFixed(2)
            },
            showHelpSellOther: parseFloat(d.toString()) > 0 || parseFloat(v.toString()) > 0 || parseFloat(S.toString()) > 0
        });
    },
    initMallData(e) {
        var i = parseInt(this.$query.activity_type, 10);
        var a = g(this.$query, i) || {};
        this.setData(
            t(
                {
                    collectionActivityNo: e,
                    activityType: i
                },
                a
            )
        );
        this.loadMallTabData();
        this.queryMyAdminPerm();
        this.queryTips();
        this.bD({
            fontSize: 26,
            maxWidth: 694
        });
    },
    init(e) {
        var { activeTab: i } = this.$query;
        var a = parseInt(this.$query.activity_type, 10);
        var s = g(this.$query, a) || {};
        this.setData(
            t(
                {
                    collectionActivityNo: e,
                    activityType: a
                },
                s
            )
        );
        var o = void 0 !== i ? Number(i) : u[0].key;
        this.loadTabData(o);
        this.getCouponStatisticsInfo({
            collectionActivityNo: this.collectionActivityNo,
            isDistribution: this.isDistribution,
            isShareSelfSell: this.isShareSelfSell
        });
        this.loadCommissionData();
        this.queryMyAdminPerm();
        this.queryTips();
        this.bD({
            fontSize: 26,
            maxWidth: 694
        });
    },
    loadMallTabData() {
        this.$showLoading({
            title: '数据加载中...',
            mask: true
        });
        this.initFollowPathAnalyseVisible();
        this.initUserSortVisible();
        this.initTobTab();
        this.initListAuth();
        this.$hideLoading();
    },
    loadTabData: (0, i._)(function (t) {
        var that = this;
        if (void 0 === t) {
            t = u[0].key;
        }
        that.$showLoading({
            title: '数据加载中...',
            mask: true
        });
        that.initFollowPathAnalyseVisible();
        that.initUserSortVisible();
        that.getCommodityWarehouseData();
        return (0, i.f)(
            that.getActivityStat({
                activityNo: that.collectionActivityNo,
                helpSellType: t
            }),
            function () {
                that.initTobTab();
                that.initListAuth();
                that.$hideLoading();
            }
        );
    }),
    getCommodityWarehouseData() {
        this.$baseRequest({
            url: '/api/ktt/papeete/activity/query/commodity_warehouse_data',
            $c: true,
            data: {
                activity_no: this.collectionActivityNo
            }
        }).then((t) => {
            var {
                result: { orderAmount: e, orderRefundAmount: a }
            } = t;
            if (void 0 !== e) {
                this.setData({
                    orderAmountYuan: i.N.price(e, 100),
                    orderRefundAmountYuan: i.N.price(a, 100)
                });
            }
        });
    },
    getActivityStat: (0, i._)(function (e) {
        var { activityNo: a, helpSellType: s } = e;
        var that = this;
        var n = {
            activityNo: a
        };
        if (s) {
            Object.assign(n, {
                helpSellType: s
            });
        }
        that.$baseRequest(
            t(
                t({}, l.bO),
                {},
                {
                    data: n
                }
            )
        )
            .then((t) => {
                var { result: e } = t;
                var i = e.orderUserAnalysis || {};
                var a = e.flowStatsAnalysisVo || {};
                var s = e.potentialUserAnalysisVo || {};
                that.setData({
                    orderUserAnalysis: i,
                    flowStatsAnalysisVO: a,
                    potentialUserAnalysisVO: s
                });
            })
            .catch(i.e);
        return (0, i.f)(
            that
                .$baseRequest(
                    t(
                        t({}, l.bP),
                        {},
                        {
                            data: n
                        }
                    )
                )
                .catch(i.e),
            function (t) {
                if (t) {
                    that.setData(that.formatActivityStat(t || {}));
                }
            }
        );
    }),
    formatActivityStat(e) {
        if (void 0 === e) {
            e = {};
        }
        var a = e.requestViewTypeList || [];
        var s = e.incomeAnalysis || {};
        var o = e.pushMsgAnalysis || {};
        var l = e.participationAnalysis || {};
        var { siteBonusPercentConfigMax: n = '', siteBonusPercentConfigMin: r = '', channelAndPlatCommission: c = '' } = s;
        var { maxRate: u, minRate: m, conversionRate: h, orderTotAmt: p, maxDeltaPrice: d = '0', minDeltaPrice: v = '0' } = l;
        var S = n === r ? n : r + '~' + n;
        Object.assign(l, {
            orderTotAmtYuan: i.N.price(p, 100),
            rateRange: u === m ? u : m + '~' + u,
            deltaPriceRange: d === v ? d : v + '-' + d,
            conversionRatePercent: Math.round(100 * (h || 0))
        });
        Object.assign(s, {
            bonusPercentConfig: S,
            channelAndPlatCommissionNumber: Number(c)
        });
        return t(
            t({}, this.getAuth(a)),
            {},
            {
                incomeAnalysis: s,
                pushMsgAnalysis: o,
                participationAnalysis: l,
                requestViewTypeList: a
            }
        );
    },
    loadCommissionData: (0, i._)(function () {
        var that = this;
        var { collectionActivityNo: a } = that;
        return (0, i.f)(
            that
                .$baseRequest(
                    t(
                        t({}, l.$),
                        {},
                        {
                            convertRequestToSnake: true,
                            data: {
                                activityNo: a,
                                needCommissionGroupingDetail: 1,
                                commissionTypeList: [1, 2, 3, 4, 5]
                            }
                        }
                    )
                )
                .catch(i.e),
            function (t) {
                if (t) {
                    that.setData({
                        commissionDtos: t.totalCommission || {}
                    });
                }
            }
        );
    }),
    getUserStat: (0, i._)(function () {
        var that = this;
        var { isShareHelpSellActivity: a, collectionActivityNo: s, userKeyword: o, userList: n, pendingGetUserList: r, userStatHasMore: c, activeTab: u } = that;
        if (!r && c && s) {
            that.setData({
                pendingGetUserList: true
            });
            var m = {
                activityNo: s,
                page: that.pageNumOfGetUser,
                size: 10,
                keyWord: o
            };
            if (a) {
                Object.assign(m, {
                    helpSellType: u
                });
            }
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, l.bQ),
                            {},
                            {
                                convertRequestToSnake: true,
                                data: m
                            }
                        )
                    )
                    .catch(i.e),
                function (t) {
                    if (t) {
                        var i = 1 === that.pageNumOfGetUser;
                        that.pageNumOfGetUser++;
                        var { list: a = [] } = t;
                        var s = that.userListHelper.formatListData(a || []).map(l.aQ);
                        var o = (i ? [] : n).concat(s);
                        that.setData({
                            userStatHasMore: a.length > 0,
                            userList: o,
                            showSearchInput: that.searchUser || o.length >= 10,
                            pendingGetUserList: false
                        });
                    } else {
                        that.setData({
                            pendingGetUserList: false
                        });
                    }
                }
            );
        }
    }),
    getUserStatFromFirstPage() {
        this.pageNumOfGetUser = 1;
        this.userListHelper.reset();
        this.setData({
            userStatHasMore: true
        });
        this.getUserStat();
    },
    getRankStat: (0, i._)(function () {
        var that = this;
        var { isSiteCommission: a, collectionActivityNo: s, isShareSelfSell: o, pendingGetRankList: n, rankStatHasMore: r, helpSellerList: c } = that;
        if (s && !n && !a && r) {
            that.setData({
                pendingGetRankList: true
            });
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, l.bR),
                            {},
                            {
                                convertRequestToSnake: true,
                                noErrorToast: true,
                                data: {
                                    activityNo: s,
                                    page: that.pageNumOfGetRank,
                                    size: o ? 4 : 10
                                }
                            }
                        )
                    )
                    .catch((t) => {
                        (0, i.h5)(t);
                    }),
                function (t) {
                    if (t) {
                        var { list: a = [] } = t || {};
                        var s = (a || []).map(
                            (t) => (
                                (t.sellAmountYuan = i.N.price(t.sellAmount, 100)),
                                (t.refundAmountYuan = i.N.price(t.refundAmount, 100)),
                                (t.commissionYuan = i.N.price(t.commission, 100)),
                                t
                            )
                        );
                        that.shouldHelpSellCaptainRankUpdate(a);
                        var l = 1 === that.pageNumOfGetRank;
                        that.pageNumOfGetRank++;
                        var n = (l ? [] : c).concat(s);
                        that.setData({
                            helpSellerList: o ? n.slice(0, 3) : n,
                            rankStatHasMore: !o && a.length > 0,
                            showMoreShareHelpSeller: o && n.length > 3,
                            pendingGetRankList: false
                        });
                    } else {
                        that.setData({
                            pendingGetRankList: false
                        });
                    }
                }
            );
        }
    }),
    getRankStatFromFirstPage() {
        this.pageNumOfGetRank = 1;
        this.setData({
            rankStatHasMore: true
        });
        this.getRankStat();
    },
    getCouponStatisticsInfo: (0, i._)(function (e) {
        var { collectionActivityNo: a, isDistribution: s, isShareSelfSell: o } = e;
        var that = this;
        if (!s && !o) {
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, l.bS),
                            {},
                            {
                                convertRequestToSnake: true,
                                data: {
                                    activityNo: a,
                                    couponType: 1
                                }
                            }
                        )
                    )
                    .catch(i.e),
                function (t) {
                    if (t) {
                        that.setData({
                            subsidyNumber: i.N.price(t.couponAmt, 100),
                            couponCount: t.couponCount
                        });
                    }
                }
            );
        }
    }),
    switchTab(t) {
        var { item: e } = (0, i.g)(t);
        var a = !!this.$query.from_mall;
        this.setData({
            activeTab: e.key,
            isTotalTab: e.key === c.ALL,
            isUserDataTab: e.key === c.NONE,
            isSelfTab: e.key === c.SELF_SELL,
            isHelpSellTab: e.key === c.HELP_SELL
        });
        if (!a) {
            this.loadTabData(e.key);
        }
        this.switchTabClickLogger(e.key);
    },
    handleSearchUser(t) {
        var { value: e } = (0, i.g)(t);
        this.searchUser = !!e;
        this.setData({
            userKeyword: e
        });
        this.getUserStatFromFirstPage();
    },
    rankListMap: {},
    rankAmountInfo: {
        maxRankNo: 0,
        maxSellAmount: 0
    },
    hasShowRankToast: false,
    shouldHelpSellCaptainRankUpdate(t) {
        if (1 === this.pageNumOfGetRank) {
            this.rankListMap = {};
            this.rankAmountInfo = {
                maxRankNo: 0,
                maxSellAmount: 0
            };
        }
        var e = false;
        (t || []).forEach((t) => {
            var { userNo: i, rankNo: a = Number.MIN_SAFE_INTEGER, sellAmount: s = Number.MAX_SAFE_INTEGER } = t;
            var { maxRankNo: o, maxSellAmount: l } = this.rankAmountInfo;
            (o && o > a) || (l && l < s)
                ? (e = true)
                : (this.rankAmountInfo = {
                      maxRankNo: a,
                      maxSellAmount: s
                  });
            if (i) {
                if (this.rankListMap[i]) {
                    return void (e = true);
                }
                this.rankListMap[i] = true;
            }
        }, []);
        if (e && !this.hasShowRankToast) {
            this.hasShowRankToast = true;
            this.$showToast({
                title: '排行榜数据已更新，可重新进入查看数据哦'
            });
        }
    },
    queryTips: (0, i._)(function () {
        var that = this;
        return (0, i.f)(
            that.$baseRequest(
                t(
                    t({}, i.gJ),
                    {},
                    {
                        data: {
                            page_id: that.pageProperties.page_sn + ''
                        }
                    }
                )
            ),
            function (t) {
                var { tipsVos: i = [] } = t || {};
                that.setData({
                    tipsVos: that.bF(that.tipsVos.concat(i), 'tipsType')
                });
            }
        );
    }),
    handleMallInComeMark() {
        var { showHelpSellOther: t } = this;
        if (t) {
            this.setData({
                showMallIncomeTip: true
            });
        }
    },
    hideMallIncomeTip() {
        this.setData({
            showMallIncomeTip: false
        });
    },
    clickHideHighGuide() {
        this.hideFrequencyShow('showHighPotentialUserGuide');
        this.setData({
            showHighGuide: false
        });
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.goj {
    padding-bottom: 0 !important;
}
.gok {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 92rpx;
    justify-content: space-between;
    margin-top: -1rpx;
}
.gok .gol {
    color: #9c9c9c;
    flex: 1;
    font-size: 32rpx;
    line-height: 92rpx;
    text-align: center;
}
.gok .gol .lz {
    border-bottom: 4rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-weight: 700;
    height: 92rpx;
}
.gom {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.gom .cmf {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    padding: 18rpx 32rpx;
}
.gom .cmf,
.gom .gon {
    align-items: center;
    display: flex;
}
.gom .gon {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    justify-content: space-between;
    padding: 32rpx;
}
.gom .gon .goo {
    align-items: center;
    display: flex;
    font-weight: 400;
}
.gom .gon .goo .gop {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 28rpx;
}
.gom .gon .goo .goq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e8b1.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 10rpx;
    transform: translateY(1rpx);
    width: 24rpx;
}
.gom .dac {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    padding: 32rpx;
}
.gom .gor {
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.gom .gor,
.gom .gor .gos {
    align-items: center;
    display: flex;
}
.gom .gor .gos .got {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
.gom .gor .gos .gou {
    color: #151516;
    font-family: ktt-number;
    font-size: 40rpx;
    line-height: 40rpx;
    margin-left: 16rpx;
}
.gom .gor .gos .gov {
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.gom .goz {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 128rpx;
}
.gom .goz.go0 {
    background-color: #fff;
}
.gom .goz .go1 {
    align-items: center;
    display: flex;
    flex-basis: 33.3333%;
    flex-direction: column;
    justify-content: flex-start;
}
.gom .goz .go1 .go2 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.gom .goz .go1 .go4 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 26rpx;
    padding-top: 16rpx;
}
.gom .goz .go1 .go4 .go5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e8b1.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    margin-left: 4rpx;
    width: 17rpx;
}
.gom .goz.go6 .go1 .go2 {
    font-family: ktt-number;
    font-size: 40rpx;
}
.gom .goz.go6 .go1 .go4 {
    color: #58595b;
    font-size: 28rpx;
}
.gom .awe {
    align-items: center;
    display: flex;
    justify-content: center;
    padding: 50rpx 0;
}
.gom .awe .go7 {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 28rpx;
}
.gom .awe .go8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e8b1.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 10rpx;
    transform: translateY(1rpx);
    width: 24rpx;
}
.gom.go9 .gon {
    justify-content: flex-start;
}
.gom.go9 .dux {
    height: 36rpx;
    margin-left: 4rpx;
    width: 36rpx;
}
.gom.go9 .goz {
    border-radius: 0;
    height: 98rpx;
    justify-content: space-between;
}
.gom.go9 .goz .go1 {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
    flex: 1;
    flex-direction: row;
    padding-left: 32rpx;
    width: 50%;
}
.gom.go9 .goz .go1:last-child {
    border-right: none;
}
.gom.go9 .goz .go1 .go4 {
    margin-right: 16rpx;
    padding-top: 0;
}
.go_.gom .go- {
    padding-bottom: 32rpx;
}
.go_.gom .goz .go1 .go4 {
    align-items: center;
    display: flex;
}
.go_.gom .goz .go1 .go4 .gpa {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/eda2.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    width: 30rpx;
}
.go_.gom .goz .go1 .go4 .gpa::after {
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
.go_.gom .goz .go1 .go4 .gpa {
    position: relative;
}
.go_.gom .goz .go1 .go4 .gpa .gpb {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.8);
    border-radius: 8rpx;
    bottom: -16rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 60rpx;
    left: -120rpx;
    line-height: 1;
    padding: 0 8rpx 0 26rpx;
    position: absolute;
    transform: translate(0, 100%);
    white-space: nowrap;
}
.go_.gom .goz .go1 .go4 .gpa .gpb::before {
    border-color: transparent transparent rgba(0, 0, 0, 0.8);
    border-style: solid;
    border-width: 0 8rpx 6rpx;
    content: '';
    display: block;
    height: 0;
    left: 126rpx;
    position: absolute;
    top: 0;
    transform: translateY(-100%);
    width: 0;
}
.go_.gom .goz .go1 .go4 .gpa .gpb .gpc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/391f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 32rpx;
    height: 48rpx;
    width: 48rpx;
}
.go_.gom .goz .go1 .go4 .gpd {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6cdf.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-left: 2rpx;
    transform: translateY(1rpx);
    width: 18rpx;
}
.go_.gom .goz .go1 .gpe {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 26rpx;
}
.go_ .nw {
    height: 70rpx;
    transform: translateY(0);
}
.go_ .gpf,
.go_ .nw swiper-item {
    background: #fff9e4;
}
.go_ .gpf {
    align-items: center;
    display: flex;
    height: 70rpx;
    margin-top: -1px;
    padding: 0 32rpx 0 24rpx;
}
.go_ .gpf .di2 {
    color: #ff6722;
    flex: auto;
    font-size: 26rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.go_ .gpf .di4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/261b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: block;
    flex: none;
    height: 38rpx;
    margin-left: 8rpx;
    width: 20rpx;
}
.go_ .go- {
    padding: 0 32rpx;
}
.gpg .gph {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.gpg .gpi {
    padding: 32rpx 0;
}
.gpg .gpi .gpj {
    color: #151516;
    font-family: ktt-number;
    line-height: 1;
}
.gpg .gpi .gpj .gpk {
    font-size: 40rpx;
    font-weight: 700;
    padding-right: 2rpx;
}
.gpg .gpi .gpj .gpl {
    font-size: 56rpx;
}
.gpg .gpi .gpm {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
    padding-top: 16rpx;
}
.gpg .gpn {
    align-items: center;
    display: flex;
}
.gpg .gpo {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 28rpx;
    line-height: 28rpx;
    padding: 14rpx 36rpx;
}
.gpg .gpp {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.gpg .gpq {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
}
.gpg .gpq .gpr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9a59.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-left: 8rpx;
    position: relative;
    width: 36rpx;
}
.gpg .gpq .gpr::after {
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
.gpg .gpi.gps {
    align-items: center;
    display: flex;
    height: 112rpx;
    padding: 0;
}
.gpg .gpi.gps .gpj {
    padding-left: 16rpx;
}
.gpg .gpi.gps .gpj .gpk {
    font-size: 32rpx;
}
.gpg .gpi.gps .gpj .gpl {
    font-size: 40rpx;
}
.gpg .gpi.gps .gpm {
    padding: 0;
}
.gpt {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    margin: 8rpx 0 0;
}
.gpt .gpu,
.gpt .gpv {
    flex: 1;
    padding: 32rpx;
}
.gpt .gpw {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    line-height: 26rpx;
    padding-bottom: 32rpx;
}
.gpt .gpx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9a59.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin: -5rpx 0-5rpx 4rpx;
    position: relative;
    width: 36rpx;
}
.gpt .gpx::after {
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
.gpt .dcb {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.gpt .dcb:not(:last-child) {
    margin-bottom: 24rpx;
}
.gpt .gpy {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.gpt .gpy.gpz {
    align-items: center;
    display: flex;
}
.gpt .gpy .gp0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6cdf.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-left: 2rpx;
    width: 18rpx;
}
.gpt .gp1 {
    color: #151516;
    font-size: 26rpx;
    font-weight: 700;
    line-height: 26rpx;
}
.gpt .gpu .gp1 {
    color: #ff6722;
}
.gp2 .gp3 {
    padding: 48rpx 0 0 56rpx;
}
.gp2 .gp4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e44d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-direction: column;
    height: 400rpx;
    position: relative;
    width: 500rpx;
}
.gp2 .gp4,
.gp2 .gp5 {
    align-items: center;
    display: flex;
    justify-content: center;
}
.gp2 .gp5 {
    color: #fff;
    flex: 1;
    flex-direction: column;
    line-height: 28rpx;
}
.gp2 .gp6 {
    font-size: 26rpx;
}
.gp2 .gp7 {
    font-size: 28rpx;
    font-weight: 700;
    padding-top: 8rpx;
}
.gp2 .gp8 {
    display: flex;
    flex-direction: column;
    justify-content: center;
    left: 510rpx;
    position: absolute;
}
.gp2 .gp9 {
    width: 150rpx;
}
.gp2 .gp9:not(:first-child) {
    padding-top: 40rpx;
}
.gp2 .gp_ {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.gp2 .gp- {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 28rpx;
    padding-top: 10rpx;
}
.gp2 .goz {
    height: auto;
    padding: 52rpx 0 32rpx;
}
.gp2 .goz .go1 {
    flex-basis: 50%;
}
.gp2 .goz .go1 .go4 {
    padding-top: 0;
}
.gp2 .goz .go1 .go2 {
    padding-top: 18rpx;
}
.gki .gqa {
    padding: 32rpx;
}
.gki .gqa:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.gki .gqb {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    line-height: 28rpx;
}
.gki .gqb .gqc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9a59.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin: -4rpx 0-4rpx 4rpx;
    position: relative;
    width: 36rpx;
}
.gki .gqb .gqc::after {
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
.gki .goz {
    height: auto;
    padding-top: 32rpx;
}
.gki .goz .go1 {
    align-items: flex-start;
}
.gki .goz .go1 .go4 {
    padding-top: 0;
}
.gki .goz .go1 .go4 .go5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5be8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 38rpx;
    width: 20rpx;
}
.gki .goz .go1 .go2 {
    padding-top: 18rpx;
}
.gqd.gom .goz {
    margin: 0 32rpx;
}
.gqf {
    background-color: #fff;
}
.gqf .gon .gqg {
    align-items: center;
    display: flex;
}
.gqf .gon .gqh {
    background: rgba(0, 0, 0, 0.08);
    height: 24rpx;
    margin: 16rpx;
    width: 2rpx;
}
.gqf .gon .gqi {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
}
.gqf .go- .goz {
    height: 116rpx;
    margin-top: 32rpx;
}
.gqk .go- {
    overflow: hidden;
}
.gqk .go- .goz {
    margin: 0 32rpx 32rpx;
}
.gqk .go- .goz .go1 {
    flex-basis: 25%;
}
.gql .go- {
    overflow: hidden;
}
.gql .go- .goz {
    height: 116rpx;
    margin: 32rpx;
}
.gql .go- .goz .go1 {
    flex-basis: 25%;
    flex: auto;
}
.gqm .go- {
    overflow: hidden;
}
.gqm .go- .goz {
    margin: 0 32rpx 32rpx;
}
.gqp {
    margin-bottom: 0;
}
.gqp .t7 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.gqp .t7 .bys {
    padding: 16rpx 32rpx;
}
.gqp .t7 .bys .epl {
    border-radius: 8rpx;
}
.gqp .gqq .gqr {
    align-items: center;
    display: flex;
    height: 128rpx;
    justify-content: space-between;
    padding: 28rpx 32rpx;
    position: relative;
}
.gqp .gqq .gqr:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.gqp .gqq .gqr .gqs {
    align-items: center;
    display: flex;
}
.gqp .gqq .gqr .gqs .gl9 {
    border-radius: 8rpx;
    height: 72rpx;
    overflow: hidden;
    width: 72rpx;
}
.gqp .gqq .gqr .gqs .gl9 image {
    display: block;
    height: 100%;
    width: 100%;
}
.gqp .gqq .gqr .gqs .fgx {
    line-height: 1;
    padding-left: 16rpx;
}
.gqp .gqq .gqr .gqs .fgx .fd9,
.gqp .gqq .gqr .gqs .fgx .fd9 .et {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
}
.gqp .gqq .gqr .gqs .fgx .fd9 .et {
    flex-shrink: 1;
    max-width: 300rpx;
    overflow: hidden;
}
.gqp .gqq .gqr .gqs .fgx .fd9 .et .j2 {
    flex-shrink: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gqp .gqq .gqr .gqs .fgx .fd9 .et .am0 {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    max-width: 200rpx;
    overflow: hidden;
}
.gqp .gqq .gqr .gqs .fgx .fd9 .et .am0 .am1 {
    flex-shrink: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gqp .gqq .gqr .gqs .fgx .fd9 .et .am0 .r0 {
    flex-shrink: 0;
}
.gqp .gqq .gqr .gqs .fgx .fd9 .abm {
    background-color: rgba(255, 103, 34, 0.07);
    border-radius: 4rpx;
    color: #ff6722;
    display: inline-block;
    flex-shrink: 0;
    font-size: 24rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    margin-left: 6rpx;
    padding: 0 4rpx;
    vertical-align: 2rpx;
}
.gqp .gqq .gqr .gqs .fgx .fd9 .ado {
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 28rpx;
    margin-left: 6rpx;
    width: 48rpx;
}
.gqp .gqq .gqr .gqs .fgx .fd9 .adp {
    height: 36rpx;
    margin: -4rpx 0-4rpx 16rpx;
    width: 36rpx;
}
.gqp .gqq .gqr .gqs .fgx .dl {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    padding-top: 16rpx;
    white-space: nowrap;
}
.gqp .gqq .gqr .gqs .fgx .dl .gqt {
    background: rgba(0, 0, 0, 0.06);
    height: 20rpx;
    margin: 0 12rpx;
    width: 2rpx;
}
.gqp .gqq .gqr .gqs .fgx .dl .cld {
    color: #58595b;
}
.gqp .gqq .gqr .gqs .fgx .dl .gqu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5be8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 38rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.gqp .gqq .gqr .gqv .gqw {
    color: #151516;
    display: block;
    font-size: 28rpx;
}
.gqp .gqq .gqr .gqv .gqw.lz {
    color: var(--theme-color-green, #07c160);
}
.gqx .exs .c24 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 80rpx;
    justify-content: flex-start;
    width: 100%;
}
.gqx .exs .c24 .ext {
    color: #9c9c9c;
    flex: 1;
    font-size: 28rpx;
    line-height: 28rpx;
    text-align: center;
}
.gqx .exs .ack {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    justify-content: flex-start;
    line-height: 92rpx;
    overflow: hidden;
    padding: 22rpx 0;
    position: relative;
    width: 100%;
}
.gqx .exs .ack:not(:first-child)::before {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 1px;
    left: 72rpx;
    position: absolute;
    top: 0;
    width: 100%;
}
.gqx .exs .ack .exu {
    align-items: center;
    display: flex;
    flex: 1;
    position: relative;
    width: 33.3333%;
}
.gqx .exs .ack .exu .exv {
    color: #58595b;
    font-size: 32rpx;
    height: 48rpx;
    left: 12rpx;
    line-height: 48rpx;
    position: absolute;
    text-align: center;
    top: 50%;
    transform: translate(0, -50%);
    width: 48rpx;
}
.gqx .exs .ack .exu .exv.__rank-1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2444.png.slim.png');
}
.gqx .exs .ack .exu .exv.__rank-1,
.gqx .exs .ack .exu .exv.__rank-2 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.gqx .exs .ack .exu .exv.__rank-2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e04e.png.slim.png');
}
.gqx .exs .ack .exu .exv.__rank-3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/971b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.gqx .exs .ack .exu .left {
    border-radius: 4rpx;
    flex: none;
    height: 48rpx;
    margin-left: 72rpx;
    overflow: hidden;
    width: 48rpx;
}
.gqx .exs .ack .exu .left .exw {
    height: 100%;
    width: 100%;
}
.gqx .exs .ack .exu .left .exw image {
    display: block;
}
.gqx .exs .ack .exu .right {
    line-height: 1;
    padding-left: 16rpx;
}
.gqx .exs .ack .exu .right .exx {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 112rpx;
}
.gqx .exs .ack .exy {
    flex: 1;
    text-align: center;
    width: 33.3333%;
}
.gqx .exs .ack .exy .elu {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
}
.gqx .exs .ack .exy .ry {
    color: #58595b;
    font-size: 26rpx;
    line-height: 28rpx;
    padding-top: 8rpx;
}
.gqx .exs .ack .exz {
    color: #151516;
    flex: 1;
    font-size: 32rpx;
    line-height: 1;
    line-height: 32rpx;
    position: relative;
    text-align: center;
    width: 33.3333%;
}
.gqx .exs .ack .exz .asx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d76f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 22rpx;
    position: absolute;
    right: 28rpx;
    top: 50%;
    transform: translate(0, -50%);
    width: 12rpx;
}
.gqx .awe {
    overflow: hidden;
    position: relative;
}
.gqx .awe::before {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 1px;
    left: 72rpx;
    position: absolute;
    top: 0;
    width: 100%;
}
.gqy {
    background: #fff;
    border-radius: 20rpx;
    overflow: hidden;
    width: 580rpx;
}
.gqy .dd {
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 48rpx 32rpx;
}
.gqy .dd,
.gqy .dd .bgq {
    color: #151516;
    text-align: center;
}
.gqy .dd .bgq {
    font-size: 34rpx;
    font-weight: 400;
    line-height: 46rpx;
}
.gqy .lm {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: var(--theme-color-green, #07c160);
    font-size: 34rpx;
    font-weight: 700;
    height: 112rpx;
    line-height: 112rpx;
    text-align: center;
}
.gqz {
    background: #fff;
    border-radius: 20rpx;
    overflow: hidden;
    width: 580rpx;
}
.gqz .fxr {
    padding: 48rpx 32rpx;
}
.gqz .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.gqz .h1 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    padding-top: 20rpx;
}
.gqz .dd .ao5 {
    display: flex;
    padding-top: 8rpx;
}
.gqz .dd .ly {
    background: rgba(0, 0, 0, 0.52);
    border-radius: 50%;
    flex: none;
    height: 8rpx;
    margin-top: 18rpx;
    width: 8rpx;
}
.gqz .dd text {
    color: #58595b;
}
.gqz .dd .lj {
    color: #151516;
    flex: none;
    font-size: 30rpx;
    line-height: 42rpx;
    padding-left: 12rpx;
}
.gqz .lm {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: var(--theme-color-green, #07c160);
    font-size: 34rpx;
    font-weight: 700;
    height: 112rpx;
    line-height: 112rpx;
    text-align: center;
}
.ca2 {
    opacity: 0;
    position: absolute;
    width: 1rpx !important;
}
.gq0,
.gq1 {
    background: #fff;
    margin-bottom: 24rpx;
    padding: 32rpx 24rpx;
    width: 100vw;
}
.gq0 .t,
.gq1 .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
    margin-bottom: 32rpx;
}
.gq0 .dd,
.gq1 .dd {
    background: #f7f7f7;
    border-radius: 16rpx;
    display: flex;
    padding: 32rpx;
}
.gq0 .dd .left,
.gq0 .dd .right,
.gq1 .dd .left,
.gq1 .dd .right {
    align-items: flex-start;
    display: flex;
    flex: 1;
    flex-direction: column;
}
.gq0 .dd .left .e_8,
.gq0 .dd .right .e_8,
.gq1 .dd .left .e_8,
.gq1 .dd .right .e_8 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 30rpx;
    margin-bottom: 26rpx;
}
.gq0 .dd .left .e_8 .bxs,
.gq0 .dd .right .e_8 .bxs,
.gq1 .dd .left .e_8 .bxs,
.gq1 .dd .right .e_8 .bxs {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cb40.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    display: inline-block;
    height: 30rpx;
    margin-left: 8rpx;
    width: 30rpx;
}
.gq0 .dd .left .gq2,
.gq0 .dd .right .gq2,
.gq1 .dd .left .gq2,
.gq1 .dd .right .gq2 {
    display: flex;
    justify-content: space-between;
    margin-bottom: 24rpx;
    width: 95%;
}
.gq0 .dd .left .gq2 .lj,
.gq0 .dd .right .gq2 .lj,
.gq1 .dd .left .gq2 .lj,
.gq1 .dd .right .gq2 .lj {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 26rpx;
}
.gq0 .dd .left .gq2 .lj .d,
.gq0 .dd .right .gq2 .lj .d,
.gq1 .dd .left .gq2 .lj .d,
.gq1 .dd .right .gq2 .lj .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9b35.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 21rpx;
    margin-left: 8rpx;
    position: relative;
    width: 11rpx;
}
.gq0 .dd .left .gq2 .g5,
.gq0 .dd .right .gq2 .g5,
.gq1 .dd .left .gq2 .g5,
.gq1 .dd .right .gq2 .g5 {
    color: #ff6722;
    font-size: 24rpx;
    font-weight: 500;
    line-height: 26rpx;
}
.gq0 .dd .left .gq2 .gq3,
.gq0 .dd .right .gq2 .gq3,
.gq1 .dd .left .gq2 .gq3,
.gq1 .dd .right .gq2 .gq3 {
    color: #151516;
    font-size: 24rpx;
    font-weight: 500;
    line-height: 26rpx;
}
.gq4 {
    background: #fff;
    display: flex;
    flex-direction: column;
    width: 100vw;
}
.gq4 .gq5 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.gq4 .gq6 {
    display: flex;
    flex-direction: column;
    padding: 32rpx;
}
.gq4 .gq6:not(:last-child) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.gq4 .gq6 .gq7 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
}
.gq4 .gq6 .gq8 {
    display: flex;
    justify-content: space-around;
}
.gq4 .gq6 .gq8 .gq9 {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 78rpx;
    justify-content: space-between;
    width: 343rpx;
}
.gq4 .gq6 .gq8 .gq9 .gq_ {
    color: #151516;
    font-family: ktt-number;
    font-size: 42rpx;
    font-weight: 400;
    line-height: 32rpx;
    text-align: center;
}
.gq4 .gq6 .gq8 .gq9 .gq- {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
    text-align: center;
}
.cpt {
    margin-top: 24rpx;
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d76f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    width: 14rpx;
}
.gra {
    align-items: center;
    display: flex;
    height: 72rpx;
    justify-content: flex-end;
    width: 80rpx;
}
.grb {
    background: #fff;
    border-radius: 16rpx;
    padding: 48rpx 32rpx 0;
    width: 580rpx;
}
.grb .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 46rpx;
    margin-bottom: 24rpx;
    text-align: center;
}
.grb .h9 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
}
.grb .h9 .ll {
    color: #151516;
    font-weight: 700;
}
.grb .lm {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: var(--theme-color-green, #07c160);
    font-size: 34rpx;
    font-weight: 700;
    height: 112rpx;
    line-height: 112rpx;
    margin-top: 48rpx;
    text-align: center;
}
.grc {
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
}
.grc .grd {
    height: 100vh;
    width: 100vw;
}
.gre {
    color: #9c9c9c !important;
    display: block;
    font-size: 28rpx;
    margin-top: 10rpx;
}
</style>
