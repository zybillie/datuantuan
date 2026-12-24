<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="topItem" v-if="false">
            <v :style="'margin: 16rpx 0'" v-if="subActivityType !== SUB_ACTIVITY_TYPE.COMMUNITY_PUBLIC && (isB || isHelpSellAct)">
                <v3
                    @refreshFormatMomentsInfoList="refreshFormatMomentsInfoList"
                    :collectionActivityNo="collectionActivityNo"
                    :formatMomentsInfoList="featuredMaterialList"
                    :isHelpSellAct="isHelpSellAct"
                    :isHelpSellActivity="isHelpSellActivity"
                    :isHelpSellGroup="isHelpSellGroup"
                    :isSelf="isSelf"
                    :newParentMoments="newParentMoments"
                    :parentGroupMomentsList="parentGroupMomentsList"
                ></v3>
            </v>
            <v6 :captainData="captainData" :isB="isB" :recLists="recLists" v-if="recLists.length"></v6>
            <v2
                :isInServicePromiseGray="servicePromiseInfo && !tools.isEmptyPromise(servicePromiseInfo.groupServicePromiseInfo)"
                :servicePromiseInfo="servicePromiseInfo"
                v-if="servicePromiseInfo && !tools.showStarServicePromise(servicePromiseInfo)"
            ></v2>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="barOfStopedOrDeleted" v-if="false">
            <v class="aw_" v-if="status === ActivityStatus.STOPPED || status === ActivityStatus.DELETE">
                <v @tap.native="adZ" class="g-l" v-if="$isAcgTheme">
                    <v class="g-m"></v>
                    <v>排表</v>
                </v>
                <v @tap.native="goToMyOrderListOfActivity" class="btn axb">我的订单</v>
                <block v-if="status === ActivityStatus.STOPPED">
                    <v @tap.native="handleRestart" class="btn aw-" v-if="isB">开启团购</v>
                    <v class="btn axa" v-else>团购已结束</v>
                </block>
                <block v-else>
                    <v @tap.native="handleRecover" class="btn aw-" v-if="isB">恢复团购</v>
                    <v class="btn axa" v-else>团购已删除</v>
                </block>
            </v>
        </block>
        <v :class="'activity-container ' + (captainData.isOfficialShowUser || captainData.isEnterpriseTagUser ? 'ac2' : '')">
            <v :class="'g9p ' + (captainData.isOfficialShowUser ? 'g9r' : '') + ' ' + (captainData.isEnterpriseTagUser ? '  g9s' : '')" id="activity-desc-container-wrap">
                <block v-if="!isB && totalGoodsCnt === 1 && !soldOutGoodsCnt">
                    <dp
                        isShow
                        :authGoodsStock="authGoodsStock"
                        @activityLessThanThreeMin="
                            fv($event, { rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId, tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId })
                        "
                        @changeSpikeSubscribe="
                            adH($event, { rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId, tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId })
                        "
                        @clearAnimationGoodsId="
                            adO($event, { rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId, tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId })
                        "
                        @directBuyGoods="
                            pH($event, { rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId, tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId })
                        "
                        @immeditateBuy="
                            immeditateBuy($event, {
                                rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId,
                                tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId
                            })
                        "
                        @onAssistAdd="
                            handleAssistAdd($event, {
                                rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId,
                                tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId
                            })
                        "
                        @onAssistExpired="
                            jK($event, { rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId, tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId })
                        "
                        @onAssistGoing="
                            j3($event, { rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId, tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId })
                        "
                        @onAssistStart="
                            jE($event, { rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId, tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId })
                        "
                        @onCountChange="
                            handleCountBlur($event, {
                                rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId,
                                tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId
                            })
                        "
                        @onDecrease="
                            handleCountDecrease($event, {
                                rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId,
                                tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId
                            })
                        "
                        @onGroupBuyConutDownEnd="
                            loadGroupBuyData($event, {
                                rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId,
                                tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId
                            })
                        "
                        @onIncrease="
                            handleCountIncrease($event, {
                                rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId,
                                tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId
                            })
                        "
                        @onRedeemReward="
                            jD($event, { rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId, tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId })
                        "
                        @onShare="
                            handleShare($event, {
                                rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId,
                                tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId
                            })
                        "
                        @onShowCertificationDialog="
                            adI($event, { rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId, tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId })
                        "
                        @onShowDetail="
                            handleShowDetailById($event, {
                                rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId,
                                tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId
                            })
                        "
                        @onSubmit="
                            handleSubmit($event, {
                                rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId,
                                tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId
                            })
                        "
                        @remindCaptain="
                            fs($event, { rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId, tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId })
                        "
                        @showRejectGuide="
                            showRejectGuide($event, {
                                rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId,
                                tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId
                            })
                        "
                        @spikeActivityStart="
                            ft($event, { rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId, tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId })
                        "
                        @spikeActivityStop="
                            fu($event, { rejectId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId, tagId: 'goods-item-component-' + firstPageOfTopGoods[0].goodsId })
                        "
                        :canGoodsDirectPay="!blackGoodsDirectPay"
                        :canPartHelpSell="canPartHelpSell"
                        :captainUserNo="captainData.userNo"
                        :collectionActivityNo="collectionActivityNo"
                        :data-reject-id="'goods-item-component-' + firstPageOfTopGoods[0].goodsId"
                        goodsCardStyle="g9q"
                        :goodsMap="tabsIndexGoodsMap[selectTabKey][0]"
                        :goodsRemindedMap="goodsRemindedMap"
                        :goodsSubscribeNumMap="goodsSubscribeNumMap"
                        :groupBuyShareData="groupBuyShareData"
                        :hiddenSoldQuantity="false"
                        :id="'goods-item-component-' + firstPageOfTopGoods[0].goodsId"
                        :isB="isB"
                        :isColumnTabs="isColumnTabs"
                        :isDistributionHelper="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                        :isHelpSellAct="isHelpSellAct"
                        :isHelpSellActivity="isHelpSellActivity"
                        :isShare="isShare"
                        :isShareHelpSellActivity="isShareHelpSellActivity"
                        :isSingleDirectBuy="isLocalLivingActivity"
                        :isSiteManagerDistribution="isSiteManagerDistribution"
                        :list="[firstPageOfTopGoods[0].goodsId]"
                        :serverTime="serverTime"
                        :showAnimationGoodsId="showAnimationGoodsId"
                        :showCommissionPrice="showCommissionPrice"
                        :showGoodsStockType="showGoodsStockType"
                        :status="status"
                        :watermark="watermark"
                        v-if="tabsIndexGoodsMap[selectTabKey][0][firstPageOfTopGoods[0].goodsId]"
                    ></dp>
                </block>
                <v class="quick-select-goods" v-else-if="totalGoodsCnt">
                    <wb
                        :activityIsSoldOut="activityIsSoldOut"
                        @chooseGoodsById="handleQuickSelectGoods"
                        @onInViewPort="handleQuickSelectInViewPort"
                        @onViewPortLeave="handleLeaveViewPort"
                        @selectGoods="adk"
                        :captainUserNo="captainData.userNo"
                        :goodsList="firstPageOfTopGoods"
                        :isStopped="status === ActivityStatus.STOPPED"
                        :totalGoodsCnt="totalGoodsCnt"
                        :watermark="watermark"
                    ></wb>
                </v>
                <no
                    @onBuy="handleSubmit"
                    :endLess24Hours="endLess24Hours"
                    :followOrderChainList="followGroupOrderChainList"
                    :hasCouponDiscount="hasCouponDiscount"
                    :isFromWxGroup="isFromWxGroup"
                    :pageVisible="pageVisible"
                    :participateCount="participateCount"
                    v-if="followGroupOrderChainList.length && isFromWxGroup"
                ></no>
                <v>
                    <v_
                        @openFirstRedpacket="openFirstRedpacket"
                        @openSuperiseRedpacket="openSuperiseRedpacket"
                        @showReceiveRecord="showReceiveRecord"
                        @showSuperiseReceiveRecord="showSuperiseReceiveRecord"
                        externalClass="eiz"
                        :hasDoubleElevenActivity="hasDoubleElevenActivity"
                        :isB="isB"
                        :mallCouponEventInfo="mallCouponEventInfo"
                        :mallCouponVO="mallCouponVO"
                        :redPacketInfo="redPacketInfo"
                        :validFirstCoupon="validFirstCoupon"
                        v-if="
                            visibleControler.check('couponRegion', {
                                isB: isB,
                                redPacketInfo: redPacketInfo,
                                mallCouponEventInfo: mallCouponEventInfo,
                                validFirstCoupon: validFirstCoupon,
                                mallCouponVO: mallCouponVO
                            })
                        "
                    ></v_>
                    <block v-if="!isB">
                        <e useNew log="9969189" v-if="commentsLabelList.length || promotionLabelList.length">
                            <scroll-view scrollX @tap="ad2" class="eiz">
                                <bt isScrollX :tagList="tools.getGroupLabelList(promotionLabelList, commentsLabelList)"></bt>
                            </scroll-view>
                        </e>
                    </block>
                    <v class="jn" v-else-if="discountInfoList.length || (vipEntryInfo.visible && vipEntryInfo.isVip)">
                        <v class="j0">
                            <block v-if="discountInfoList.length">
                                <v class="dd" v-for="(item, index) in discountInfoList" :key="index">{{ item.discountDesc }}</v>
                            </block>
                            <v class="dd ado" v-if="vipEntryInfo.visible && vipEntryInfo.isVip">VIP {{ vipEntryInfo.discount }}折</v>
                        </v>
                    </v>
                </v>
                <wa
                    :canCancelAcgOrder="canCancelAcgOrder"
                    :deliveryTimeTypeDis="effectPromiseInfo.deliveryTimeTypeDis"
                    :expressList="expressList"
                    :hasDoubleElevenActivity="hasDoubleElevenActivity"
                    :isFinishLoading="isFinishLoading"
                    :isOfficialShowUser="captainData.isOfficialShowUser"
                    :isPreSell="isPreSell"
                    :showPartialSkeletonImg="showPartialSkeletonImg"
                    :subActivityType="subActivityType"
                    :tagIdList="tagIdList"
                    :title="'个人主页'"
                ></wa>
                <v class="bjd" id="top-tab-observer"></v>
                <v8
                    :captainData="captainData"
                    :collectionActivityNo="collectionActivityNo"
                    :servicePromiseInfo="servicePromiseInfo"
                    v-if="tools.showStarServicePromise(servicePromiseInfo)"
                ></v8>
                <v
                    :class="'g9z ' + (tools.showStarServicePromise(servicePromiseInfo) ? 'bnx' : '')"
                    v-if="
                        tools.checkShowCommissonBlock({
                            viewHelpsellbonus: viewHelpsellbonus,
                            helpSellCopyActivity: helpSellCopyActivity,
                            commissionAmountForB: commissionAmountForB,
                            isSiteManagerDistribution: isSiteManagerDistribution,
                            isSetMentionCommision: isSetMentionCommision,
                            selfPickCommissionAmountRange: selfPickCommissionAmountRange,
                            extraSupplyAmount: extraSupplyAmount,
                            supplyTips: supplyTips,
                            isHelpSellAct: isHelpSellAct
                        })
                    "
                >
                    <v
                        :class="
                            'g91 ' +
                            (visibleControler.checkShowHelpSellReward(hidePositiveInfo, helpSellRewardInfo) ||
                            visibleControler.checkShowGroupHelpSellReward(groupHelpSellAward) ||
                            supplyTips ||
                            dragonTigerSn
                                ? 'g93'
                                : '')
                        "
                        v-if="
                            tools.getCommissionTypeNum(
                                helpSellCopyActivity,
                                commissionAmountForB,
                                isSiteManagerDistribution,
                                isSetMentionCommision,
                                selfPickCommissionAmountRange,
                                extraSupplyAmount
                            ) || tools.checkShowDistributeBtn(isGroupAdmin, helpSellCopyActivity)
                        "
                    >
                        <v class="g92 g90"></v>
                        <v class="g94">
                            <v class="g95">
                                <v class="g96" v-if="helpSellCopyActivity.status > 0 || commissionAmountForB">
                                    <v class="g97">帮卖佣金</v>
                                    <v class="ek2">¥{{ isB ? commissionAmountForB : shareCommisionAmount }}</v>
                                </v>
                                <v
                                    class="fl"
                                    v-if="
                                        tools.getCommissionTypeNum(
                                            helpSellCopyActivity,
                                            commissionAmountForB,
                                            isSiteManagerDistribution,
                                            isSetMentionCommision,
                                            selfPickCommissionAmountRange,
                                            extraSupplyAmount
                                        ) > 1
                                    "
                                ></v>
                                <v class="g96" v-if="(isSiteManagerDistribution || isSetMentionCommision) && selfPickCommissionAmountRange">
                                    <v class="g97">自提点佣金</v>
                                    <v class="ek2">¥{{ selfPickCommissionAmountRange }}</v>
                                </v>
                                <v class="g96" v-if="helpSellCopyActivity.extraSupplyRate || extraSupplyAmount">
                                    <v class="g97">专属佣金</v>
                                    <v class="ek2">¥{{ extraSupplyAmount }}</v>
                                </v>
                            </v>
                            <v class="g_h" v-if="tools.checkShowDistributeBtn(isGroupAdmin, helpSellCopyActivity)">
                                <v class="g_i">
                                    <v class="g_j">待发放佣金</v>
                                    <v class="g_k">¥{{ helpSellCopyActivity.notDispatchCommissionFee }}</v>
                                </v>
                                <v @tap.native.stop.prevent="navToCommissionToBePay" class="g_l">去发放</v>
                            </v>
                        </v>
                    </v>
                    <v
                        class="kt"
                        v-if="
                            visibleControler.checkShowHelpSellReward(hidePositiveInfo, helpSellRewardInfo) ||
                            visibleControler.checkShowGroupHelpSellReward(groupHelpSellAward) ||
                            dragonTigerSn
                        "
                    >
                        <v class="g98 g90"></v>
                        <v :class="'cv5 ' + (supplyTips ? 'g93' : '')">
                            <v @tap.native="CE" class="cwt" v-if="visibleControler.checkShowHelpSellReward(hidePositiveInfo, helpSellRewardInfo)">
                                <v class="cv6">
                                    <v class="e7o">周期龙虎榜</v>
                                    <v class="g99" v-if="helpSellRewardInfo.missionCompleted">销售额已达标 可得{{ helpSellRewardInfo.awardDesc }}</v>
                                    <v class="g99" v-else>还差{{ helpSellRewardInfo.gapAmount }}可得{{ helpSellRewardInfo.awardDesc }}</v>
                                </v>
                                <v class="g9_"></v>
                            </v>
                            <v @tap.native="ab7" class="cwt" v-if="visibleControler.checkShowGroupHelpSellReward(groupHelpSellAward)">
                                <v class="cv6">
                                    <v class="e7o">团购龙虎榜</v>
                                    <v class="g99" v-if="groupHelpSellAward.curGmv >= groupHelpSellAward.targetGmv">销售额已达标 可得{{ groupHelpSellAward.rewardDesc }}</v>
                                    <v class="g99" v-else>还差{{ groupHelpSellAward.diffGmv }}可得{{ groupHelpSellAward.rewardDesc }}</v>
                                </v>
                                <v class="g9_"></v>
                            </v>
                            <v class="cwt" v-if="dragonTigerSn">
                                <v class="cv6">
                                    <v class="e7o">团购龙虎榜</v>
                                    <v class="g99">已设置</v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="awf" v-if="supplyTips">
                        <v class="g9- g90"></v>
                        <v class="g_a">
                            <v class="g_c">帮卖说明</v>
                            <v class="g_b">
                                <v class="g_d">
                                    <v :class="'d9x ' + (isToggleHelpSellTips ? 'af2' : '')">{{ supplyTips }}</v>
                                </v>
                                <v @tap.native="adT" :class="'g_e ' + (isToggleHelpSellTips ? 'x0' : '')" v-if="showMoreSupplyTips"></v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="ejc" :style="'top: calc(' + topHeight + 'rpx - 1px); width: ' + (!showTopActivityNavBar ? '500rpx' : '')">
                    <v class="ejd" v-if="showTopActivityNavBar">
                        <v
                            @tap.native="jZ($event, { tab: item.value })"
                            class="av8"
                            :data-tab="item.value"
                            v-if="item.visible"
                            v-for="(item, index) in activityTopTabs"
                            :key="index"
                        >
                            <v :class="'eje ' + (activityTabsNum < 5 ? 'ejf' : '')">
                                <v :class="'tab-item ' + (item.value === activeTab ? 'lz' : '')">
                                    <e useNew @onImpr="j0($event, { tabId: item.value })" :data-tab-id="item.value">{{ item.label }}</e>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <v2
                    immediateEntrance
                    :activityType="activityType"
                    @scrollToCaptainArea="scrollToCaptainArea"
                    :captainData="captainData"
                    :collectionActivityNo="collectionActivityNo"
                    :firstOrderPromiseEntryInfo="firstOrderPromiseEntryInfo"
                    :isInServicePromiseGray="servicePromiseInfo && !tools.isEmptyPromise(servicePromiseInfo.groupServicePromiseInfo)"
                    :promiseLabelList="promiseLabelList"
                    :servicePromiseInfo="servicePromiseInfo"
                    :starServicePromiseShow="tools.showStarServicePromise(servicePromiseInfo)"
                    v-if="servicePromiseInfo"
                ></v2>
                <no
                    @onBuy="handleSubmit"
                    :endLess24Hours="endLess24Hours"
                    :followOrderChainList="!isFromWxGroup ? followGroupOrderChainList : followOrderChainList"
                    :hasCouponDiscount="hasCouponDiscount"
                    :isFromWxGroup="isFromWxGroup"
                    :pageVisible="pageVisible"
                    :participateCount="participateCount"
                    v-if="(followOrderChainList.length && !(followGroupOrderChainList.length && isFromWxGroup)) || (followGroupOrderChainList.length && !isFromWxGroup)"
                ></no>
                <v class="g_n" v-if="voucherTimeConfig.validityType === 1">
                    卡券使用时间：
                    <text>{{ voucherTimeConfig.usageTimeType === 1 ? voucherTimeConfig.endDateStr : '团员自由选择' }}</text>
                </v>
                <v class="d1">
                    <v class="bno">
                        <v class="avk">
                            <v @tap.native="adm" class="a6l ei8">
                                <text>{{ createTime }}</text>
                                发布
                            </v>
                            <v v-if="status === ActivityStatus.NOT_STARTED">
                                <q notStart @activityStart="handleActivityStart" :endTime="endTime" preText="距开始" :startTime="startTime"></q>
                            </v>
                            <v v-if="status === ActivityStatus.DOING">
                                <q afterText="后结束" @activityStop="handleActivityStop" :endTime="endTime" :startTime="startTime"></q>
                            </v>
                            <v v-else-if="status === ActivityStatus.STOPPED">已结束</v>
                            <v v-else-if="status === ActivityStatus.DELETE">已删除</v>
                        </v>
                        <v class="ei5" v-if="pageViewCount > 0 || (isB && (!isShow || isShare === 0)) || (!isB && hasPermitLicence)">
                            <v class="ei7" v-if="pageViewCount > 0">{{ pageViewCount }}人查看</v>
                            <v class="ei6" v-if="participateCount > 0">
                                <v class="h9"></v>
                                {{ participateCount }}次跟团
                            </v>
                            <v class="g_o" v-if="isB">
                                <v class="h9" v-if="(!isShow || isShare === 0) && pageViewCount > 0"></v>
                                <block v-if="!isShow">
                                    <v>已隐藏</v>
                                    <v class="h9" v-if="isShare === 0"></v>
                                </block>
                                <v v-if="isShare === 0">仅自己可转</v>
                            </v>
                            <block v-else-if="hasPermitLicence">
                                <v class="h9" v-if="pageViewCount > 0"></v>
                                <v @tap.native="ad3" class="g_p">资质证件</v>
                            </block>
                        </v>
                    </v>
                    <v class="copy-activiy">
                        <v @tap.native="copyActivity" class="e35" v-if="!isB && isCopy === 1">
                            <v class="dl">复制该团</v>
                        </v>
                        <v @tap.native="adt" class="e35" v-else-if="isB && allowCopy && isCopy === 1">
                            <v class="dl">复制该团</v>
                        </v>
                    </v>
                </v>
                <v @tap.native="adb" class="g9o" v-if="relatedSupplyActivityNo && isB && subActivityType === SUB_ACTIVITY_TYPE.COMMUNITY_PUBLIC"></v>
                <!-- parse <template is="topItem" :data="{style:'margin: 16rpx 0',isB:isB,isHelpSellAct:isHelpSellAct,subActivityType:subActivityType,SUB_ACTIVITY_TYPE:SUB_ACTIVITY_TYPE,isHelpSellAct:isHelpSellAct,isHelpSellActivity:isHelpSellActivity,featuredMaterialList:featuredMaterialList,parentGroupMomentsList:parentGroupMomentsList,newParentMoments:newParentMoments,isSelf:isSelf,isHelpSellGroup:isHelpSellGroup,collectionActivityNo:collectionActivityNo,recLists:recLists,captainData:captainData,servicePromiseInfo:servicePromiseInfo}"></template> -->
                <block name="topItem">
                    <v :style="'margin: 16rpx 0'" v-if="subActivityType !== SUB_ACTIVITY_TYPE.COMMUNITY_PUBLIC && (isB || isHelpSellAct)">
                        <v3
                            @refreshFormatMomentsInfoList="refreshFormatMomentsInfoList"
                            :collectionActivityNo="collectionActivityNo"
                            :formatMomentsInfoList="featuredMaterialList"
                            :isHelpSellAct="isHelpSellAct"
                            :isHelpSellActivity="isHelpSellActivity"
                            :isHelpSellGroup="isHelpSellGroup"
                            :isSelf="isSelf"
                            :newParentMoments="newParentMoments"
                            :parentGroupMomentsList="parentGroupMomentsList"
                        ></v3>
                    </v>
                    <v6 :captainData="captainData" :isB="isB" :recLists="recLists" v-if="recLists.length"></v6>
                    <v2
                        :isInServicePromiseGray="servicePromiseInfo && !tools.isEmptyPromise(servicePromiseInfo.groupServicePromiseInfo)"
                        :servicePromiseInfo="servicePromiseInfo"
                        v-if="servicePromiseInfo && !tools.showStarServicePromise(servicePromiseInfo)"
                    ></v2>
                </block>
                <v class="g_w" v-if="captainQrcodeList.length">
                    <v class="b2z">
                        <g externalClass="aio" :src="imgUtil.getCDNImgURL('wx/ca4e')"></g>
                        <text>请先加好友或进群，确认邻居身份后再下单</text>
                    </v>
                    <v class="g_x">
                        <g
                            lazyLoad
                            @tap.native="adn($event, { src: item.fansCard.cardUrl })"
                            :data-src="item.fansCard.cardUrl"
                            externalClass="m1"
                            mode="aspectFill"
                            resizeMaxWidth="270"
                            :src="item.fansCard.cardUrl"
                            v-for="(item, index) in captainQrcodeList"
                            :key="index"
                        ></g>
                    </v>
                </v>
                <v class="ei9" id="activity-desc" v-if="totalImageVosNum && (!imageTextOnlyHasLabel || isB)">
                    <v :class="'g_r ' + (imageTextFolded ? 'dfw' : '')">
                        <block v-if="!imageTextFolded || index === 0" v-for="(imageTextVosList, index) in imageTextVoRenderList" :key="index">
                            <v class="ei_" v-for="(item, index1) in imageTextVosList" :key="index1">
                                <v @tap.native.stop.prevent="initCopyText" v-if="item.type === MediaType.DESCRIBE">
                                    <v
                                        @longpress.native.stop.prevent="copyText($event, { idx: item.idx })"
                                        :class="'ah- ' + (selectTextIndex === item.idx ? 'e32' : '')"
                                        :data-idx="item.idx"
                                        space="nbsp"
                                    >
                                        <text class="b7">{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                                        <v class="e33" v-if="isCustomeCopyText && selectTextIndex === item.idx">
                                            <v class="e34">
                                                <v @tap.native.stop.prevent="handleCopyText" class="e35">复制文本</v>
                                                <v @tap.native.stop.prevent="handleCopy" class="e35 b2q" v-if="isContainUrl">复制链接</v>
                                                <v class="e36"></v>
                                            </v>
                                        </v>
                                    </v>
                                </v>

                                <e useNew @onImpr="mx($event, { item })" :data-item="item" v-if="item.type === MediaType.POSTER">
                                    <g
                                        lazyLoad
                                        @tap.native="
                                            handlePreviewImage($event, { item, src: (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content })
                                        "
                                        :data-item="item"
                                        :data-src="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content"
                                        externalClass="ei-"
                                        :externalStyle="'width:686rpx;' + (imageSizeData[item.idx] ? 'height:' + imageSizeData[item.idx] + 'rpx' : '')"
                                        mode="widthFix"
                                        resizeMaxWidth="1029"
                                        :src="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content"
                                        :watermark="watermark"
                                        :webp="false"
                                    ></g>
                                </e>

                                <e useNew @onImpr="mx($event, { item })" :data-item="item" observerClass="b4w" v-if="item.type === MediaType.THUMBNAIL">
                                    <g
                                        lazyLoad
                                        @tap.native="handlePreviewImage($event, { item, src: thumbnail })"
                                        :data-item="item"
                                        :data-src="thumbnail"
                                        :externalClass="'aef ' + (thumbnailIndex < 3 ? 'eja' : '')"
                                        mode="aspectFill"
                                        resizeWidth="336"
                                        :src="thumbnail"
                                        :watermark="watermark"
                                        v-for="(thumbnail, thumbnailIndex) in (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content"
                                        :key="thumbnailIndex"
                                    ></g>
                                    <v class="fwa" v-if="(item.content.length + 1) % 3 === 0"></v>
                                </e>

                                <e
                                    longObserver
                                    @onImpr="ms($event, { idx: item.idx })"
                                    @onLeave="mu($event, { idx: item.idx })"
                                    :data-idx="item.idx"
                                    intersectionRatio="1"
                                    :rootBottom="videoEleHeight"
                                    :rootTop="videoEleHeight"
                                    v-if="item.type === MediaType.VIDEO"
                                >
                                    <v
                                        @longpress.native="eL($event, { url: (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content })"
                                        :data-url="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content"
                                    >
                                        <k
                                            :aigcVideo="aigcVideo"
                                            @onPlayEnded="playEnded($event, { idx: item.idx })"
                                            @onPlayVideo="playVideo($event, { idx: item.idx })"
                                            @onTimeUpdate="mw($event, { idx: item.idx })"
                                            :cover="item.cover"
                                            :data-idx="item.idx"
                                            externalClass="iw"
                                            :pause="videoPauseMap[item.idx]"
                                            :playing="currentPlayingIdx === item.idx"
                                            :url="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content"
                                        ></k>
                                    </v>
                                </e>

                                <v v-if="item.type === MediaType.LABEL && isB">
                                    <v :class="'f9 ' + ($isAcgTheme ? 'gc' : '')" v-for="(item, index2) in item.contentList" :key="index2">{{ item }}</v>
                                </v>

                                <e useNew @onImpr="adY($event, { item })" :data-item="item" v-if="item.type === MediaType.FANS_CARD">
                                    <v @tap.native="showFansCardDialog($event, { fansCard: item.fansCard })" class="g_u" :data-fans-card="item.fansCard">
                                        <v class="left">
                                            <g externalClass="g_v" :src="item.fansCard.cardUrl"></g>
                                            <v class="q4">
                                                <v class="t">{{ item.fansCard.cardName }}</v>
                                                <v class="nk">{{ item.fansCard.cardDesc }}</v>
                                            </v>
                                        </v>
                                        <v class="right">添加团长</v>
                                        <v class="dii" v-if="showFansCardTips && item.isFirstFansCard"></v>
                                    </v>
                                </e>

                                <v class="dxu" v-if="item.type === MediaType.PROMISE_CARD">
                                    <v class="t">
                                        <g externalClass="ge3" src="https://promotion.pddpic.com/promo/ktt/wx/1ad1.png.slim.png"></g>
                                        团购服务承诺
                                    </v>
                                    <rich-text class="dd" :nodes="item.previewContent"></rich-text>
                                </v>
                            </v>
                        </block>
                        <v class="g_s" v-if="imageTextFolded"></v>
                    </v>
                    <v @tap.native="ac8" class="g_t" v-if="imageTextFolded">查看更多详情</v>
                </v>
                <v id="anchor-service-promise-info"></v>
                <v2
                    groupServicePromiseBottomShow
                    :isInServicePromiseGray="servicePromiseInfo && !tools.isEmptyPromise(servicePromiseInfo.groupServicePromiseInfo)"
                    :servicePromiseInfo="servicePromiseInfo"
                    v-if="servicePromiseInfo"
                ></v2>
                <v class="ejb"></v>
            </v>
            <v class="bf4" id="goodslistSlicer"></v>
            <v @tap.native="ac_" class="g9t" v-if="foreignGoodsId && relatedSupplyActivityNo == 1">
                <v class="g9u">达到起拍件数需要去采购</v>
                <v class="g9v">去采购</v>
            </v>
            <ow
                :activityNo="collectionActivityNo"
                :autoLoadData="false"
                externalClass="g_y"
                id="food-principle-location"
                :storeList="storeList"
                :storeNum="storeNum"
                v-if="storeList.length"
            ></ow>
            <v id="goods-list-anchor" :style="scrollToGoodsAndRenderFirst ? 'height:100vh' : ''"></v>
            <v :class="scrollToGoodsAndRenderFirst ? 'g9n' : ''">
                <v id="activity-goods-list" :style="scrollToGoodsAndRenderFirst ? 'margin-top:' + goodsListFixedTop + 'rpx' : ''">
                    <v class="ejg" v-if="isB || totalGoodsCnt !== 1 || soldOutGoodsCnt">
                        <v id="single-goods-lists" v-if="tabs.length || soldOutGoodsCnt">
                            <v
                                class="dh8"
                                :style="'top: ' + stickBarTop + 'px; height:' + ((showSearchBar ? 108 : 0) + (hasHorTabs ? 92 : 0)) + 'rpx; z-index: 105; background-color: white'"
                                v-if="showSearchBar || hasHorTabs"
                            >
                                <v class="fwv" id="activityGoodsSearchBar" :style="!showSearchBar ? 'display: none' : ''">
                                    <v class="g_z">
                                        <vy
                                            @onSearchCarouselFocus="onSearchCarouselFocus"
                                            :carouselList="searchbarCarouselList"
                                            :curRecommendIndex="curRecommendIndex"
                                            :isFocus="searchInputFocus"
                                            :searchInputText="searchInputText"
                                            v-if="goodsCnt > MIN_GOING_GOODS_COUNT_FOR_CAROUSEL && searchbarCarouselList.length"
                                        ></vy>
                                        <input
                                            @blur="adA"
                                            @confirm="trySearch"
                                            @focus="adz"
                                            @input="adB"
                                            class="ar4"
                                            confirmType="search"
                                            :placeholder="
                                                goodsCnt > MIN_GOING_GOODS_COUNT_FOR_CAROUSEL && searchbarCarouselList.length && !searchInputFocus
                                                    ? ''
                                                    : curRecommendInfo.goodsName || searchbarPlaceholder
                                            "
                                            placeholderClass="gu-"
                                            type="search"
                                            :value="searchInputText"
                                        />
                                        <v class="epk"></v>
                                        <v @tap.native="adC" class="ar_" v-if="!!searchInputText"></v>
                                    </v>
                                    <v @tap.native="trySearch" class="ar7" v-if="!!searchInputText || (curRecommendInfo.goodsName && searchInputFocus)">搜索</v>
                                </v>
                                <do
                                    @onTabSelect="handleTabSelect"
                                    inactiveTabItem="ejh"
                                    :selectTabKey="selectTabKey"
                                    tabItemContainer="av8"
                                    :tabs="tabs"
                                    tabsClass="av7"
                                    :tabsMap="tabsMap"
                                    v-if="hasHorTabs"
                                ></do>
                                <v id="cate-observer" style="height: 1px; margin-top: 3px"></v>
                            </v>
                            <v class="ejj">
                                <v style="background-color: #f4f4f4" v-if="hasColumnTabs">
                                    <v catchtouchmove class="dh8 g-s" :style="'top: ' + columnTopHeight + 'rpx;'">
                                        <vz
                                            @onTabSelect="handleTabSelect"
                                            :goodsScrollCtnHeight="goodsScrollCtnHeight"
                                            :isDebug="isDebug"
                                            :selectTabKey="selectTabKey"
                                            :tabs="tabs"
                                            :tabsMap="tabsMap"
                                        ></vz>
                                    </v>
                                </v>
                                <v :class="'infinite-list-ctn ' + (hasColumnTabs ? 'g-t' : 'ejk')" v-if="!showNoSearchResultBlock">
                                    <s useNewObserver @loadMore="loadMoreCacheList" :hasMore="hasMore" noMoreText="" :rootMargin="900" v-if="!useRecycle">
                                        <v
                                            class="eji"
                                            :data-idx="index"
                                            :id="'cate-' + index"
                                            v-if="
                                                tabsMap[tabItem].visibleCount > 0 && (isSearch || tabsIndexGoodsMap[tabItem][0][tabsMap[tabItem].list[0][0]].index <= tabsLoadIndex)
                                            "
                                            v-for="(tabItem, index) in tabs"
                                            :key="index"
                                        >
                                            <v class="awp" v-if="tabsMap[tabItem].showTopLine"></v>

                                            <v class="cate-name" :style="'top: ' + cateTopHeight + 'px;'" v-if="tabs.length > 1 && tabsMap[tabItem].visibleCount > 0">
                                                <v>{{ tabsMap[tabItem].categoryName }}</v>
                                                <ds @onAttached="onCateDetectorAttached" @onDetached="jO" :tabsIndex="index"></ds>
                                            </v>

                                            <dp
                                                :authGoodsStock="authGoodsStock"
                                                @activityLessThanThreeMin="fv($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @changeSpikeSubscribe="adH($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @clearAnimationGoodsId="adO($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @directBuyGoods="pH($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @immeditateBuy="immeditateBuy($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @onAssistAdd="handleAssistAdd($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @onAssistExpired="jK($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @onAssistGoing="j3($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @onAssistStart="jE($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @onCountChange="handleCountBlur($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @onDecrease="handleCountDecrease($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @onGroupBuyConutDownEnd="
                                                    loadGroupBuyData($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })
                                                "
                                                @onIncrease="handleCountIncrease($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @onRedeemReward="jD($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @onShare="handleShare($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @onShowCertificationDialog="adI($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @onShowDetail="
                                                    handleShowDetailById($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })
                                                "
                                                @onSubmit="handleSubmit($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @remindCaptain="fs($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @showRejectGuide="
                                                    showRejectGuide($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })
                                                "
                                                @spikeActivityStart="ft($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                @spikeActivityStop="fu($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                :canGoodsDirectPay="!blackGoodsDirectPay"
                                                :canPartHelpSell="canPartHelpSell"
                                                :captainUserNo="captainData.userNo"
                                                :collectionActivityNo="collectionActivityNo"
                                                :data-reject-id="'goods-item-component-' + list[0]"
                                                :goodsMap="tabsIndexGoodsMap[tabItem][tabsIndex]"
                                                :goodsRemindedMap="goodsRemindedMap"
                                                :goodsSubscribeNumMap="goodsSubscribeNumMap"
                                                :groupBuyShareData="groupBuyShareData"
                                                :hiddenSoldQuantity="false"
                                                :id="'goods-item-component-' + list[0]"
                                                :indexLabel="index + '-' + tabsIndex"
                                                :isB="isB"
                                                :isColumnTabs="isColumnTabs"
                                                :isDebug="isDebug"
                                                :isDistributionHelper="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                                :isHelpSellAct="isHelpSellAct"
                                                :isHelpSellActivity="isHelpSellActivity"
                                                :isShare="isShare"
                                                :isShareHelpSellActivity="isShareHelpSellActivity"
                                                :isSingleDirectBuy="isLocalLivingActivity"
                                                :isSiteManagerDistribution="isSiteManagerDistribution"
                                                :list="list"
                                                :serverTime="serverTime"
                                                :showAnimationGoodsId="showAnimationGoodsId"
                                                :showCommissionPrice="showCommissionPrice"
                                                :showGoodsStockType="showGoodsStockType"
                                                :status="status"
                                                :watermark="watermark"
                                                v-if="list.length > 0 && (isSearch || tabsIndexGoodsMap[tabItem][tabsIndex][list[0]].index <= tabsLoadIndex)"
                                                v-for="(list, tabsIndex) in tabsMap[tabItem].list"
                                                :key="tabsIndex"
                                            ></dp>
                                        </v>
                                    </s>
                                    <v id="recycle-goods-list" v-else>
                                        <v
                                            class="eji"
                                            :data-idx="index"
                                            :id="'cate-' + index"
                                            v-if="tabsMap[tabItem].visibleCount > 0 && tabsMap[tabItem].fragDexList[0] <= recycleBottom"
                                            v-for="(tabItem, index) in tabs"
                                            :key="index"
                                        >
                                            <v class="awp" v-if="tabsMap[tabItem].showTopLine"></v>

                                            <v class="cate-name" :style="'top: ' + cateTopHeight + 'px;'" v-if="tabs.length > 1 && tabsMap[tabItem].visibleCount > 0">
                                                <v>{{ tabsMap[tabItem].categoryName }}</v>
                                                <ds @onAttached="onCateDetectorAttached" @onDetached="jO" :tabsIndex="index"></ds>
                                            </v>

                                            <v
                                                class="frag"
                                                :id="'frag-' + tabsMap[tabItem].fragDexList[tabsIndex]"
                                                v-if="list.length > 0 && tabsMap[tabItem].fragDexList[tabsIndex] <= recycleBottom"
                                                v-for="(list, tabsIndex) in tabsMap[tabItem].list"
                                                :key="tabsIndex"
                                            >
                                                <v class="observer" id="observer-loadmore-top" v-if="enableRecycle && tabsMap[tabItem].fragDexList[tabsIndex] === recycleTop"></v>

                                                <v
                                                    class="observer"
                                                    id="observer-recycle-bottom"
                                                    v-if="enableRecycle && tabsMap[tabItem].fragDexList[tabsIndex] === recycleBottom"
                                                ></v>

                                                <v
                                                    :class="'aw8 ' + (isColumnTabs && tabs.length > 1 ? 'g-u' : 'aw9')"
                                                    :style="'height: ' + tabsIndexGoodsMap[tabItem][tabsIndex].recycleHeight + 'px'"
                                                    v-if="tabsIndexGoodsMap[tabItem][tabsIndex].recycleHeight"
                                                ></v>

                                                <dp
                                                    :authGoodsStock="authGoodsStock"
                                                    @activityLessThanThreeMin="
                                                        fv($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })
                                                    "
                                                    @changeSpikeSubscribe="adH($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                    @clearAnimationGoodsId="adO($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                    @directBuyGoods="pH($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                    @immeditateBuy="
                                                        immeditateBuy($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })
                                                    "
                                                    @onAssistAdd="
                                                        handleAssistAdd($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })
                                                    "
                                                    @onAssistExpired="jK($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                    @onAssistGoing="j3($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                    @onAssistStart="jE($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                    @onCountChange="
                                                        handleCountBlur($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })
                                                    "
                                                    @onDecrease="
                                                        handleCountDecrease($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })
                                                    "
                                                    @onGroupBuyConutDownEnd="
                                                        loadGroupBuyData($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })
                                                    "
                                                    @onIncrease="
                                                        handleCountIncrease($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })
                                                    "
                                                    @onRedeemReward="jD($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                    @onShare="handleShare($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                    @onShowDetail="
                                                        handleShowDetailById($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })
                                                    "
                                                    @onSubmit="handleSubmit($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                    @remindCaptain="fs($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                    @showRejectGuide="
                                                        showRejectGuide($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })
                                                    "
                                                    @spikeActivityStart="ft($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                    @spikeActivityStop="fu($event, { rejectId: 'goods-item-component-' + list[0], tagId: 'goods-item-component-' + list[0] })"
                                                    :canGoodsDirectPay="!blackGoodsDirectPay"
                                                    :canPartHelpSell="canPartHelpSell"
                                                    :collectionActivityNo="collectionActivityNo"
                                                    :data-reject-id="'goods-item-component-' + list[0]"
                                                    :goodsMap="tabsIndexGoodsMap[tabItem][tabsIndex]"
                                                    :goodsRemindedMap="goodsRemindedMap"
                                                    :goodsSubscribeNumMap="goodsSubscribeNumMap"
                                                    :groupBuyShareData="groupBuyShareData"
                                                    :hiddenSoldQuantity="false"
                                                    :id="'goods-item-component-' + list[0]"
                                                    :indexLabel="tabsMap[tabItem].fragDexList[tabsIndex] + '/' + index + '-' + tabsIndex"
                                                    :isB="isB"
                                                    :isColumnTabs="isColumnTabs"
                                                    :isDebug="isDebug"
                                                    :isDistributionHelper="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                                    :isHelpSellAct="isHelpSellAct"
                                                    :isHelpSellActivity="isHelpSellActivity"
                                                    :isShare="isShare"
                                                    :isShareHelpSellActivity="isShareHelpSellActivity"
                                                    :isSingleDirectBuy="isLocalLivingActivity"
                                                    :isSiteManagerDistribution="isSiteManagerDistribution"
                                                    :list="list"
                                                    :serverTime="serverTime"
                                                    :showAnimationGoodsId="showAnimationGoodsId"
                                                    :showCommissionPrice="showCommissionPrice"
                                                    :showGoodsStockType="showGoodsStockType"
                                                    :status="status"
                                                    :watermark="watermark"
                                                    v-else
                                                ></dp>

                                                <v
                                                    class="observer"
                                                    id="observer-loadmore-bottom"
                                                    v-if="enableRecycle && tabsMap[tabItem].fragDexList[tabsIndex] === recycleBottom"
                                                ></v>

                                                <v class="observer" id="observer-recycle-top" v-if="enableRecycle && tabsMap[tabItem].fragDexList[tabsIndex] === recycleTop"></v>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="aw4" v-if="(!useRecycle && hasMore) || (useRecycle && recycleBottom < allFragCnt - 1)">正在加载中</v>
                                    <v class="sold-out-goods-list" v-else-if="soldOutGoodsCnt > 0">
                                        <v v-if="realSearchText || isSoldOutBlockExpended">
                                            <v class="fvz"></v>
                                            <v class="l_" v-if="showSoldOutTopLine"></v>
                                            <dp
                                                isSoldOut
                                                :authGoodsStock="authGoodsStock"
                                                @clearAnimationGoodsId="adO($event, { rejectId: 'goods-item-component-' + list[0] })"
                                                @onShowDetail="handleShowDetailById($event, { rejectId: 'goods-item-component-' + list[0] })"
                                                @remindCaptain="fs($event, { rejectId: 'goods-item-component-' + list[0] })"
                                                @showRejectGuide="showRejectGuide($event, { rejectId: 'goods-item-component-' + list[0] })"
                                                :canPartHelpSell="canPartHelpSell"
                                                :collectionActivityNo="collectionActivityNo"
                                                :data-reject-id="'goods-item-component-' + list[0]"
                                                :goodsMap="soldOutGoodsTabsMap[fragIndex]"
                                                :goodsRemindedMap="goodsRemindedMap"
                                                :goodsSubscribeNumMap="goodsSubscribeNumMap"
                                                :groupBuyShareData="groupBuyShareData"
                                                :hiddenSoldQuantity="false"
                                                :isB="isB"
                                                :isColumnTabs="isColumnTabs"
                                                :isDebug="isDebug"
                                                :isDistributionHelper="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                                :isHelpSellAct="isHelpSellAct"
                                                :isHelpSellActivity="isHelpSellActivity"
                                                :isShare="isShare"
                                                :isShareHelpSellActivity="isShareHelpSellActivity"
                                                :isSingleDirectBuy="isLocalLivingActivity"
                                                :isSiteManagerDistribution="isSiteManagerDistribution"
                                                :list="list"
                                                :serverTime="serverTime"
                                                :showAnimationGoodsId="showAnimationGoodsId"
                                                :showCommissionPrice="showCommissionPrice"
                                                :showGoodsStockType="showGoodsStockType"
                                                :status="status"
                                                :watermark="watermark"
                                                v-for="(list, fragIndex) in soldOutGoodsTabs"
                                                :key="fragIndex"
                                            ></dp>
                                            <v @tap.native="toggleSoldOutBlock" class="aw5" v-if="!realSearchText && goodsCnt">
                                                收起全部
                                                <v class="aw7"></v>
                                            </v>
                                        </v>
                                        <v @tap.native="toggleSoldOutBlock" v-else>
                                            <v class="l_" v-if="goodsCnt > soldOutGoodsCnt"></v>
                                            <v class="aw5">
                                                有{{ soldOutGoodsCnt }}个商品已不可购买，点击查看
                                                <v class="aw6"></v>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                                <v :class="'gn_ ' + (hasColumnTabs ? 'g-t' : 'ejk')" v-else>
                                    <bw
                                        hintText="暂无搜索结果"
                                        type="search"
                                        :url="
                                            $isAcgTheme
                                                ? 'https://promotion.pddpic.com/promo/ktt/wx/fe88.png.slim.png'
                                                : 'https://promotion.pddpic.com/promo/ktt/wx/5a3a.png.slim.png'
                                        "
                                    ></bw>
                                </v>
                            </v>
                        </v>
                        <v v-else-if="goodsLoading">
                            <v class="aw4">正在加载中</v>
                        </v>
                        <v class="g_0" v-else-if="goodsLoadError">
                            <g externalClass="k1" mode="widthFix" :src="imgUtil.getCDNImgURL('wx/2aac')"></g>
                            <v class="m2">加载失败，请重试</v>
                            <v @tap.native="adG" class="aqf">重新加载</v>
                        </v>
                    </v>
                    <!-- parse <template is="barOfStopedOrDeleted" :data="{status:status,ActivityStatus:ActivityStatus,isB:isB,ableRecMoreActivity:ableRecMoreActivity}" v-if="(!visibleControler.check( 'fixedBarOfStopedOrDeleted',{isB:isB,isHelpSellAct:isHelpSellAct,isSiteManagerDistribution:isSiteManagerDistribution} ))"></template> -->
                    <block
                        name="barOfStopedOrDeleted"
                        v-if="
                            !visibleControler.check('fixedBarOfStopedOrDeleted', { isB: isB, isHelpSellAct: isHelpSellAct, isSiteManagerDistribution: isSiteManagerDistribution })
                        "
                    >
                        <v class="aw_" v-if="status === ActivityStatus.STOPPED || status === ActivityStatus.DELETE">
                            <v @tap.native="adZ" class="g-l" v-if="isAcg">
                                <v class="g-m"></v>
                                <v>排表</v>
                            </v>
                            <v @tap.native="goToMyOrderListOfActivity" class="btn axb">我的订单</v>
                            <block v-if="status === ActivityStatus.STOPPED">
                                <v @tap.native="handleRestart" class="btn aw-" v-if="isB">开启团购</v>
                                <v class="btn axa" v-else>团购已结束</v>
                            </block>
                            <block v-else>
                                <v @tap.native="handleRecover" class="btn aw-" v-if="isB">恢复团购</v>
                                <v class="btn axa" v-else>团购已删除</v>
                            </block>
                        </v>
                    </block>
                    <v class="fixed-footer-contianer">
                        <v @tap.native="toggleStorageIcon" class="c15" v-if="showFixedIconMask"></v>
                        <v
                            :class="
                                'c1w ' +
                                (showFixedIconMask ? 'g-k' : '') +
                                ' ' +
                                (showBottomSelectGoodsEntry ? 'g-c' : '') +
                                ' ' +
                                (alwaySetWithVideoWindow ? 'g-a' : '') +
                                ' ' +
                                (isWidthVideoWindow ? 'g-b' : '') +
                                ' ' +
                                (hideCouponSide ? 'g-d' : '')
                            "
                        >
                            <block v-if="!shoppingCartVisible">
                                <slot name="footer-top"></slot>
                                <v class="g-e" v-if="couponPendantInfo.showPendant">
                                    <v @tap.native.stop.prevent="bM" class="g-f"></v>
                                    <v :class="'akg ' + (couponPendantInfo.smallSize ? 'g-g' : '')">
                                        {{ couponPendantInfo.amountInteger }}
                                        <text class="g-h" v-if="couponPendantInfo.amountDecimal">.{{ couponPendantInfo.amountDecimal }}</text>
                                        <text>元</text>
                                    </v>
                                    <block v-if="couponPendantInfo.timeDay">
                                        <v class="ko">优惠券</v>
                                        <v class="kp">
                                            仅剩
                                            <v class="g-i cdd">{{ couponPendantInfo.timeDay }}</v>
                                            天
                                        </v>
                                    </block>
                                    <block v-else>
                                        <v class="ko">即将过期</v>
                                        <q :endTime="couponPendantInfo.effectiveTimeEnd" splitStyle="g-j" stressStyle="g-i"></q>
                                    </block>
                                </v>
                            </block>
                        </v>
                        <v7
                            :aggregateInfoList="aggregateInfoList"
                            :aigcVideo="aigcVideo"
                            @onRefresSelectSku="adU($event, { tagId: 'videoWindow' })"
                            @onWidthVideoWindow="adV($event, { tagId: 'videoWindow' })"
                            :bubbleList="bubbleList"
                            :captainData="captainData"
                            :collectionActivityNo="collectionActivityNo"
                            :createTime="originCreateTime"
                            :hotSaleCnt="hotSaleCnt"
                            id="videoWindow"
                            :isAdmin="isAdmin || isSelf"
                            :isBookmarked="isBookmarked"
                            :isFollow="isFollow"
                            :pageViewCount="pageViewCount"
                            :participateCount="participateCount"
                            :status="status"
                            :title="'个人主页'"
                            :videoInfo="floatingWindowVideo"
                            :visible="!shoppingCartVisible"
                            v-if="showVideoWidget && (showVideoByScrollTop || totalGoodsCnt > 1)"
                        ></v7>
                        <v
                            data-subscribe
                            @tap.native="ks"
                            class="g_2"
                            style="top: -206rpx"
                            v-if="
                                visibleControler.checkShowBottomQuickSelect(
                                    topQuickSelectEntryInViewPort,
                                    needQuicklyScrollTip,
                                    imgSizeLoadFinish,
                                    shoppingCartVisible,
                                    goodsCnt,
                                    soldOutGoodsCnt
                                ) &&
                                (isB || showQuickSelectBottomWidget)
                            "
                        >
                            <v class="g_3">
                                <swiper circular :autoplay="pageVisible" @change="onCurrentChange" class="g_4" :current="goodsPosIdx" :interval="2000">
                                    <swiper-item v-for="(item, index) in firstPageOfTopGoods" :key="index">
                                        <g lazyLoad externalClass="fc-" mode="aspectFill" resizeMaxWidth="372" :src="item.imgUrl" :watermark="watermark"></g>
                                    </swiper-item>
                                </swiper>
                                <v class="g_5"></v>
                                <v class="g_6" v-if="firstPageOfTopGoods.length > 1">{{ goodsPosIdx + 1 }}</v>
                            </v>
                            <e useNew @onImpr="kt" observerClass="g_8">
                                查看商品
                                <g externalClass="g_9" src="https://promotion.pddpic.com/promo/ktt/wx/5731.png.slim.png"></g>
                            </e>
                        </v>
                        <v @tap.native="scrollToTop" :class="'c16 ' + (showScrollToTop ? 'h4' : '')"></v>
                        <v
                            :class="
                                '__footer-bar __' +
                                visibleControler.getFixbottomClass({
                                    status: status,
                                    ActivityStatus: ActivityStatus,
                                    isB: isB,
                                    isHelpSellAct: isHelpSellAct,
                                    isSiteManagerDistribution: isSiteManagerDistribution,
                                    couponTextTips: couponTextTips,
                                    vipInfo: vipInfo,
                                    totalCount: totalCount,
                                    $gray: $gray
                                })
                            "
                        >
                            <block
                                v-if="
                                    (!shoppingCartVisible || firstPageRenderFinish) &&
                                    visibleControler.check('shoppingCartPlacehodler', {
                                        status: status,
                                        ActivityStatus: ActivityStatus,
                                        isB: isB,
                                        isHelpSellAct: isHelpSellAct,
                                        isSiteManagerDistribution: isSiteManagerDistribution
                                    })
                                "
                            >
                                <block v-if="totalCount == 0">
                                    <v class="ao8" v-if="bottomTipsSwiperList.length > 0 || (goodsCalDiscountPriceInfo && goodsCalDiscountPriceInfo.bannerText)">
                                        <swiper circular vertical :autoplay="pageVisible" class="ao9" :indicatorDots="false" :interval="3000">
                                            <swiper-item v-if="goodsCalDiscountPriceInfo && goodsCalDiscountPriceInfo.bannerText">
                                                <v class="g-n">
                                                    <v class="bj5">
                                                        <g externalClass="gp" :src="goodsCalDiscountPriceInfo.icon"></g>
                                                        <v class="gr">{{ goodsCalDiscountPriceInfo.bannerText }}</v>
                                                    </v>
                                                    <v @tap.native="ad1" class="fn">{{ goodsList.length > 1 ? '去加购' : '去跟团' }}</v>
                                                </v>
                                            </swiper-item>
                                            <block v-else-if="bottomTipsSwiperList.length > 0">
                                                <swiper-item v-for="(item, index) in bottomTipsSwiperList" :key="index">
                                                    <v class="g-n">
                                                        <v class="bj5">
                                                            <g externalClass="gp" :src="item.displayIcon"></g>
                                                            <v class="gr">{{ item.displayTextInfo }}</v>
                                                            <block v-if="item.effectiveTimeEnd">
                                                                <block v-if="item.timeDay">，仅剩{{ item.timeDay }}天</block>
                                                                <q :endTime="item.effectiveTimeEnd" preText="，仅剩" secAccuracy="1" v-else></q>
                                                            </block>
                                                        </v>
                                                        <v @tap.native="ad1" class="fn">{{ goodsList.length > 1 ? '去加购' : '去跟团' }}</v>
                                                    </v>
                                                </swiper-item>
                                            </block>
                                        </swiper>
                                    </v>
                                </block>
                                <v class="ao8" v-else-if="bottomTipsBanner">
                                    <swiper circular vertical :autoplay="pageVisible" class="ao9" :indicatorDots="false" :interval="3000">
                                        <swiper-item>
                                            <v class="g-n">
                                                <v class="bj5">
                                                    <g externalClass="gp" :src="bottomTipsBanner.displayIcon"></g>
                                                    <v class="gr">{{ bottomTipsBanner.displayTextInfo }}</v>
                                                </v>
                                                <v @tap.native="ad1" class="fn">{{ goodsList.length > 1 ? '去加购' : '去跟团' }}</v>
                                            </v>
                                        </swiper-item>
                                    </swiper>
                                </v>
                                <v @tap.native="adW" class="g_1" v-if="ableRecMoreActivity">
                                    <v class="left">{{ status === ActivityStatus.STOPPED ? '当前团购已结束，点击查看更多好货' : '商品已售罄或下架，点击查看更多好货' }}</v>
                                    <v class="right">
                                        <g externalClass="as0" :src="item.picUrl" v-for="(item, index) in recActivityTipDisplayImg" :key="index"></g>
                                    </v>
                                </v>
                                <v class="arg" v-if="visibleControler.isBusinessAndPreview({ isB: isB, status: status, ActivityStatus: ActivityStatus })">
                                    当前为预览状态，团购尚未发布
                                </v>
                            </block>
                            <dr
                                showOrderEntry
                                inActivity
                                :ableRecMoreActivity="ableRecMoreActivity"
                                @activityStop="handleActivityStop"
                                @goActivityOwnerHome="goActivityOwnerHome"
                                @goToMyOrderListOfActivity="goToMyOrderListOfActivity"
                                @handleAcgSchedule="handleShowActivityGoodsPanel"
                                @handleActivityStart="handleActivityStart"
                                @handleSubmit="handleSubmit"
                                @scrollToGoodsAction="scrollToGoodsAction"
                                @subscribeActivityStart="subscribeActivityStart"
                                @toggleShoppingCart="toggleShoppingCart"
                                :collectionActivityNo="collectionActivityNo"
                                :couponPrice="couponPrice"
                                :currentPrice="currentPrice"
                                :endTime="endTime"
                                :followOrderChainList="followOrderChainList"
                                :goodsCalDiscountPriceInfo="goodsCalDiscountPriceInfo"
                                :groupFmtPrice="activityPrice"
                                :hasDoubleElevenActivity="hasDoubleElevenActivity"
                                :hotSaleCnt="hotSaleCnt"
                                :isActivityC="!isB"
                                :isB="isB"
                                :isLocalLivingActivity="isLocalLivingActivity"
                                :isSubscribed="isSubscribed"
                                :lessThan3Minutes="lessThan3Minutes"
                                :minPrice="minPrice"
                                :needsCheckMinPrice="needsCheckMinPrice"
                                :orderPrice="orderPrice"
                                :orderTagAtmosphereInfo="orderTagAtmosphereInfo"
                                :organizer="organizer"
                                :participateCount="participateCount"
                                :payPrice="payPrice"
                                :purchasedNum="purchasedNum"
                                :recMoreisDisableBtn="activityIsSoldOut"
                                :serverTime="serverTime"
                                :shopCartBarEmptyText="shopCartBarEmptyText"
                                :shoppingCartVisible="shoppingCartVisible"
                                :showShopCartEntry="!isLocalLivingActivity"
                                :startTime="startTime"
                                :status="status"
                                :subActivityType="subActivityType"
                                :submitButtonText="submitButtonText"
                                :subscribedNum="subscribedNum"
                                :totalCount="totalCount"
                                :totalGoodsCnt="totalGoodsCnt"
                                :transparent="
                                    visibleControler.transparentAnim({
                                        status: status,
                                        ActivityStatus: ActivityStatus,
                                        isB: isB,
                                        isHelpSellAct: isHelpSellAct,
                                        isSiteManagerDistribution: isSiteManagerDistribution,
                                        totalCount: totalCount
                                    })
                                "
                                v-if="
                                    visibleControler.check('shoppingCart', {
                                        status: status,
                                        ActivityStatus: ActivityStatus,
                                        isB: isB,
                                        isLocalLivingActivity: isLocalLivingActivity
                                    })
                                "
                            ></dr>
                            <v class="axc" v-if="visibleControler.isCustomerAndPreview({ isB: isB, status: status, ActivityStatus: ActivityStatus })">
                                <v class="axd">活动尚未发布</v>
                            </v>
                            <block v-if="!shoppingCartVisible">
                                <!-- parse <template is="barOfStopedOrDeleted" :data="{status:status,ActivityStatus:ActivityStatus,isB:isB,ableRecMoreActivity:ableRecMoreActivity,isAcg:$isAcgTheme}" v-if="visibleControler.check( 'fixedBarOfStopedOrDeleted',{isB:isB,isHelpSellAct:isHelpSellAct,isSiteManagerDistribution:isSiteManagerDistribution} )"></template> -->
                                <block
                                    name="barOfStopedOrDeleted"
                                    v-if="false"
                                    v-if="
                                        visibleControler.check('fixedBarOfStopedOrDeleted', {
                                            isB: isB,
                                            isHelpSellAct: isHelpSellAct,
                                            isSiteManagerDistribution: isSiteManagerDistribution
                                        })
                                    "
                                >
                                    <v class="aw_" v-if="status === ActivityStatus.STOPPED || status === ActivityStatus.DELETE">
                                        <v @tap.native="adZ" class="g-l" v-if="$isAcgTheme">
                                            <v class="g-m"></v>
                                            <v>排表</v>
                                        </v>
                                        <v @tap.native="goToMyOrderListOfActivity" class="btn axb">我的订单</v>
                                        <block v-if="status === ActivityStatus.STOPPED">
                                            <v @tap.native="handleRestart" class="btn aw-" v-if="isB">开启团购</v>
                                            <v class="btn axa" v-else>团购已结束</v>
                                        </block>
                                        <block v-else>
                                            <v @tap.native="handleRecover" class="btn aw-" v-if="isB">恢复团购</v>
                                            <v class="btn axa" v-else>团购已删除</v>
                                        </block>
                                    </v>
                                </block>
                                <slot name="footer-bottom"></slot>
                            </block>
                            <t bgColor="white"></t>
                        </v>
                    </v>
                </v>
            </v>
            <block v-if="!(goodsLoading || (!useRecycle && hasMore) || (useRecycle && recycleBottom < allFragCnt - 1) || searchLoading)">
                <v class="ejl" id="post-order-entry" v-if="!hidePositiveInfo">
                    <v1 @onShowPostOrder="jS" :captainUserNo="captainData.userNo" :collectionActivityNo="collectionActivityNo" :isB="isB"></v1>
                </v>
                <v id="chain-list">
                    <block v-if="!isB">
                        <v class="bit" v-if="!isHelpSellAct || showNormalChainListWithNoHelpRecord">
                            <np
                                :active="chainListActive"
                                :collectionActivityNo="collectionActivityNo"
                                :expressList="expressList"
                                :followShowType="followShowType"
                                id="order-chain-list"
                                :saleShowType="saleShowType"
                                v-if="collectionActivityNo && showOrderChainList"
                            ></np>
                        </v>
                        <block v-else>
                            <v
                                class="help-sell-list"
                                v-if="
                                    collectionActivityNo &&
                                    showOrderChainList &&
                                    (activityType === ACTIVITY_TYPE.SHRAE_HELP_SELL || (canMultiLevelHelpSell && activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER))
                                "
                            >
                                <np
                                    :active="chainListActive"
                                    :collectionActivityNo="collectionActivityNo"
                                    :followShowType="followShowType"
                                    id="order-chain-list"
                                    :saleShowType="saleShowType"
                                ></np>
                            </v>
                            <v class="help-sell-list" v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION && isShowHelpSellRank && showHelpSellRecord">
                                <v5
                                    :hasHelpSell="helpSellCopyActivity.status && helpSellCopyActivity.status === currentHelpSellStatus.HAS_SELL"
                                    :ownSellRecord="ownSellRecord"
                                    :recordList="helpSellRecordList"
                                ></v5>
                            </v>
                        </block>
                    </block>
                    <v class="bit" v-else>
                        <np
                            isB
                            :active="chainListActive"
                            :activityType="activityType"
                            :collectionActivityNo="collectionActivityNo"
                            :expressList="expressList"
                            :followShowType="followShowType"
                            id="order-chain-list"
                            :saleShowType="saleShowType"
                            v-if="collectionActivityNo && showOrderChainList"
                        ></np>
                    </v>
                </v>
                <v id="rec-feeds-wrap">
                    <nr
                        :activityIsSoldOut="activityIsSoldOut"
                        @handleShowRecFeeds="handleShowRecFeeds($event, { tagId: 'rec-feeds-list' })"
                        :captainData="captainData"
                        :collectionActivityNo="collectionActivityNo"
                        id="rec-feeds-list"
                        :isB="isB"
                    ></nr>
                </v>
                <v class="eh1">
                    <nq
                        :canComment="canComment"
                        :canCommentRole="canCommentRole"
                        :collectionActivityNo="collectionActivityNo"
                        :commentSettingType="commentSettingType"
                        :currUserCanComment="currUserCanComment"
                        id="message-board"
                        :isAdmin="isAdmin"
                        :isB="isB"
                        :isGroupAdmin="isGroupAdmin"
                        :isSelf="isSelf"
                        :ownerUserNo="captainData.userNo"
                        :showCommentOrder="showCommentOrder"
                    ></nq>
                </v>
                <v4 :collectionActivityNo="collectionActivityNo" :ownerUserNo="captainData.userNo" v-if="!isB"></v4>
                <ds @onAttached="jW" @onDetached="jX"></ds>
            </block>
            <v>
                <v class="g-r"></v>
                <t></t>
            </v>
        </v>
        <dq
            showImgMark
            inActivity
            groupBuyCanUse
            enableAssist
            :authGoodsStock="authGoodsStock"
            :barrageList="barrageListFilter"
            @close="closeSkuSelector($event, { tagId: 'sku-selector' })"
            @handleActivityStart="handleActivityStart($event, { tagId: 'sku-selector' })"
            @handleCheckBuyGroup="handleCheckBuyGroup($event, { tagId: 'sku-selector' })"
            @onAssistConfirm="jE($event, { tagId: 'sku-selector' })"
            @onGoodsShare="handleShare($event, { tagId: 'sku-selector' })"
            @onSelectSku="handleSelectSku($event, { tagId: 'sku-selector' })"
            @onShowCertificationDialog="adI($event, { tagId: 'sku-selector' })"
            @onShowShoppingCart="toggleShoppingCart($event, { tagId: 'sku-selector' })"
            @onSubmit="handleSubmit($event, { tagId: 'sku-selector' })"
            @remindCaptain="fs($event, { tagId: 'sku-selector' })"
            @subscribeActivityStart="subscribeActivityStart($event, { tagId: 'sku-selector' })"
            :canSimpleGoodsShare="isShare"
            :captainUserNo="captainData.userNo"
            class="ayc"
            :collectionActivityNo="collectionActivityNo"
            :currentPrice="currentPrice"
            :deliveryTimeType="effectPromiseInfo.deliveryTimeType"
            :disableDefaultSpec="disableDefaultSpec"
            :endTime="endTime"
            :goodsInfo="selectGoodsInfo"
            :goodsLimitBuyNum="goodsLimitBuyNum"
            :goodsRemindedMap="goodsRemindedMap"
            :groupVideoDownloadMod="captainData.groupVideoDownloadMod"
            id="sku-selector"
            :isActivityC="!isB"
            :isB="isB"
            :isSingleDirectBuy="isLocalLivingActivity"
            :isSubscribed="isSubscribed"
            :lessThan3Minutes="lessThan3Minutes"
            :minPrice="minPrice"
            :needsCheckMinPrice="needsCheckMinPrice"
            :orderGroupSn="orderGroupSn"
            :participateCount="participateCount"
            :purchasedNum="purchasedNum"
            :query="query"
            :selectSkuMap="selectSkuMap"
            :selectedList="selectedList"
            :selectedSkuId="selectGoodsInfo.selectedSkuId"
            :serverTime="serverTime"
            :show="showDetail"
            :showCommissionPrice="
                showCommissionPrice &&
                visibleControler.showCommissionDisplay(isHelpSellAct, canPartHelpSell, isB, activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER, isHelpSellActivity)
            "
            :showGoodsStockType="showGoodsStockType"
            :singleGroupBuyShareData="groupBuyShareData[selectGoodsInfo.goodsId]"
            :skuMap="skuSelectMap"
            :startTime="startTime"
            :status="status"
            :submitButtonText="submitButtonText"
            :subscribedNum="subscribedNum"
            :totalCount="totalCount"
            :trackingRole="isB ? -1 : 1"
            :useDirectBuy="!hasMinBuyGoods && !blackGoodsDirectPay"
            :watermark="watermark"
            v-if="firstPageRenderFinish"
        ></dq>
        <p @beforeClose="Hx" :customIndex="shoppingCartLevel" :show="shoppingCartVisible" v-if="firstPageRenderFinish">
            <v class="av2" slot="body">
                <d4 :barrageList="barrageListFilter" @onClose="Hx">
                    <v class="ejr">
                        <g externalClass="ejs" :src="captainData.avatar"></g>
                        <text class="a9l">{{ captainData.userName }}</text>
                        <text>（已选{{ totalCount }}件商品）</text>
                    </v>
                </d4>
                <v class="ejr" style="margin-top: 32rpx" v-if="barrageListFilter.length > 0">
                    <g externalClass="ejs" :src="captainData.avatar"></g>
                    <text class="a9l">{{ captainData.userName }}</text>
                    <text>（已选{{ totalCount }}件商品）</text>
                </v>
                <v class="aw2">
                    <scroll-view scrollY :class="'arz ' + (status === ActivityStatus.DOING && shoppingCartVisible ? 's3' : '') + ' '">
                        <v class="abd" v-if="totalCount > 0">
                            <v class="awk" v-for="(item, index) in selectedList" :key="index">
                                <du
                                    @countChange="handleCountInput"
                                    @decrease="handleCountDecrease"
                                    @increase="handleCountIncrease"
                                    @onShowDetail="handleShowDetailById"
                                    :goodsInfo="selectedGoodInfoMap[item]"
                                    :index="index"
                                    :isB="isB"
                                    :orderingSkuGivingGoods="orderingSkuGivingGoodsMap[item]"
                                    :selectSkuInfo="selectSkuMap[item]"
                                    :skuId="item"
                                    :skuInfo="selectedListSkuMap[item]"
                                ></du>
                            </v>
                            <block v-if="selectedSoldOutList.length">
                                <v class="g-o">
                                    <v>以下商品暂时无法购买</v>
                                    <v @tap.native="ads" class="g-p">
                                        <v class="g-q"></v>
                                        <v>清空</v>
                                    </v>
                                </v>
                                <v class="awk" v-for="(item, index) in selectedSoldOutList" :key="index">
                                    <du
                                        isSoldOut
                                        @countChange="handleCountInput"
                                        @decrease="handleCountDecrease"
                                        @increase="handleCountIncrease"
                                        @onShowDetail="handleShowDetailById"
                                        :goodsInfo="selectedGoodInfoMap[item]"
                                        :index="index"
                                        :isB="isB"
                                        :selectSkuInfo="selectSkuMap[item]"
                                        :skuId="item"
                                        :skuInfo="selectedListSkuMap[item]"
                                    ></du>
                                </v>
                            </block>
                        </v>
                        <bw
                            hintText="购物车还是空的~"
                            type="shoppingCard"
                            :url="$isAcgTheme ? 'https://promotion.pddpic.com/promo/ktt/wx/289d.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/5a3a.png.slim.png'"
                            v-else
                        ></bw>
                    </scroll-view>
                </v>
                <t></t>
            </v>
        </p>
        <dv @close="hideSubscribeGuide" @subscribe="subscribeMessage" v-if="subscribeGuideVisible"></dv>
        <dt :pointA="pointA" :pointC="pointC" v-if="firstPageRenderFinish"></dt>
        <p slow @close="adu" :show="showSelectRoleDialog" title="请选择要进行复制的身份" v-if="isB && allowCopy && isCopy === 1">
            <v class="es3" slot="body" v-if="showSelectRoleDialog">
                <v @tap.native="adv($event, { self: false })" class="dp0" :data-self="false">
                    <m :select="!selectRoleSelf"></m>
                    <g externalClass="g3" :src="captainData.avatar"></g>
                    <v>复制该团购，以管理员身份开团</v>
                </v>
                <v data-self @tap.native="adv" class="dp0">
                    <m :select="selectRoleSelf"></m>
                    <g externalClass="g3" :src="kttUserInfo.avatar"></g>
                    <v>复制该团购，以自己身份开团</v>
                </v>
                <t :bottom="114"></t>
                <v class="d30">
                    <v @tap.native="adw" class="uo">确定</v>
                    <t></t>
                </v>
            </v>
        </p>
        <v0 @hide="adI" :show="certificationDialogVisible" v-if="hasStartGoods"></v0>
        <!-- parse <include src="../../$/s.wxml"></include> -->
        <block>
            <d2
                @close="handleOperatePanelClose($event, { type: operatePanelType })"
                @onValueChange="handleOperateChange($event, { type: operatePanelType })"
                :data-type="operatePanelType"
                :disableScroll="operatePanelDisableScroll"
                :itemsClass="'__' + itemsClass"
                :operatePanelTheme="operatePanelTheme"
                :options="operatePanelOptions"
                :show="showOperatePanel"
                :showCancel="operatePanelShowCancel"
                :showGrayBottomLine="!!operatePanelTitle"
                :showSelectIcon="operatePanelSelectIcon"
                :title="operatePanelTitle"
                :value="operatePanelValue"
            ></d2>
        </block>
        <nl
            canShareGoods
            showShopCart
            :activityNo="collectionActivityNo"
            :barrageList="barrageListFilter"
            @onGoodsShare="handleShare($event, { tagId: 'quick-pay-checkout-panel' })"
            @onSelectSku="handleSelectSku($event, { tagId: 'quick-pay-checkout-panel' })"
            @openFirstRedpacket="openFirstRedpacket($event, { tagId: 'quick-pay-checkout-panel' })"
            @openSuperiseRedpacket="openSuperiseRedpacket($event, { tagId: 'quick-pay-checkout-panel' })"
            :endTime="endTime"
            :groupVideoDownloadMod="captainData.groupVideoDownloadMod"
            :hasCouponDiscount="hasCouponDiscount"
            id="quick-pay-checkout-panel"
            :lwOrderChance="quickPayCheckoutInfo.lwOrderChance"
            :mallCouponVO="mallCouponVO"
            :pageViewCount="pageViewCount"
            :participateCount="participateCount"
            :redPacketInfo="redPacketInfo"
            :servicePromiseInfo="servicePromiseInfo"
            :startTime="startTime"
            :validFirstCoupon="validFirstCoupon"
            :watermark="watermark"
            :wheelStyle="quickPayCheckoutInfo.wheelStyle"
            v-if="quickPayCheckoutInfo.show"
        ></nl>
        <!-- parse <include src="../../../e/db/a.wxml"></include> -->
        <block>
            <c2
                @close="closeProfileDialog"
                @fail="profileFail"
                @success="profileSuccess"
                :isModal="profileDialogIsModal"
                :scene="profileScene"
                :text="profileText"
                :title="profileTitle"
                v-if="showProfilePickDlg"
            ></c2>
        </block>
        <ek
            @changeSubscribeGuide="changeSubscribeGuide($event, { tagId: 'authRejectSubscribeGuide' })"
            :guideSrc="imgUtil.getCDNImgURL('wx/989b')"
            id="authRejectSubscribeGuide"
            :show="showRejectGuide"
        ></ek>
        <v9
            :activityIsSoldOut="activityIsSoldOut"
            @onHasRecActivity="adX($event, { tagId: 'rec-activity-panel' })"
            :captainData="captainData"
            :collectionActivityNo="collectionActivityNo"
            id="rec-activity-panel"
            :isStopped="status === ActivityStatus.STOPPED"
            :latestThreeImageList="latestThreeImageList"
            :title="'个人主页'"
            v-if="showRecActivityPanel"
        ></v9>
        <ce @emitter="ac9" :depsAry="[showVideoWidget]" :keyIdxJSON="keyIdxJSON"></ce>
        <an id="_wxModal"></an>
    </view>
</template>

<script>
import bw from '../../../e/b4/f/c';
import vy from '../../../activityAsy/a/9';
import __wtu_imp_g from '../../../e/bz/d';
import __wtu_imp_s from '../../../e/b4/h/b';
import ds from '../../$/cg';
import vz from './e/a';
import __wtu_imp_m from '../../../e/b4/c/a';
import __wtu_imp_q from '../../../e/eg/b';
import ow from '../../$/eh';
import dq from '../../$/ej';
import d2 from '../../../e/cs/a';
import dv from '../../$/em';
import __wtu_imp_t from '../../../e/b4/a/a';
import du from '../../$/mg';
import __wtu_imp_p from '../../../e/b7/c';
import __wtu_imp_k from '../../../activityAsy/a/z';
import dp from '../../$/c1';
import __wtu_imp_e from '../../../e/b1/b';
import dt from '../../../activityAsy/a/e';
import dr from '../../$/ee';
import v0 from '../../../activityAsy/a/w';
import v1 from '../../../activityAsy/a/q';
import c2 from '../../../e/db/c';
import v2 from './d/a';
import v3 from './i/a';
import nr from '../k/a';
import nq from '../g/a';
import v4 from '../l/a';
import np from '../i/a';
import v5 from '../../../activityAsy/a/ba';
import v6 from './h/a';
import nl from '../../$/mf';
import v7 from './l/a';
import ek from '../../../mainAsy/a/b4';
import v8 from './k/b';
import v9 from '../j/a';
import ce from '../../../e/cn/a';
import d4 from '../../$/dv';
import no from '../b/a';
import bt from '../../../e/x/c/b';
import an from '../../../e/ep/b';
import v_ from './g/a';
import wa from './b/a';
import wb from './j/a';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var o = require('../../../@babel/runtime/y');
var a = require('../../$/m1');
var i = require('../../$/m2');
var s = require('../../../c');
var r = require('../../$/e3');
var n = require('../../$/e5');
var d = require('../../$/j3');
var c = require('../../$/a0');
var l = require('../../$/jn');
var u = require('../../$/jr');
var h = require('../../$/jx');
var g = require('..');
var p = require('../../$/b3');
var v = require('../../$/lj');
var f = require('../../$/gh');
var m = require('../../$/b4');
require('../../../n/bh/a');
var y = require('../../$/kx');
var S = require('../../$/k6');
var b = require('../../$/fq');
var T = require('../../$/f0');
var k = require('../../$/f1');
var _ = require('../../$/a8');
var I = require('../../$/f');
var L = require('../../$/z');
var M = require('../../$/t');
var x = require('../../$/y');
var O = ['assistInfo'];
var C = (0, s.b$)({
    m: {
        _triggerEvent(t, a) {
            var { goodsId: i, point: r } = (0, s.g)(t);
            var n = this.goodsMap[i] || {};
            var { assistInfo: d } = n;
            var c = o(n, O);
            this.$emit(a, {
                detail: {
                    assistInfo: e(
                        e({}, d),
                        {},
                        {
                            goodsInfo: c
                        }
                    ),
                    point: r,
                    goodsId: i
                }
            });
        },
        jK(t) {
            var { goodsId: o } = (0, s.g)(t);
            var a = this.goodsMap[o] || {};
            var { assistInfo: i } = a;
            this.updateGoods(
                {
                    goodsId: o
                },
                {
                    assistInfo: e(
                        e({}, i),
                        {},
                        {
                            status: f.A.NONE
                        }
                    )
                }
            );
        },
        j3(t) {
            this.jE(t);
        },
        jD(t) {
            this._triggerEvent(t, 'onRedeemReward');
        },
        jE(t) {
            this._triggerEvent(t, 'onAssistStart');
        }
    }
});
var G = {
    j4(t) {
        var e = t.indexOf('?') > 0 ? '&' : '?';
        return t + e + 'imageInfo';
    },
    scrollToCaptainArea() {
        this.scrollToTargetBlock(this, '#anchor-service-promise-info');
    },
    scrollToGoodsAction(t) {
        if (void 0 === t) {
            t = true;
        }
        this.scrollToGoodsArea();
        if (t) {
            (0, s.K)({
                type: 'scroll_to_goods_action',
                tags: {
                    scrollToGoodsAction: 'click'
                }
            });
        }
    },
    j5() {
        var t;
        var e = (null === (t = this.imageTextVos) || void 0 === t ? void 0 : t.filter((t) => t.type === r.M.POSTER)) || [];
        if (e.length) {
            var o = Date.now();
            var a = e.length - 1;
            var { imgReqGroupList: i } = e.reduce(
                (t, e, o) => {
                    var { queue: i, imgReqGroupList: s } = t;
                    i.length < 50 ? i.push(e) : (s.push(i), (i = [e]));
                    if (o === a && i.length) {
                        s.push(i);
                        i = [];
                    }
                    return {
                        queue: i,
                        imgReqGroupList: s
                    };
                },
                {
                    queue: [],
                    imgReqGroupList: []
                }
            );
            var n = i.map((t) => {
                var e = t.map((t) => t.content);
                return new Promise((t, o) => {
                    this.$baseRequest({
                        url: '/api/ktt_gateway/image/batch_query_info',
                        $e: true,
                        $c: true,
                        $s: true,
                        data: {
                            imageUrlList: e
                        }
                    })
                        .then((e) => {
                            if (e.result) {
                                var { imageInfoList: o } = e.result;
                                t(o);
                            } else {
                                t([]);
                            }
                        })
                        .catch((t) => {
                            o(t);
                        });
                });
            });
            var d = {};
            this.allImgLoadPromise = Promise.all(n)
                .then((t) => {
                    var e = t || [];
                    this.addPerfTimeLogger('imgInfoLoadDuration', Date.now() - o);
                    i.forEach((t, o) => {
                        var a = e[o] || [];
                        (t || []).forEach((t, e) => {
                            d[t.idx] = {};
                            var o = (686 / ((0, s.k)(a, e + '.width') || 0)) * ((0, s.k)(a, e + '.height') || 0) || 0;
                            o = (o || 0).toFixed(0);
                            d[t.idx] = o;
                        });
                    });
                    this.allImgSizeUpdatePromise = this.$setDataAsync({
                        imageSizeData: d,
                        imgSizeLoadFinish: true
                    });
                })
                .catch(() => {
                    this.allImgSizeUpdatePromise = Promise.resolve();
                    this.setData({
                        imgSizeLoadFinish: true
                    });
                });
        } else {
            this.setData({
                imgSizeLoadFinish: true
            });
        }
    },
    j6() {
        this.createIntersectionObserver({})
            .relativeToViewport({
                bottom: 0
            })
            .observe('#goodslistSlicer', (t) => {
                var e = (0, s.k)(t, 'boundingClientRect.top');
                t.intersectionRatio > 0 || e < 0
                    ? this.setData({
                          needQuicklyScrollTip: false
                      })
                    : this.setData({
                          needQuicklyScrollTip: true
                      });
            });
    },
    checkAllImgLoadFinish: (0, s._)(function (t) {
        if (void 0 === t) {
            t = false;
        }
        var that = this;
        t ||
            that.$showLoading({
                delay: 500
            });
        return (0, s.d)(
            function () {
                if (that.allImgLoadPromise) {
                    return (0, s.f)(that.allImgLoadPromise.catch(s.e), function () {
                        var t = that.allImgSizeUpdatePromise;
                        return (0, s.f)(
                            t && that.allImgSizeUpdatePromise.catch(s.e),
                            function (t) {
                                that.allImgLoadPromise = null;
                                that.allImgSizeUpdatePromise = null;
                            },
                            !t
                        );
                    });
                }
            },
            function () {
                return (0, s.d)(
                    function () {
                        if (that.allImageTextRenderPromise) {
                            return (0, s.f)(that.allImageTextRenderPromise.catch(s.e), function () {
                                that.allImageTextRenderPromise = null;
                            });
                        }
                    },
                    function () {
                        (0, s.j)();
                    }
                );
            }
        );
    }),
    checkPreloadOrderList() {
        var { orderChainListLoaded: t } = this;
        t || this.handleFetchChainList();
    }
};
var w = (0, s.b$)({
    d: {
        needQuicklyScrollTip: true,
        imgSizeLoadFinish: false,
        imageSizeData: {}
    },
    attached() {
        this.j6();
    },
    m: G
});
var A = (0, s.I)(250);
var D = (0, s.b4)();
var P = 3 * ((D && D.windowHeight) || 812);
var R = 3 * S.R;
var B = {
    j7: (0, s._)(function (t) {
        var that = this;
        return (0, s.f)((0, s.eP)(that, '.cate-name'), function (o) {
            that.cateNameHeight = o;
            that.disconnectAllObserver();
            that.observerMap = {};
            return (0, s.a8)(
                that.j8({
                    startGoodsDex: 0,
                    endGoodsDex: R - 1,
                    extraData: t
                })
            );
        });
    }),
    j8(t) {
        var { startGoodsDex: e, endGoodsDex: o, extraData: a } = t;
        this.disconnectAllObserver();
        this.kc();
        return new Promise((t) => {
            var { tabsMap: i, tabs: s, goodsList: r } = this;
            if (0 === r.length || 0 === s.length) {
                if (r.length > 0 || s.length > 0) {
                    this._kp('init_frag_data');
                }
                return void this._ko(() => t());
            }
            var n;
            var d;
            var c;
            var l = {};
            var u = 0;
            var h = 0;
            var g = this._kn(s);
            var p = g ? i[g] : null;
            if (!p || !Array.isArray(p.fragDexList) || 0 === p.fragDexList.length) {
                this._kp('init_frag_data_tabmap', {
                    lastTab: g
                });
                return void this._ko(() => t());
            }
            var v = this._kn(p.fragDexList);
            if (!Number.isFinite(v)) {
                this._kp('init_frag_data_fragdex', {
                    lastFragDex: v
                });
                return void this._ko(() => t());
            }
            var f = v + 1;
            for (e = Math.min(e, r.length - 1), o = Math.min(o, r.length - 1); h < f; h++) {
                var { tabKey: m, tabsIndex: y, goodsMap: S } = this._ki(h);
                m in l || (l[m] = []);
                var b = Object.keys(S).length;
                u < e
                    ? (l[m][y] = {
                          recycleHeight: b * A
                      })
                    : ((l[m][y] = S), void 0 === n && ((n = h), (d = i[m].fragDexList[0])), (c = this.goodsMap[this._kn(i[m].list[y])].originIndex));
                if ((u += b) > o) {
                    break;
                }
            }
            var T = r.length > u;
            var k = {
                allFragCnt: f,
                tabsIndexGoodsMap: l,
                recycleTop: n,
                recycleBottom: h,
                startGoodsDex: d,
                endGoodsDex: c,
                enableRecycle: T
            };
            if (a) {
                Object.assign(k, a);
            }
            this.setData(k, () => {
                if (T) {
                    this.j_();
                }
                t();
            });
        });
    },
    j9() {
        var { startGoodsDex: t, endGoodsDex: e } = this;
        return this.j8({
            startGoodsDex: t,
            endGoodsDex: e
        });
    },
    j_() {
        this.kc();
        var t = this.createIntersectionObserver({});
        t.relativeToViewport({
            top: 0,
            bottom: 0
        }).observe('#recycle-goods-list', (t) => {
            if (t.intersectionRatio > 0) {
                if (this.recycleSearching) {
                    return;
                }
                this.initAllObserver();
                this._kr('recycle-goods-list visible initAllObserver', t);
            } else {
                if (this.recycleSearching) {
                    return;
                }
                this.disconnectAllObserver();
                this._kr('recycle-goods-list invisible disconnectAllObserver', t);
            }
        });
        this.goodsListObserver = t;
    },
    ka(t) {
        this.ke('recycle', t);
        this.ke('loadmore', t);
    },
    initAllObserver() {
        this.ka('top');
        this.ka('bottom');
    },
    kb(t) {
        this.kd('recycle', t);
        this.kd('loadmore', t);
    },
    disconnectAllObserver() {
        this.kb('top');
        this.kb('bottom');
    },
    kc() {
        var t;
        null === (t = this.goodsListObserver) || void 0 === t || t.disconnect();
        this.goodsListObserver = null;
    },
    kd(t, e) {
        var o = t + '-' + e;
        if (this.observerMap && this.observerMap[o]) {
            this.observerMap[o].disconnect();
            this.observerMap[o] = null;
        }
    },
    ke(t, e) {
        this.observerMap = this.observerMap || {};
        this.kd(t, e);
        var o = this.createIntersectionObserver({
            initialRatio: 'recycle' === t ? 1 : 0
        });
        o.relativeToViewport({
            top: P + ('recycle' === t && 'top' === e ? this.cateNameHeight : 0),
            bottom: P + ('recycle' === t && 'bottom' === e ? this.cateNameHeight : 0)
        }).observe('#observer-' + t + '-' + e, (o) => {
            var { boundingClientRect: a = {}, relativeRect: i = {}, intersectionRatio: s } = o || {};
            var r = 0 === s;
            'recycle' === t && r
                ? 'top' === e && (a.top || 0) > (i.bottom || 0)
                    ? (this._kr('quick loadmoretop', this.recycleTop, Date.now()), this['loadMore' + this._km(e)](true))
                    : 'bottom' === e && (a.bottom || 0) < (i.top || 0)
                    ? this._kr('recycle bottom on top', this.recycleBottom, Date.now())
                    : this['recycle' + this._km(e)]()
                : 'loadmore' !== t || r || this['loadMore' + this._km(e)]();
        });
        this.observerMap[t + '-' + e] = o;
    },
    recycleTop: (0, s._)(function () {
        var that = this;
        var { recycleTop: e } = that;
        that._kr('recycleTop', e);
        that.kb('top');
        return (0, s.f)((0, s.eP)(that, '#frag-' + e), function (o) {
            var a = o - 2;
            return (0, s.f)(
                that._kk(e, {
                    value: {
                        recycleHeight: a
                    },
                    rest: {
                        recycleTop: e + 1,
                        startGoodsDex: that._kl(e + 1, 'start')
                    }
                }),
                function () {
                    that.ka('top');
                }
            );
        });
    }),
    loadMoreTop: (0, s._)(function (t) {
        var that = this;
        var o = () => {
            if (that.hasShowQuickLoading) {
                that.$hideLoading();
                that.hasShowQuickLoading = false;
            }
        };
        var { recycleTop: a } = that;
        that._kr('loadMoreTop', a, t);
        if (0 === a) {
            var { fragData: i = {} } = that._kj(0);
            if (!i.recycleHeight) {
                return void o();
            }
        } else {
            a -= 1;
        }
        return (0, s.d)(
            function () {
                if (!t) {
                    that._kr('now loadMoreTop', a);
                    that.kb('top');
                    return (0, s.f)(
                        that._kk(a, {
                            rest: {
                                recycleTop: a,
                                startGoodsDex: that._kl(a, 'start')
                            }
                        }),
                        function () {
                            that.ka('top');
                            o();
                        }
                    );
                }
                if (that.hasShowQuickLoading) {
                    that._kq('loadMoreTop has showQuickLoading');
                } else {
                    that._kr('loadMoreTop start showQuickLoading');
                    (0, s.i)({
                        mask: true
                    });
                    that.hasShowQuickLoading = true;
                    that.disconnectAllObserver();
                    that.lastPageTop = -1;
                    var i = (0, s._)(function (t) {
                        that._kr('loadMoreTop scroll end', t);
                        return (0, s.f)(that._kk(t), function () {
                            return (0, s.f)(
                                that.$setDataAsync({
                                    recycleTop: t,
                                    recycleBottom: t
                                }),
                                function () {
                                    that.initAllObserver();
                                    o();
                                }
                            );
                        });
                    });
                    var r = function () {
                        return (0, s.A)(s.k7, function (t) {
                            return (0, s.D)(function () {
                                return t < 100
                                    ? (that._kr('loadMoreTop scroll to top', t), (0, s.a8)(i(0)))
                                    : (0, s.D)(function () {
                                          if (t === that.lastPageTop) {
                                              return (0, s.f)((0, s.dL)(that, '#frag-0'), function (a) {
                                                  var r = false;
                                                  that._kr('loadMoreTop page scroll stop', t, a);
                                                  var n = false;
                                                  var d = [];
                                                  var c = 0;
                                                  return (0, s.n)(
                                                      (0, s.eT)(
                                                          function () {
                                                              return !r && c < that.recycleTop;
                                                          },
                                                          function () {
                                                              return c++;
                                                          },
                                                          function () {
                                                              var { tabKey: o, tabsIndex: l, fragData: u = {} } = that._kj(c);
                                                              d.push({
                                                                  p: c,
                                                                  tab: (0, y.a)(o),
                                                                  tabsIndex: l,
                                                                  fragData: u
                                                              });
                                                              var { recycleHeight: h } = u;
                                                              if (h && 0 === l) {
                                                                  h += that.cateNameHeight;
                                                              }
                                                              return (0, s.d)(
                                                                  function () {
                                                                      if (!h || a + h > t) {
                                                                          n = true;
                                                                          that._kr('scroll stop found', t, a, h);
                                                                          return (0, s.f)(i(c), function () {
                                                                              r = true;
                                                                          });
                                                                      }
                                                                  },
                                                                  function () {
                                                                      a += h;
                                                                  }
                                                              );
                                                          }
                                                      ),
                                                      function () {
                                                          return (0, s.D)(function () {
                                                              if (!n) {
                                                                  that._kq('loadMoreTop page scroll stop but not found', t, a, d, that);
                                                                  that.$error({
                                                                      msg: 'loadMoreTop_stop_not_found',
                                                                      data: that
                                                                  });
                                                                  return (0, s.f)(i(c), function () {
                                                                      o();
                                                                  });
                                                              }
                                                          });
                                                      }
                                                  );
                                              });
                                          }
                                          that._kr('loadMoreTop scroll to', t);
                                          that.lastPageTop = t;
                                          setTimeout(r, 100);
                                      });
                            });
                        });
                    };
                    that.scrollInterval = setTimeout(r, 100);
                    that._kr('loadMoreTop setInterval', that.scrollInterval);
                }
            },
            function () {
                that._kr('loadMoreTop end', a, t);
            }
        );
    }),
    recycleBottom: (0, s._)(function () {
        var that = this;
        if (!that.hasShowQuickLoading) {
            var { recycleBottom: e } = that;
            that._kr('recycleBottom', e);
            that.kb('bottom');
            return 0 !== e
                ? (0, s.f)(
                      that._kk(e, {
                          value: {
                              recycleHeight: 0
                          },
                          rest: {
                              recycleBottom: e - 1,
                              endGoodsDex: that._kl(e - 1, 'end')
                          }
                      }),
                      function () {
                          that.ka('bottom');
                          that._kr('recycleBottom end', e);
                      }
                  )
                : void 0;
        }
        that._kq('recycleBottom has showQuickLoading');
    }),
    loadMoreBottom: (0, s._)(function () {
        var that = this;
        var { recycleBottom: e } = that;
        that._kr('loadMoreBottom', e);
        if (!(e >= that.allFragCnt - 1)) {
            e += 1;
            that.kb('bottom');
            return (0, s.f)(
                that._kk(e, {
                    rest: {
                        recycleBottom: e,
                        endGoodsDex: that._kl(e, 'end')
                    }
                }),
                function () {
                    that.ka('bottom');
                }
            );
        }
    }),
    kf: (0, s._)(function (t, e) {
        var { selectGoodsId: o, duration: a } = e;
        var that = this;
        var { recycleTop: r, recycleBottom: n, tabs: d, tabsMap: c, enableRecycle: l } = that;
        return (function () {
            if (l) {
                var e = false;
                var u = 0;
                if (o) {
                    var h = that.goodsMap[o];
                    if (!h) {
                        return void that._kp('goto_tab_goods');
                    }
                    u = h.tabsIndex;
                }
                var g = c[d[t]];
                if (!g || !g.fragDexList) {
                    return void that._kp('goto_tab_tab');
                }
                var p = g.fragDexList[u];
                return 'number' != typeof p
                    ? void that._kp('goto_tab_frag', {
                          frag: u,
                          fragDex: p
                      })
                    : (0, s.d)(
                          function () {
                              if (p >= r && p <= n) {
                                  return (0, s.f)(
                                      that.scrollToTabByDex(t, {
                                          selectGoodsId: o,
                                          duration: a
                                      }),
                                      function () {
                                          e = true;
                                      }
                                  );
                              }
                          },
                          function (a) {
                              if (e) {
                                  return a;
                              }
                              var { start: r, end: d } = that._getPreloadArea(p);
                              var c = {
                                  recycleTop: r
                              };
                              that.disconnectAllObserver();
                              that.$spliceUpdateGoods = true;
                              return (0, s.f)(that.genActiveFragAroundData(r, d), function () {
                                  if (d >= n) {
                                      c.recycleBottom = d;
                                  }
                                  return (0, s.f)(that.$setDataAsync(c), function () {
                                      that.$spliceUpdateGoods = false;
                                      return (0, s.f)(
                                          that.scrollToTabByDex(t, {
                                              selectGoodsId: o,
                                              duration: 0
                                          }),
                                          function () {
                                              return (0, s.d)(
                                                  function () {
                                                      if (d < n) {
                                                          return (0, s.a8)(
                                                              that.$setDataAsync({
                                                                  recycleBottom: d
                                                              })
                                                          );
                                                      }
                                                  },
                                                  function () {
                                                      that.initAllObserver();
                                                  }
                                              );
                                          }
                                      );
                                  });
                              });
                          }
                      );
            }
            return (0, s.a8)(
                that.scrollToTabByDex(t, {
                    selectGoodsId: o,
                    duration: a
                })
            );
        })();
    }),
    genActiveFragAroundData: (0, s._)(function (t, e) {
        var o = false;
        var that = this;
        var { allFragCnt: i, tabsMap: r } = that;
        var n = {};
        var d = 0;
        var c = 0;
        return (0, s.n)(
            (0, s.eT)(
                function () {
                    return !o && c <= e;
                },
                function () {
                    return c++;
                },
                function () {
                    if (!(c > i)) {
                        var l;
                        var { tabKey: u, tabsIndex: h, fragData: g } = that._kj(c);
                        return (0, s.d)(
                            function () {
                                if (!(c >= t && c <= e)) {
                                    return (0, s.D)(function () {
                                        if (g && g.recycleHeight) {
                                            return (0, s.D)(function () {
                                                if (!g.recycleHeight) {
                                                    return (0, s.f)((0, s.eP)(that, '#frag-' + c), function (t) {
                                                        l = {
                                                            recycleHeight: Math.ceil(t)
                                                        };
                                                    });
                                                }
                                                l = g;
                                            });
                                        }
                                        l = {
                                            recycleHeight: Math.ceil(r[u].list[h].length * A)
                                        };
                                    });
                                }
                                l = that._ki(c).goodsMap;
                                var o = Object.keys(l || {}).length;
                                d += o;
                            },
                            function () {
                                n['tabsIndexGoodsMap.' + u + '[' + h + ']'] = l;
                                return (0, s.D)(function () {
                                    if (d >= S.R) {
                                        return (0, s.f)(that.$setDataAsync(n), function () {
                                            n = {};
                                            d = 0;
                                        });
                                    }
                                });
                            }
                        );
                    }
                    o = true;
                }
            ),
            function () {
                return (0, s.a8)(that.$setDataAsync(n));
            }
        );
    }),
    preLoadAboverSoldOutGoods: (0, s._)(function () {
        var t;
        var that = this;
        var { goodsList: o, tabs: a, tabsMap: i, recycleBottom: r, recycleTop: n } = that;
        var d = (null == a ? void 0 : a.length) - 1;
        var c = null === (t = null == o ? void 0 : o.slice(-1)) || void 0 === t ? void 0 : t[0];
        return (function () {
            if (c) {
                var t = that.goodsMap[c];
                if (!t) {
                    return void that._kp('pre_load_goods');
                }
                var o = t.tabsIndex;
                var l = i[a[d]];
                if (!l || !l.fragDexList) {
                    return void that._kp('pre_load_tab');
                }
                var u = l.fragDexList[o];
                if ('number' != typeof u) {
                    return void that._kp('pre_load_frag', {
                        frag: o,
                        fragDex: u
                    });
                }
                if (u >= n && u <= r) {
                    return;
                }
                var { start: h, end: g } = that._getPreloadArea(u);
                var p = {
                    recycleTop: h
                };
                return (0, s.f)(that.genActiveFragAroundData(h, g), function () {
                    that.disconnectAllObserver();
                    if (g >= r) {
                        p.recycleBottom = g;
                    }
                    return (0, s.f)(that.$setDataAsync(p), function () {
                        return (0, s.d)(
                            function () {
                                if (g < r) {
                                    return (0, s.a8)(
                                        that.$setDataAsync({
                                            recycleBottom: g
                                        })
                                    );
                                }
                            },
                            function () {
                                that.initAllObserver();
                            }
                        );
                    });
                });
            }
        })();
    }),
    kg: (0, s._)(function () {
        var that = this;
        var { allFragCnt: e } = that;
        that.recycleSearching = true;
        that.disconnectAllObserver();
        for (
            var o = {
                    recycleTop: 0,
                    recycleBottom: e - 1
                },
                a = 0;
            a < e;
            a++
        ) {
            var { tabKey: i, tabsIndex: s } = that._kj(a);
            o['tabsIndexGoodsMap.' + i + '[' + s + '].recycleHeight'] = 0;
        }
        return o;
    }),
    _kh(t) {
        for (var { tabs: e, tabsMap: o } = this, a = '', i = 0, s = 0; s < e.length; s++) {
            var r = o[(a = e[s])].fragDexList[0];
            if (r + o[a].fragDexList.length > t) {
                i = t - r;
                break;
            }
        }
        return {
            tabKey: a,
            tabsIndex: i
        };
    },
    _ki(t) {
        var { tabKey: e, tabsIndex: o } = this._kh(t);
        var a = {};
        this.tabsMap[e].list[o].forEach((t) => {
            a[t] = this.goodsMap[t];
        });
        return {
            tabKey: e,
            tabsIndex: o,
            goodsMap: a
        };
    },
    _kj(t) {
        var { tabKey: e, tabsIndex: o } = this._kh(t);
        var { tabsIndexGoodsMap: a } = this;
        return {
            tabKey: e,
            tabsIndex: o,
            fragData: (0, s.k)(a, e + '.' + o)
        };
    },
    _kk(o, a) {
        var { value: i, rest: s = {} } = void 0 === a ? {} : a;
        return new Promise((a) => {
            var { tabKey: r, tabsIndex: n } = this._kh(o);
            var d = {};
            if (!i) {
                d = this._ki(o).goodsMap;
                var { tabsIndexGoodsMap: c } = this;
                r in c || (c[r] = []);
            }
            this.setData(e(t({}, 'tabsIndexGoodsMap.' + r + '[' + n + ']', i || d), s), () => {
                a();
            });
        });
    },
    _kl(t, e) {
        for (var { tabs: o, tabsMap: a } = this, i = 0, s = 0; s < o.length; s++) {
            for (var r = o[s], n = a[r].list, d = 0; d < n.length; d++) {
                if (a[r].fragDexList[d] === t) {
                    return 'start' === e ? i : i + n[d].length - 1;
                }
                i += n[d].length;
            }
        }
    },
    _getPreloadArea(t) {
        for (var { allFragCnt: e, tabsMap: o } = this, a = Math.ceil(P / A) + 1, i = t, s = t, r = 0, n = t - 1; n >= 0; n--) {
            var { tabKey: d, tabsIndex: c } = this._kh(n);
            i = n;
            if ((r += o[d].list[c].length) >= a) {
                break;
            }
        }
        r = 0;
        for (var l = t + 1; l < e; l++) {
            var { tabKey: u, tabsIndex: h } = this._kh(l);
            s = l;
            if ((r += o[u].list[h].length) >= a) {
                break;
            }
        }
        return {
            start: i,
            end: s
        };
    },
    _km(t) {
        var [e, ...o] = t;
        return e.toUpperCase() + o.join('');
    },
    _kn(t) {
        if (t instanceof Array) {
            return t[t.length - 1];
        }
    },
    _ko(t) {
        this.setData(
            {
                enableRecycle: false,
                allFragCnt: 0,
                recycleTop: 0,
                recycleBottom: 0
            },
            t
        );
    },
    _kp(t, o) {
        var { useRecycle: a, enableRecycle: i, recycleTop: s, recycleBottom: r, allFragCnt: n, goodsList: d, tabs: c, tabsMap: l } = this;
        this.$info({
            msg: 'recycle_guard_' + t,
            data: e(
                {
                    useRecycle: a,
                    enableRecycle: i,
                    recycleTop: s,
                    recycleBottom: r,
                    allFragCnt: n,
                    goodsListLen: (d || []).length,
                    tabsLen: (c || []).length,
                    tabsMapKeys: Object.keys(l || {}).length
                },
                o
            )
        });
    },
    _kq() {
        for (var t = arguments.length, e = new Array(t), o = 0; o < t; o++) {
            e[o] = arguments[o];
        }
        if (this.isDebug) {
            console.error(...e, Date.now());
        }
    },
    _kr() {
        for (var t = arguments.length, e = new Array(t), o = 0; o < t; o++) {
            e[o] = arguments[o];
        }
        if (this.isDebug) {
            console.log(...e, Date.now());
        }
    }
};
var N = (0, s.b$)({
    d: {
        recycleTop: 0,
        recycleBottom: 0,
        allFragCnt: 0,
        enableRecycle: false
    },
    initProperties: {
        observerMap: {},
        goodsListObserver: null
    },
    lifetimes: {
        detached() {
            this.disconnectAllObserver();
            this.kc();
        }
    },
    m: B
});
var F = (0, s.b4)();
var { navBarHeight: $ } = (0, s.H)();
var E = (0, s.ab)($);
var q = {
    initGoodsListArea: (0, s._)(function () {
        var that = this;
        var { showSearchBar: e, tabs: o, isColumnTabs: a, hasActivityTab: i } = that;
        var r = E + (i ? 72 : 0);
        var n = a && o && o.length > 1;
        var d = !a && o && o.length > 1;
        var c = 1 + (i ? 1 : 0);
        var l = 2 + (i ? 1 : 0);
        var u = {
            hasColumnTabs: n,
            hasHorTabs: d,
            stickBarTop: Math.floor((0, s.I)(r) - c)
        };
        return (0, s.d)(
            function () {
                if (n) {
                    var o = r + (e ? 124 : 0);
                    return (0, s.f)((0, s.eP)(that, '.fixed-footer-contianer'), function (e) {
                        e = e || 180;
                        var a = (0, s.ab)(F.windowHeight - e) - o;
                        a = that._jR(a);
                        Object.assign(u, {
                            goodsScrollCtnHeight: a,
                            columnTopHeight: o,
                            cateTopHeight: Math.floor((0, s.I)(o) - l)
                        });
                    });
                }
                if (d) {
                    var a = r + (d ? 92 : 0) + (e ? 124 : 0);
                    Object.assign(u, {
                        cateTopHeight: Math.floor((0, s.I)(a) - a)
                    });
                }
            },
            function () {
                that.setData(u);
            }
        );
    }),
    onCateDetectorAttached(t) {
        var { tabsIndex: e } = (0, s.g)(t);
        this.jP(e);
        var o = this.createIntersectionObserver({});
        o.relativeTo('#cate-observer').observe('#cate-' + e, (t) => {
            if (!this.scrolling && !this.$spliceUpdateGoods) {
                var { intersectionRatio: o } = t || {};
                if (0 !== o) {
                    this.setData({
                        selectTabKey: this.tabs[e]
                    });
                }
            }
        });
        this.cateDetectorObserverMap[e] = o;
    },
    jO(t) {
        var { tabsIndex: e } = (0, s.g)(t);
        this.jP(e);
    },
    jP(t) {
        var e = this.cateDetectorObserverMap;
        if (e[t]) {
            e[t].disconnect();
            e[t] = null;
        }
    },
    scrollToTabByDex: (0, s._)(function (t, e) {
        var { selectGoodsId: o, duration: a = 300 } = void 0 === e ? {} : e;
        var that = this;
        that.scrolling = true;
        var r;
        var { tabs: n } = that;
        that.setData({
            selectTabKey: n[t]
        });
        return (0, s.d)(
            function () {
                if (o) {
                    return (0, s.f)((0, s.dL)(that, '#cate-' + t + ' >>> .__goods-' + o), function (t) {
                        r = t;
                        if (n.length > 1) {
                            r -= (0, s.I)(94);
                        }
                        r -= 124;
                    });
                }
            },
            function () {
                return (0, s.d)(
                    function () {
                        if (!r) {
                            return (0, s.f)((0, s.dL)(that, '#cate-' + t), function (t) {
                                r = t;
                            });
                        }
                    },
                    function () {
                        var t = that._jQ();
                        r = Math.ceil(r - t);
                        return (0, s.d)(
                            function () {
                                if (a && r < 10000) {
                                    s.w.pageScrollTo({
                                        scrollTop: r,
                                        duration: a
                                    });
                                    return (0, s.a8)((0, s.cP)(a + 200));
                                }
                            },
                            function () {
                                return (0, s.f)(
                                    s.w.pageScrollTo({
                                        scrollTop: r,
                                        duration: 0
                                    }),
                                    function () {
                                        setTimeout(() => {
                                            that.scrolling = false;
                                        }, 100);
                                        if (o) {
                                            that.setData({
                                                needQuicklyScrollTip: false,
                                                showAnimationGoodsId: o
                                            });
                                        }
                                    }
                                );
                            }
                        );
                    }
                );
            }
        );
    }),
    scrollToGoodsArea: (0, s._)(function (t) {
        if (void 0 === t) {
            t = false;
        }
        var that = this;
        var { goodsList: o, soldOutGoodsCnt: a, showTopActivityNavBar: i, scrollToGoodsAndRenderFirst: r } = that;
        i ||
            (that.setData({
                hasActivityTab: true
            }),
            that.initGoodsListArea());
        that.checkPreloadOrderList();
        return (0, s.f)(that.checkAllImgLoadFinish(t), function () {
            return (0, s.D)(function () {
                if (r) {
                    return (0, s.f)((0, s.dL)(that, '#goods-list-anchor'), function (t) {
                        var o = (0, s.I)(E + 72);
                        t = Math.ceil(t - o + (0, s.I)(24));
                        return (0, s.f)(
                            s.w.pageScrollTo({
                                scrollTop: t,
                                duration: 0
                            }),
                            function () {
                                that.$emit('goodsListUnfixed');
                            }
                        );
                    });
                }
                o && o.length
                    ? that.scrollToTabByDex(0)
                    : a
                    ? that.scrollToSoldOutArea({
                          offsetTop: -(0, s.I)(72)
                      })
                    : (0, s.h)({
                          title: '商品加载中，请稍后'
                      });
            });
        });
    }),
    scrollToSoldOutArea: (0, s._)(function (t) {
        var e;
        var { selectGoodsId: o, offsetTop: a } = void 0 === t ? {} : t;
        var that = this;
        that.scrolling = true;
        return (0, s.d)(
            function () {
                return o
                    ? (0, s.f)((0, s.dL)(that, '.sold-out-goods-list >>> .__goods-' + o), function (t) {
                          e = t;
                          return (0, s.d)(
                              function () {
                                  if (!e) {
                                      return (0, s.f)((0, s.dL)(that, '.sold-out-goods-list'), function (t) {
                                          e = t;
                                      });
                                  }
                              },
                              function () {
                                  e -= $ + 124;
                                  return (0, s.f)(
                                      s.w.pageScrollTo({
                                          scrollTop: e,
                                          duration: 0
                                      }),
                                      function () {
                                          if (o) {
                                              that.setData({
                                                  needQuicklyScrollTip: false,
                                                  showAnimationGoodsId: o
                                              });
                                          }
                                      }
                                  );
                              }
                          );
                      })
                    : (0, s.a8)(
                          (0, s.gi)(that, '.sold-out-goods-list', {
                              skipNavBar: true,
                              offsetTop: a
                          })
                      );
            },
            function () {
                setTimeout(() => {
                    that.scrolling = false;
                }, 600);
            }
        );
    }),
    _jQ() {
        var { showSearchBar: t, isColumnTabs: e, tabs: o, hasActivityTab: a } = this;
        return (0, s.I)(E + (!e && o.length > 1 ? 92 : 0) + (t ? 124 : 0) + (a ? 72 : 0));
    },
    _getScrollTabHeaderHeight: () => (0, s.I)(E + 72),
    _jR(t) {
        var { tabs: e } = this;
        if (t >= 96 * e.length) {
            return t;
        }
        var o = Math.floor(t / 96);
        var a = t - 96 * o;
        return a < 38 ? 96 * (o - 1) + 58 : a >= 38 && a <= 58 ? t : 96 * o + 58;
    }
};
var j = (0, s.b$)({
    lifetimes: {
        attached() {
            this.cateDetectorObserverMap = {};
        }
    },
    m: q
});
var H = (0, s.b$)({
    d: {},
    m: {
        handleQuickSelectGoods: (0, s._)(function (t) {
            var that = this;
            var { tabs: o, goodsList: a, isSoldOutBlockExpended: i } = that;
            var { goodsId: r, entry: n, toastMsg: d } = (0, s.g)(t);
            return (0, s.d)(
                function () {
                    if (d) {
                        return (0, s.a8)(
                            (0, s.aj)({
                                title: d
                            })
                        );
                    }
                },
                function () {
                    that.checkPreloadOrderList();
                    return (0, s.f)(that.checkAllImgLoadFinish(!!d), function () {
                        (0, s.K)({
                            type: 'scroll_to_goods_action',
                            tags: {
                                scrollToGoodsAction: n
                            }
                        });
                        if (a && a.includes(r)) {
                            var { tabKey: t } = that.goodsMap[r];
                            var d = o.findIndex((e) => t === e);
                            that.handleTabSelect({
                                detail: {
                                    value: t,
                                    index: d,
                                    selectGoodsId: r
                                }
                            });
                        } else {
                            that.soldOutGoodsList && that.soldOutGoodsList.includes(r)
                                ? (i || that.toggleSoldOutBlock(),
                                  that.scrollToSoldOutArea({
                                      selectGoodsId: r
                                  }))
                                : (0, s.h)({
                                      title: '商品加载中，请稍后'
                                  });
                        }
                    });
                }
            );
        }),
        handleQuickSelectInViewPort() {
            this.setData({
                topQuickSelectEntryInViewPort: true
            });
        },
        handleLeaveViewPort() {
            this.setData({
                topQuickSelectEntryInViewPort: false
            });
        }
    }
});
var V = (0, s.b$)({
    d: {
        goodsPosIdx: 0,
        showBottomSelectGoodsEntry: false
    },
    m: {
        ks(t) {
            var { subscribe: e } = (0, s.g)(t);
            var { isB: o } = this;
            var { firstPageOfTopGoods: a, goodsPosIdx: i } = this;
            var r = a[i].goodsId;
            this.handleQuickSelectGoods({
                detail: {
                    goodsId: r,
                    entry: 'bottomSwiper'
                }
            });
            if (1 === a.length) {
                this.handleShowDetailById({
                    detail: {
                        id: r
                    }
                });
            }
            this.$click({
                page_el_sn: o ? s.a1.GOODS_POSITIONER : 5545345
            });
            var n = (0, s.k)(this, 'captainData.userNo');
            if (n && e) {
                (0, s.cr)(n);
            }
        },
        onCurrentChange(t) {
            var { current: e } = t.detail;
            this.setData({
                goodsPosIdx: e
            });
        },
        kt() {
            var { isB: t } = this;
            this.$impr({
                page_el_sn: t ? s.a1.GOODS_POSITIONER : 5545345
            });
            this.setData({
                showBottomSelectGoodsEntry: true
            });
        }
    }
});
var K = (0, s.b4)();
var { screenHeight: Q } = K;
var U = (0, s.b$)({
    d: {
        activityTopTabs: g.H,
        activityTabsNum: 3
    },
    m: {
        jS(t) {
            var { visible: e } = (0, s.g)(t);
            var { activityTopTabs: o } = this;
            o.forEach((t) => {
                if (t.value === g.J.POST_ORDER) {
                    t.visible = e;
                }
            });
            this.setData({
                activityTopTabs: o,
                activityTabsNum: o.filter((t) => t.visible).length
            });
        },
        handleShowRecFeeds() {
            var { activityTopTabs: t } = this;
            t.forEach((t) => {
                if (t.value === g.J.REC_FEEDS) {
                    t.visible = true;
                }
            });
            this.setData({
                activityTopTabs: t,
                activityTabsNum: t.filter((t) => t.visible).length
            });
        },
        jT() {
            var { activityTopTabs: t } = this;
            t.forEach((t) => {
                if (t.value === g.J.ORDER_LIST) {
                    t.label = '帮卖排行';
                }
            });
            this.setData({
                activityTopTabs: t
            });
        },
        jU(t, e, o) {
            null == t || t.disconnect();
            t = this.createIntersectionObserver({});
            var a = $ + (0, s.I)(72);
            t.relativeToViewport({
                top: -(a + 100),
                bottom: -(Q - a - 110)
            }).observe(e, (t) => {
                var { intersectionRatio: e } = t;
                this.scrollingToTarget ||
                    (e > 0 &&
                        (this.setData({
                            activeTab: o,
                            hasActivityTab: true
                        }),
                        this.initGoodsListArea()));
            });
        },
        jV() {
            var t;
            var e;
            var o;
            var a;
            var i;
            null === (t = this.orderChainBlockObserver) || void 0 === t || t.disconnect();
            null === (e = this.recFeedsBlockObserver) || void 0 === e || e.disconnect();
            null === (o = this.activityDescObserver) || void 0 === o || o.disconnect();
            null === (a = this.activityGoodsObserver) || void 0 === a || a.disconnect();
            null === (i = this.orderPostBlockObserver) || void 0 === i || i.disconnect();
            this.orderChainBlockObserver = null;
            this.recFeedsBlockObserver = null;
            this.activityDescObserver = null;
            this.activityGoodsObserver = null;
            this.orderPostBlockObserver = null;
        },
        initTabBlockObserver() {
            var { totalGoodsCnt: t, totalImageVosNum: e, isB: o, activityTopTabs: a } = this;
            if (o || 1 !== t) {
                if (t > 0) {
                    this.jU(this.activityGoodsObserver, '#activity-goods-list', g.J.GOODS);
                }
            } else {
                var i = a.findIndex((t) => t.value === g.J.GOODS);
                if (i >= 0) {
                    var s = a.splice(i, 1);
                    a.unshift(s[0]);
                }
                this.setData({
                    activityTopTabs: a
                });
            }
            if (e > 0) {
                this.jU(this.activityDescObserver, '#activity-desc', g.J.DETAIL);
            }
        },
        jW() {
            this.jU(this.orderPostBlockObserver, '#post-order-entry', g.J.POST_ORDER);
            this.jU(this.recFeedsBlockObserver, '#rec-feeds-wrap', g.J.REC_FEEDS);
            this.jU(this.orderChainBlockObserver, '#chain-list', g.J.ORDER_LIST);
        },
        jX() {
            var t;
            var e;
            var o;
            null === (t = this.orderPostBlockObserver) || void 0 === t || t.disconnect();
            null === (e = this.recFeedsBlockObserver) || void 0 === e || e.disconnect();
            null === (o = this.orderChainBlockObserver) || void 0 === o || o.disconnect();
        },
        jY: (0, s._)(function () {
            var that = this;
            return (0, s.o)(
                function () {
                    var { useRecycle: o, hasMore: a, tabs: i, goodsList: r, tabsMap: n, recycleBottom: d } = that;
                    return (function () {
                        if (o) {
                            var c = i.length - 1;
                            var l = r.slice(-1)[0];
                            var u = {
                                goodsListLen: (r || []).length,
                                tabsLen: (i || []).length,
                                tabsMapKeys: Object.keys(n || {}).length
                            };
                            var h = that.goodsMap[l];
                            var g = n[i[c]];
                            if (!h || !g || !g.fragDexList) {
                                return void that.$info({
                                    msg: 'recycle_guard_load_all_goods',
                                    data: u
                                });
                            }
                            var p = h.tabsIndex;
                            var v = g.fragDexList[p];
                            if ('number' != typeof v) {
                                return void that.$info({
                                    msg: 'recycle_guard_load_all_goods_frag',
                                    data: e(
                                        e({}, u),
                                        {},
                                        {
                                            frag: p,
                                            fragDex: v
                                        }
                                    )
                                });
                            }
                            var { start: f, end: m } = that._getPreloadArea(v);
                            var y = {
                                recycleTop: f,
                                needQuicklyScrollTip: false
                            };
                            that.disconnectAllObserver();
                            return (0, s.f)(that.genActiveFragAroundData(f, m), function () {
                                if (m >= d) {
                                    y.recycleBottom = m;
                                }
                                return (0, s.f)(that.$setDataAsync(y), function () {
                                    return (0, s.D)(function () {
                                        if (m < d) {
                                            return (0, s.a8)(
                                                that.$setDataAsync({
                                                    recycleBottom: m
                                                })
                                            );
                                        }
                                    });
                                });
                            });
                        }
                        return (0, s.d)(
                            function () {
                                if (a) {
                                    var e = true;
                                    return (0, s.G)(
                                        (0, s.eT)(
                                            function () {
                                                return !!e;
                                            },
                                            void 0,
                                            function () {
                                                return (0, s.f)(that.loadMoreCacheList(), function () {
                                                    e = that.hasMore;
                                                });
                                            }
                                        )
                                    );
                                }
                            },
                            function () {
                                return Promise.resolve();
                            }
                        );
                    })();
                },
                function (e) {
                    that.$info({
                        msg: 'activity top scroll error',
                        data: e
                    });
                    return Promise.resolve();
                }
            );
        }),
        scrollToTargetBlock: (0, s._)(function (t, e, o, a) {
            if (void 0 === o) {
                o = false;
            }
            if (void 0 === a) {
                a = 0;
            }
            var that = this;
            that.$showLoading({
                delay: 500
            });
            that.scrollingToTarget = true;
            var { useRecycle: r } = that;
            return (0, s.f)(that.checkAllImgLoadFinish(), function () {
                return (0, s.d)(
                    function () {
                        if (o) {
                            return (0, s.f)(
                                Promise.all([
                                    that.jY(),
                                    that.$setDataAsync({
                                        chainListActive: true,
                                        needQuicklyScrollTip: false
                                    })
                                ]),
                                function () {
                                    var t = that.zpSelectComponent('#order-chain-list');
                                    return (0, s.d)(
                                        function () {
                                            if ((null == t ? void 0 : t.firstFetch) && 'function' == typeof t.firstFetch) {
                                                return (0, s.a8)(t.firstFetch());
                                            }
                                        },
                                        function () {
                                            var t = that.zpSelectComponent('#rec-feeds-list');
                                            return (0, s.D)(function () {
                                                if ((null == t ? void 0 : t.loadFirstPageData) && 'function' == typeof t.loadFirstPageData) {
                                                    return (0, s.a8)(t.loadFirstPageData());
                                                }
                                            });
                                        }
                                    );
                                }
                            );
                        }
                    },
                    function () {
                        return (0, s.f)((0, s.dL)(t, e), function (t) {
                            var e = that._getScrollTabHeaderHeight();
                            t = Math.ceil(t - e);
                            return (0, s.f)(
                                s.w.pageScrollTo({
                                    scrollTop: t + a,
                                    duration: 0
                                }),
                                function () {
                                    if (r && o) {
                                        that.initAllObserver();
                                    }
                                    that.$hideLoading();
                                    setTimeout(() => {
                                        that.scrollingToTarget = false;
                                    }, 100);
                                }
                            );
                        });
                    }
                );
            });
        }),
        jZ(t) {
            var e;
            var o;
            var { tab: a } = (0, s.g)(t);
            var { isB: i, totalGoodsCnt: r } = this;
            if (!this.scrollingToTarget) {
                this.setData({
                    activeTab: a
                });
                this.$click({
                    page_el_sn: (null === (e = this) || void 0 === e ? void 0 : e.isB) ? 8177359 : 8177357,
                    extParams: {
                        tab_id: a
                    }
                });
                var n = (0, s.k)(this, 'data.captainData.userNo');
                switch ((n && !(null === (o = this) || void 0 === o ? void 0 : o.isB) && (0, s.cr)(n), a)) {
                    case g.J.DETAIL:
                        this.scrollToTargetBlock(this, '#activity-desc-container-wrap');
                        break;
                    case g.J.GOODS:
                        i || 1 !== r ? this.scrollToTargetBlock(this, '#activity-goods-list', false, 1) : this.scrollToTargetBlock(this, '#activity-desc-container-wrap');
                        break;
                    case g.J.POST_ORDER:
                        this.scrollToTargetBlock(this, '#post-order-entry', true, 1);
                        break;
                    case g.J.ORDER_LIST:
                        this.scrollToTargetBlock(this, '#chain-list', true, 1);
                        break;
                    case g.J.REC_FEEDS:
                        this.scrollToTargetBlock(this, '#rec-feeds-wrap', true, 1);
                }
            }
        },
        j0(t) {
            var { isB: e } = this;
            var { tabId: o } = (0, s.g)(t);
            this.$impr({
                page_el_sn: e ? 8177359 : 8177357,
                extParams: {
                    tab_id: o
                }
            });
        }
    }
});
var z = (0, s.b4)();
var { screenHeight: W } = z;
var J = (0, s.b$)({
    d: {
        showTopActivityNavBar: false,
        hasActivityTab: false
    },
    m: {
        j1() {
            var t;
            null === (t = this.activityTabObserver) || void 0 === t || t.disconnect();
            this.activityTabObserver = this.createIntersectionObserver({});
            this.activityTabObserver
                .relativeToViewport({
                    top: 0,
                    bottom: 2 * W
                })
                .observe('#top-tab-observer', (t) => {
                    var { intersectionRatio: e } = t;
                    if (e > 0) {
                        if (this.scrollToGoodsAndRenderFirst) {
                            return;
                        }
                        this.setData({
                            showTopActivityNavBar: false
                        });
                    } else {
                        this.setData({
                            showTopActivityNavBar: true,
                            hasActivityTab: true
                        });
                        this.initGoodsListArea();
                    }
                });
        }
    }
});
var { setBottomWidgetState: Y } = g.x;
var X = (0, s.b4)();
var Z = 'android' === X.platform;
var tt = 'ios' === X.platform;
var et = /^\d+$/;
var ot = Math.ceil((0, s.I)(470));
var { screenHeight: at } = X;
(0, s.p)({
    b: [
        (0, s.bI)({
            mapPageState: (t) => ({
                showQuickSelectBottomWidget: (0, g.Q)(t),
                showVideoWidget: (0, g.R)(t)
            }),
            mapDispatch: {
                setBottomWidgetState: Y
            }
        }),
        s.v,
        C,
        m.s,
        w,
        N,
        j,
        I.o,
        H,
        s.eg,
        L.s,
        M.b,
        V,
        x.q,
        U,
        s.gc,
        s.gd,
        s.cj,
        J
    ],
    options: {
        multipleSlots: true
    },
    soldOutGoodsList: [],
    totalGoodsList: [],
    decreaseFromShoppingCart: false,
    onAttachedTs: 0,
    goodsMap: {},
    skuMap: {},
    cancelOnSignIn: null,
    cancelPaySuccess: null,
    minRecycleCnt: 0,
    soldOutGoodsMap: {},
    goingToTab: false,
    allActivityImages: [],
    recycleSearching: false,
    skuSelectorComponent: null,
    loading: false,
    scrolling: false,
    scrollingToTarget: false,
    $spliceUpdateGoods: false,
    cateDetectorObserverMap: {},
    hasShowQuickLoading: false,
    scrollInterval: null,
    lastPageTop: null,
    cateNameHeight: 0,
    observerMap: {},
    goodsListObserver: null,
    _videoPlayTimeMap: {},
    imageTextVos: [],
    activityTabObserver: null,
    activityDescObserver: null,
    activityGoodsObserver: null,
    orderPostBlockObserver: null,
    recFeedsBlockObserver: null,
    orderChainBlockObserver: null,
    recFeedsComponent: null,
    recActivityPanelComp: null,
    cancelOnSocketPush: null,
    rejectSelectId: '',
    scrollHideTimer: 0,
    p: {
        hasLogin: [2, true],
        headerShown: [2, false],
        disableDefaultSpec: [2, false],
        lockSubStatus: [2, false],
        lockSubStatusVal: [0, ''],
        query: [3, {}],
        activityBg: [0, ''],
        organizer: [3, {}],
        storeNum: [1, 0],
        bubbleList: [4, []],
        isEternity: [2, false],
        storeList: [4, []],
        goodsList: [4, []],
        createTime: [0, ''],
        activityTagVO: [3, {}],
        endTime: [1, 0],
        startTime: [1, 0],
        isSubscribed: [2, false],
        isFollow: [2, false],
        participateCount: [1, 0],
        pageViewCount: [1, 0],
        subscribedNum: [1, 0],
        status: [1, 0],
        isShow: [2, true],
        isShare: [1, 1],
        isCopy: [1, 0],
        minPrice: [0, ''],
        selfRankingInfo: [3, {}],
        isB: [2, false],
        submitButtonText: [0, '跟团购买'],
        collectionActivityNo: [0, ''],
        allowCopy: [2, false],
        expressType: [1, 0],
        isHelpSellAct: [2, false],
        mallCouponVO: [3, {}],
        validFirstCoupon: [2, false],
        canReceiveSuperiseCoupon: [2, false],
        goodsLoading: [2, true],
        goodsLoadError: [2, false],
        activityType: [1, s.cm.NORMAL],
        helpSellCopyActivity: [
            3,
            {},
            function (t) {
                if (t) {
                    var { minCommissionPrice: e = 0, maxCommissionPrice: o = 0, extraSupplyMinPrice: a = 0, extraSupplyMaxPrice: i = 0 } = t;
                    var r = {
                        extraSupplyAmount: 0,
                        shareCommisionAmount: 0
                    };
                    if (i > 0) {
                        r.extraSupplyAmount = (0, s.gY)(a, i, 100, '-');
                    }
                    if (o > 0) {
                        r.shareCommisionAmount = (0, s.gY)(e, o, 100, '-');
                    }
                    this.s(r);
                }
            }
        ],
        selfPickCommissionVo: [3, {}],
        selfPickCommissionAmountRange: [0, ''],
        showGoodsStockType: [1, b.S.LIMIT_20_SHOW],
        authGoodsStock: [2, false],
        discountInfoList: [4, []],
        canPartHelpSell: [2, true],
        aggregateInfoList: [4, []],
        isSiteManagerDistribution: [2, false],
        isSetMentionCommision: [2, false],
        commissionAmountForB: [0, ''],
        captainData: [3, {}],
        showFixedIconMask: [2, false],
        userInfo: [3, {}],
        isSelf: [2, false],
        needsCheckMinPrice: [2, true],
        isShareHelpSellActivity: [2, false],
        supplyTips: [0, ''],
        canReceiveCoupon: [2, false],
        hasValidSuperiseCoupon: [2, false],
        hiddenSoldQuantity: [2, false],
        redPacketInfo: [3, {}],
        selfPickCommissionType: [1, 1],
        watermark: [3, {}],
        shopCartBarEmptyText: [0, '暂无选购商品'],
        mallCouponEventInfo: [3, {}],
        mallEntranceSetting: [3, {}],
        viewHelpsellbonus: [2, true],
        isHelpSellActivity: [2, false],
        isGroupAdmin: [2, false],
        showCommissionPrice: [2, true],
        helpSellRewardInfo: [3, {}],
        goodsLimitBuyNum: [1, v.L],
        hidePositiveInfo: [2, false],
        featuredMaterialList: [4, []],
        parentGroupMomentsList: [4, []],
        newParentMoments: [1, 0],
        isHelpSellGroup: [2, false],
        groupHelpSellAward: [3, {}],
        dragonTigerSn: [0, ''],
        hasHSProtocol: [2, false],
        orderChainListLoaded: [2, false],
        customerCase: [2, false],
        isAdmin: [2, false],
        canComment: [1, g.C.CAN],
        showCommentOrder: [1, g.c.TIME],
        canCommentRole: [1, g.d.ALL],
        commentSettingType: [1, g.e.NORMAL],
        currUserCanComment: [2, true],
        isShowHelpSellRank: [2, false],
        canMultiLevelHelpSell: [2, false],
        followShowType: [1, 0],
        saleShowType: [1, 0],
        expressList: [4, []],
        canMultiSkuLeapToOrder: [2, false],
        quickPayCheckoutInfo: [3, {}],
        followTemplateData: [3, {}],
        title: [0, ''],
        hasDoubleElevenActivity: [2, false],
        isBookmarked: [2, false],
        hasCouponDiscount: [2, false],
        followOrderChainList: [4, []],
        followGroupOrderChainList: [4, []],
        vipEntryInfo: [3, {}],
        subActivityType: [
            1,
            s.S.NORMAL,
            function (t) {
                this.s({
                    isLocalLivingActivity: t === s.S.LOCAL_LIFE
                });
            }
        ],
        barrageList: [
            4,
            [],
            function (t) {
                if (t) {
                    var e = ['promise', 'buy', 'text'];
                    var o = t.filter((t) => t && e.includes(t.type));
                    this.s({
                        barrageListFilter: o,
                        originBarrageList: t
                    });
                }
            }
        ],
        showShareTips: [
            2,
            false,
            function (t) {
                this.s({
                    showActivityBubble: !t
                });
            }
        ],
        abTest: [3, {}],
        totalGoodsCnt: [1, 0],
        promotionLabelList: [4, []],
        commentsLabelList: [4, []],
        firstPageOfTopGoods: [4, []],
        firstGoodsInfoMap: [3, {}],
        showPartialSkeletonImg: Boolean,
        isFinishLoading: Boolean,
        effectPromiseInfo: Object,
        activityPrice: String,
        blackGoodsDirectPay: Boolean,
        canFastOrder: Boolean,
        groupHeadBackgroundListV2: [4, []],
        firstOrderPromiseEntryInfo: [3, {}],
        goodsCalDiscountPriceInfo: [3, {}],
        isFromWxGroup: [2, false],
        scrollToGoodsAndRenderFirst: [2, false]
    },
    d: {
        isDebug: false,
        curRecommendIndex: 0,
        searchbarPlaceholder: '搜索商品名称、规格',
        curRecommendInfo: {},
        searchbarCarouselList: [],
        searchInputFocus: false,
        MIN_GOING_GOODS_COUNT_FOR_CAROUSEL: 20,
        groupBuyParams: null,
        currentPrice: '0',
        debugCount: 0,
        groupBuyShareData: {},
        isColumnTabs: false,
        selfPickCommissionAmountRange: '',
        SHARE_SCENE: s.gn,
        columnTopHeight: E + 124,
        shoppingCartVisible: false,
        totalCount: 0,
        orderGroupSn: '',
        SUB_ACTIVITY_TYPE: s.S,
        isSoldOutBlockExpended: false,
        defaultName: '更多好货',
        topHeight: E,
        MediaType: r.M,
        purchasedNum: 0,
        previewVideoIndex: -1,
        hasMore: true,
        tabsLoadIndex: 0,
        baseGoodsScrollHeight: 0,
        selectTabKey: '',
        ACTIVITY_TYPE: s.cm,
        currentPlayingIdx: -1,
        tabs: [],
        tabsMap: {},
        tabsIndexGoodsMap: {},
        soldOutGoodsList: [],
        selectedList: [],
        selectSkuMap: {},
        selectedSoldOutList: [],
        selectSkuMapCache: {},
        servicePromiseInfo: {},
        couponTextTips: '',
        canScroll: true,
        isSearch: false,
        showSearchBar: false,
        searchInputText: '',
        realSearchText: '',
        showNoSearchResultBlock: false,
        goodsListScrollTop: 0,
        showSoldOutTopLine: false,
        showDetail: false,
        skuSelectMap: {},
        selectGoodsInfo: {},
        ActivityStatus: s.M,
        shareCommisionRate: '',
        hasStart: true,
        endLess24Hours: false,
        lessThan3Minutes: false,
        goodsSubscribeNumMap: {},
        soldOutGoodsMap: {},
        orderingSkuGivingGoodsMap: {},
        goodsScrollCtnHeight: 0,
        toViewAnchor: '',
        $gray: {
            limitBuyNum: v.L,
            quantityThreshold: 200
        },
        shoppingCartLevel: {
            'z-index': 196
        },
        serverTime: 0,
        pointA: null,
        pointC: null,
        bonusNum: 0,
        showShareBonus: false,
        showMentionManagerBonus: false,
        extraSupplyRate: 0,
        showSelectRoleDialog: false,
        selectRoleSelf: false,
        hasPlatformCoupon: false,
        showMoreSupplyTips: true,
        isToggleHelpSellTips: false,
        isCopyText: false,
        waitFlyToCart: false,
        cachePointData: {},
        clearCachePoint: true,
        topQuickSelectEntryInViewPort: true,
        certificationDialogVisible: false,
        showAnimationGoodsId: '',
        goodsRemindedMap: {},
        hasStartGoods: false,
        couponPrice: 0,
        payPrice: 0,
        orderPrice: 0,
        isAndroid: Z,
        captainQrcodeList: [],
        supportExpress: false,
        soldOutGoodsCnt: 0,
        startGoodsDex: 0,
        endGoodsDex: 0,
        needQuicklyScrollTip: true,
        imgSizeLoadFinish: false,
        imageSizeData: {},
        isLocalLivingActivity: false,
        videoPauseMap: {},
        videoEleHeight: ot,
        pageVisible: true,
        orderTagAtmosphereInfo: '',
        soldOutGoodsTabs: [],
        soldOutGoodsTabsMap: {},
        imageTextVoRenderList: [],
        activeTab: 1,
        showTopActivityNavBar: false,
        goodsListFixedTop: E + 72,
        showOrderChainList: false,
        chainListActive: false,
        showNormalChainListWithNoHelpRecord: false,
        ownSellRecord: {},
        helpSellRecordList: [],
        showHelpSellRecord: false,
        activityIsSoldOut: false,
        navBarHeight: $,
        totalImageVosNum: 0,
        useRecycle: false,
        firstPageRenderFinish: false,
        floatingWindowVideo: {},
        hotSaleCnt: 0,
        showRecActivityPanel: false,
        ableRecMoreActivity: false,
        alwaySetWithVideoWindow: false,
        keyIdxJSON: '{"showVideoWidget":0}',
        isCustomeCopyText: false,
        foreignGoodsId: '',
        lastSearchGoodsId: void 0,
        firstLoadFinished: false,
        goodsCnt: void 0,
        selectedGoodInfoMap: {},
        selectedListSkuMap: {},
        selectTextIndex: void 0,
        copyTextContent: '',
        copyUrlsContent: '',
        isOverHeight: false,
        tapExpanded: false,
        imageTextFolded: false,
        recActivityTipDisplayImg: [],
        freqShowStore: {
            showAddFansTips: {
                show: false,
                frequency: 2
            }
        },
        isPreSell: false,
        bottomTipsSwiperList: [],
        barrageListFilter: [],
        canLeapToBuy: false,
        showScrollToTop: false,
        showActivityBubble: true,
        hideCouponSide: false,
        showVideoByScrollTop: false,
        hasPermitLicence: false
    },
    selectSkuMapCache: {},
    addToCartReported: false,
    allImgLoadPromise: null,
    allImgSizeUpdatePromise: null,
    allImageTextRenderPromise: null,
    pendingImageTextRecycle: false,
    soldOutListHeight: 0,
    payFromSkuSelector: false,
    _permReqStartTs: 0,
    _permRenderStartTs: 0,
    lifetimes: {
        created() {
            this.goodsMap = {};
            this.skuMap = {};
            this.decreaseFromShoppingCart = false;
            this.soldOutGoodsList = [];
            this._videoPlayTimeMap = {};
            this.allImgLoadPromise = null;
            this.allImgSizeUpdatePromise = null;
            this.allImageTextRenderPromise = null;
            this.pendingImageTextRecycle = false;
            this.soldOutListHeight = 0;
        },
        attached() {
            this.onAttachedTs = Date.now();
            s.J.listen(143, () => {
                this.refreshSecKillNum();
            });
        },
        detached() {
            this.adN(this.currentPlayingIdx);
            if (this.cancelOnSignIn) {
                this.cancelOnSignIn();
            }
            s.J.cancel(143);
            if (this.cancelPaySuccess) {
                this.cancelPaySuccess();
            }
            this.jV();
            if (this.cancelOnSocketPush) {
                this.cancelOnSocketPush();
            }
        }
    },
    pageLifetimes: {
        show() {
            this.adP(true);
        },
        hide() {
            this.adN(this.currentPlayingIdx);
            this.adP(false);
        }
    },
    observers: {
        'isOverHeight,status,activityIsSoldOut,tapExpanded, totalGoodsCnt': function (t, e, o, a, i) {
            var r = t && (e === s.M.STOPPED || o || i > 1) && !a;
            this.s({
                imageTextFolded: r
            });
            if (!r && this.pendingImageTextRecycle) {
                this.pendingImageTextRecycle = false;
                this.adg();
            }
        }
    },
    m: {
        ac8() {
            this.s({
                tapExpanded: true
            });
        },
        ac9(t) {
            var { showVideoWidget: e } = (0, s.g)(t);
            if (e && !this.alwaySetWithVideoWindow) {
                this.s({
                    alwaySetWithVideoWindow: true
                });
            }
        },
        listenPayResult() {
            var that = this;
            s.J.cancel('payResult');
            this.cancelPaySuccess = s.J.listen('payResult', function (e) {
                var { collectionActivityNo: o } = void 0 === e ? {} : e;
                that.handlePaySuccess({
                    collectionActivityNo: o
                });
            });
        },
        changeFollow(t) {
            var e = (0, s.g)(t);
            this.t('changeFollow', e);
        },
        ac_() {
            var { foreignGoodsId: t, collectionActivityNo: e } = this;
            if (t && e) {
                (0, s.O)({
                    url: s.L.officeGoodsDetail,
                    params: {
                        goods_id: t,
                        is_community_goods: 1,
                        collection_activity_no: e
                    }
                });
            }
        },
        ada: (0, s._)(function (t) {
            var that = this;
            if (t) {
                return (0, s.G)(
                    (0, s.o)(
                        function () {
                            return (0, s.f)(
                                (0, s.b)(
                                    e(
                                        e({}, u.q),
                                        {},
                                        {
                                            data: {
                                                platform: 'xcx',
                                                collection_activity_no: t,
                                                query_goods_replenish_remind: 1,
                                                needs_local_service_entry: true,
                                                needs_floating_window_video: true
                                            }
                                        }
                                    )
                                ),
                                function (t) {
                                    var { result: e } = t;
                                    var { simpleGoodsList: a, goodsRemindedCountMap: i, remindedGoodsIdSet: s, floatingWindowVideo: r } = e || {};
                                    that.s({
                                        searchbarCarouselList: a || [],
                                        floatingWindowVideo: r
                                    });
                                    that.setBottomWidgetState({
                                        showVideoWidget: !!(null == r ? void 0 : r.url)
                                    });
                                    that.fr(i, s);
                                }
                            );
                        },
                        function (t) {
                            that.$error({
                                e: t,
                                msg: 'load searchbar carousel goods fail'
                            });
                        }
                    )
                );
            }
        }),
        loadGroupBuyData: (0, s._)(function (t) {
            var { orderGroupSn: o = '' } = void 0 === t ? {} : t;
            var a = false;
            var that = this;
            if (that.collectionActivityNo) {
                var r = {};
                return (that.goodsList || []).concat(that.soldOutGoodsList || []).reduce((t, e) => {
                    if (!t) {
                        var { goodsGroupPurchase: o } = that.goodsMap[e] || that.soldOutGoodsMap[e] || {};
                        if (o) {
                            t = true;
                        }
                    }
                    return t;
                }, false)
                    ? (0, s.n)(
                          (0, s.o)(
                              function () {
                                  return (0, s.f)(
                                      (0, s.b)(
                                          e(
                                              e({}, g.M),
                                              {},
                                              {
                                                  data: {
                                                      order_group_sn: o,
                                                      activity_no: that.collectionActivityNo
                                                  }
                                              }
                                          )
                                      ),
                                      function (t) {
                                          r = t;
                                      }
                                  );
                              },
                              function () {
                                  a = true;
                              }
                          ),
                          function (t) {
                              if (a) {
                                  return t;
                              }
                              if (r.result) {
                                  var e = r.result.myRelatedOrderGroups || [];
                                  var o = r.result.myRelatedOrderGroupMap || {};
                                  var n = [];
                                  var d = {};
                                  if (r.result.specifiedOrderGroup) {
                                      r.result.specifiedOrderGroup.isOthersGroup = true;
                                      n = [r.result.specifiedOrderGroup];
                                  }
                                  n.forEach((t) => {
                                      d[t.goodsId] = t;
                                  });
                                  e.forEach((t) => {
                                      d[t.goodsId] = (0, s.k)(o, t.goodsId + '[0]') || t;
                                  });
                                  that.s({
                                      groupBuyShareData: d
                                  });
                              }
                          }
                      )
                    : void 0;
            }
        }),
        fy() {
            this.s({
                selectedList: [],
                totalCount: 0,
                currentPrice: 0,
                selectSkuMap: {},
                selectSkuMapCache: {},
                couponTextTips: ''
            });
        },
        adb() {
            (0, s.T)({
                pageName: 'ktt_community_supply_group'
            });
        },
        handlePaySuccess(t) {
            var { collectionActivityNo: e } = t;
            if (!this.payFromSkuSelector) {
                try {
                    this.clearActivityShopCart(e);
                    this.fy();
                    this.$infoByBatch({
                        msg: 'handlePaySuccess: 清空购物车',
                        data: {
                            collectionActivityNo: e
                        }
                    });
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                    this.$error({
                        e: e,
                        msg: 'handlePaySuccess hook fail'
                    });
                }
            }
        },
        _adc(t) {
            var { selectedList: e, count: o, skuInfo: a } = t;
            var { goodsLimitBuyNum: i } = this;
            return e.length >= i && o && -1 === e.indexOf(a.skuId);
        },
        _add(t) {
            var { count: e, goodsInfo: o, skuId: a, selectSkuMap: i } = t;
            var { limitBuy: s = 0, count: r = 0, purchasedNum: n = 0 } = o;
            return !!s && e + r + n - ((i[a] && i[a].count) || 0) > s;
        },
        _ade(t) {
            var { count: e, skuInfo: o } = t;
            var { quantity: a } = o;
            return e > a;
        },
        getSelectSkuMap(t) {
            var { skuMap: o } = this;
            this.queryActivityShopCart(t)
                .then((t) => {
                    var { tabsIndexGoodsMap: a } = this;
                    this.s(
                        e(
                            {
                                selectSkuMapCache: t
                            },
                            this.fn({
                                skuMap: o,
                                tabsIndexGoodsMap: a,
                                selectSkuMapCache: t
                            })
                        ),
                        () => {
                            if (this.selectedList.length) {
                                this.getActivityOrderDicount();
                            }
                        }
                    );
                })
                .catch((t) => {
                    this.$error({
                        e: t,
                        msg: 'getSelectSkuMap fail'
                    });
                });
        },
        fn(t) {
            var { skuMap: o, tabsIndexGoodsMap: a, selectSkuMapCache: i } = t;
            var { selectSkuMap: r, goodsLimitBuyNum: n, isB: d } = this;
            var c = e(e({}, i || this.selectSkuMapCache), r);
            var l = {};
            var u = {};
            var h = {};
            var g = [];
            var p = 0;
            var f = 0;
            var m = e({}, a);
            Object.values(m).forEach((t) => {
                t.forEach((t) => {
                    if (void 0 === t.recycleHeight) {
                        Object.values(t).forEach((t) => {
                            t.count = 0;
                        });
                    }
                });
            });
            Object.values(this.goodsMap).forEach((t) => {
                t.count = 0;
            });
            Object.keys(c).map((t) => {
                if (o[t] && c[t].count) {
                    var { price: a, goodsId: i, tabKey: s, quantity: r, desensitizedQuantity: m } = o[t];
                    var y = this.goodsMap[i];
                    if (!(null == y ? void 0 : y.isOffShelves)) {
                        var S = (0, v.g)({
                            count: c[t].count,
                            goodsInfo: y,
                            selectedList: g,
                            skuInfo: e(
                                e({}, o[t]),
                                {},
                                {
                                    quantity: d ? r : m
                                }
                            ),
                            selectSkuMap: c,
                            customLimitBuyNum: n
                        });
                        if (S && s) {
                            var b = parseInt(t, 10);
                            var T = (y.count || 0) + S;
                            var k = o[b].selectSkuName;
                            l[t] = e(
                                e({}, c[t]),
                                {},
                                {
                                    count: S
                                }
                            );
                            g.push(b);
                            p += S;
                            f += a * S;
                            this.goodsMap[i].count = T;
                            this.goodsMap[i].selectSkuName = k;
                            u[t] = o[t];
                            h[t] = y;
                        }
                    }
                }
            });
            return {
                selectedList: g,
                totalCount: p,
                currentPrice: s.N.price(f, 100),
                selectSkuMap: l,
                selectedListSkuMap: u,
                selectedGoodInfoMap: h,
                tabsIndexGoodsMap: m
            };
        },
        adf(t) {
            var { searchGoodsId: o, orderGroupSn: a } = t;
            var { query: i = {}, collectionActivityNo: r } = this;
            r = r || i.collection_activity_no;
            if (i.order_group_sn && r) {
                return (0, s.b)(
                    e(
                        e({}, l.g),
                        {},
                        {
                            data: e(
                                {},
                                {
                                    activity_no: r,
                                    goods_id: o,
                                    order_group_sn: a
                                }
                            )
                        }
                    )
                );
            }
        },
        setInitActivityInfo(t) {
            var e = Date.now();
            var { supplyTips: o, imageTextVos: a, voucherTimeConfig: i } = t;
            if (o) {
                var n = (0, s.ei)(o, 24);
                t.showMoreSupplyTips = n > 414;
            }
            if (i && i.endDate) {
                i.endDateStr = s.N.time(i.endDate / 1000, 'YYYY-MM-dd');
                t.voucherTimeConfig = i;
            }
            var d = [];
            var c = false;
            var l = 0;
            var u = 0;
            var h = (a || []).filter((t) => t && 'object' == typeof t);
            this.imageTextVos = h.map((t, e) => {
                if (d.length < 3) {
                    if (r.M.POSTER === t.type && 'string' == typeof (null == t ? void 0 : t.content)) d.push(t.content);
                    else if (r.M.THUMBNAIL === t.type && Array.isArray(null == t ? void 0 : t.content)) {
                        for (var o of t.content) {
                            d.push(o);
                            if (3 === d.length) {
                                break;
                            }
                        }
                    }
                }
                t.type !== r.M.FANS_CARD || c
                    ? t.type === r.M.POSTER
                        ? ((t.typeIdx = l), l++)
                        : t.type === r.M.THUMBNAIL && ((t.typeIdx = u), u++)
                    : (Object.assign(t, {
                          isFirstFansCard: true
                      }),
                      (c = true));
                t.idx = e;
                return t;
            });
            delete t.imageTextVos;
            var g = h.length;
            var p = h.every((t) => t.type === r.M.LABEL);
            if (g > 0) {
                t['imageTextVoRenderList[0]'] = this.imageTextVos.slice(0, 3);
                t.imageTextOnlyHasLabel = p;
            }
            t.totalImageVosNum = g;
            t.latestThreeImageList = d;
            t.firstPageRenderFinish = true;
            this.j5();
            this.s(t, () => {
                this.adg();
                this.addPerfTimeLogger('setInitActivityLoadDuration', Date.now() - e);
                this.j1();
            });
        },
        adg() {
            var that = this;
            if (this.imageTextFolded) {
                this.pendingImageTextRecycle = true;
            } else {
                var o = Date.now();
                this.allImageTextRenderPromise = new Promise(
                    (0, s._)(function (a) {
                        var i = 3;
                        var r = that.imageTextVos.length;
                        var n = 1;
                        var d = r > i;
                        return (0, s.n)(
                            (0, s.eT)(
                                function () {
                                    return !!d;
                                },
                                void 0,
                                function () {
                                    var o = that.imageTextVos.slice(i, i + 30);
                                    return (0, s.f)(that.$setDataAsync(t({}, 'imageTextVoRenderList[' + n + ']', o)), function () {
                                        d = r > (i += 30);
                                        n += 1;
                                    });
                                }
                            ),
                            function () {
                                var { imageTextVoRenderList: t } = that;
                                return (0, s.d)(
                                    function () {
                                        if (t.length > n) {
                                            for (var o = {}, a = n; a < t.length; a++) {
                                                o['imageTextVoRenderList[' + a + ']'] = [];
                                            }
                                            return (0, s.a8)(that.$setDataAsync(o));
                                        }
                                    },
                                    function () {
                                        that.addPerfTimeLogger('recycleLoadImgTextLoadDuration', Date.now() - o);
                                        a();
                                    }
                                );
                            }
                        );
                    })
                );
            }
        },
        setInitGoodsInfo: (0, s._)(function (t, o) {
            var { soldOutGoodsMap: a, tabs: i, tabsMap: r, goodsMap: n, list: d, skuMap: c, soldOutGoodsList: l } = t;
            var {
                searchGoodsId: u,
                serverTime: h,
                orderGroupSn: p,
                query: v,
                collectionActivityNo: f,
                reqStartTs: m,
                renderImageTextEndTs: y,
                useRecycle: S,
                minRecycleCnt: b
            } = void 0 === o ? {} : o;
            var that = this;
            var k = Date.now();
            that.minRecycleCnt = b;
            var { captainData: { sideBarType: _ = 0 } = {} } = that;
            var I = d.concat(l);
            that.totalGoodsList = I;
            that.goodsMap = n;
            that.soldOutGoodsList = l;
            that.soldOutGoodsMap = a;
            that.skuMap = c;
            var L = that.scrollToGoodsAndRenderFirst;
            return (0, s.f)(
                that.$setDataAsync(
                    e(
                        {
                            useRecycle: S,
                            serverTime: h,
                            goodsMap: n,
                            goodsList: d,
                            skuMap: c
                        },
                        L
                            ? {
                                  showTopActivityNavBar: true,
                                  hasActivityTab: true,
                                  activeTab: g.J.GOODS
                              }
                            : {}
                    )
                ),
                function () {
                    if (L) {
                        that.initGoodsListArea();
                        that._permReqStartTs = m;
                        that._permRenderStartTs = k;
                    }
                    var t = e(
                        e(
                            {
                                goodsLoading: false,
                                tabs: i,
                                tabsMap: r,
                                goodsCnt: d.length,
                                showSoldOutTopLine: !!(l.length && d.length > 0),
                                soldOutGoodsCnt: l.length,
                                soldOutGoodsList: [],
                                showSearchBar: d.length >= 10,
                                searchInputText: '',
                                realSearchText: '',
                                showNoSearchResultBlock: false,
                                selectedSoldOutList: []
                            },
                            that.fn({
                                tabsIndexGoodsMap: that.tabsIndexGoodsMap,
                                skuMap: c
                            })
                        ),
                        {},
                        {
                            activityIsSoldOut: !(null == d ? void 0 : d.length)
                        }
                    );
                    var { status: o, isB: a, isHelpSellAct: h } = that;
                    if (!a && !h) {
                        var g = o === s.M.STOPPED;
                        var b = o === s.M.DOING && t.activityIsSoldOut;
                        t.showRecActivityPanel = g || b;
                    }
                    t.isColumnTabs = i && i.length >= 5 && 1 === _;
                    if (0 === d.length || that.isSoldOutBlockExpended) {
                        that.ady();
                        Object.assign(t, {
                            isSoldOutBlockExpended: true
                        });
                    }
                    return (0, s.d)(
                        function () {
                            if (u && u !== that.lastSearchGoodsId) {
                                var e = false;
                                return (0, s.n)(
                                    (0, s.o)(
                                        function () {
                                            return (0, s.D)(function () {
                                                if (v.order_group_sn && u) {
                                                    return (0, s.f)(
                                                        that.adf({
                                                            searchGoodsId: u,
                                                            orderGroupSn: v.order_group_sn
                                                        }),
                                                        function (t) {
                                                            var e = (0, s.k)(t || {}, 'result.orderGroupSn');
                                                            if ((p = e || p)) {
                                                                that.loadGroupBuyData({
                                                                    orderGroupSn: p
                                                                });
                                                            }
                                                        }
                                                    );
                                                }
                                            });
                                        },
                                        function () {
                                            e = true;
                                        }
                                    ),
                                    function () {
                                        if (!e && d.map((t) => '' + t).indexOf('' + u) > -1) {
                                            var o = n[u];
                                            Object.assign(
                                                t,
                                                that._sK({
                                                    goodsInfo: o,
                                                    orderGroupSn: p,
                                                    skuMap: c
                                                })
                                            );
                                        }
                                    }
                                );
                            }
                        },
                        function () {
                            var { selectTabKey: e } = that;
                            if (!e && Array.isArray(i)) {
                                t.selectTabKey = i[0];
                            }
                            that.s(t, () => {
                                that.addPerfTimeLogger('setInitGoodsLoadDuration', Date.now() - k);
                            });
                            return (0, s.d)(
                                function () {
                                    if (that.firstLoadFinished) {
                                        return (0, s.D)(function () {
                                            if (S) {
                                                return (0, s.a8)(that.j9());
                                            }
                                            var t = that.fx(that.tabsLoadIndex, 0);
                                            return (0, s.a8)(that.$setDataAsync(t));
                                        });
                                    }
                                    that.firstLoadFinished = true;
                                    var t = Date.now();
                                    return (0, s.d)(
                                        function () {
                                            return (0, s.a8)(S ? that.j7() : that.loadMoreCacheList());
                                        },
                                        function () {
                                            that.addPerfTimeLogger('firstPageGoodsLoadDuration', Date.now() - t);
                                            that.scrollToGoodsAndRenderFirst ||
                                                (that.handleGoodsRenderAction(v),
                                                that.adh({
                                                    reqStartTs: m,
                                                    renderImageTextEndTs: y,
                                                    renderStartTs: k
                                                }));
                                        }
                                    );
                                },
                                function () {
                                    that.getSelectSkuMap(f);
                                    that.ada(f);
                                    that.scrollToGoodsAndRenderFirst || that.initTabBlockObserver();
                                    that.initGoodsListArea();
                                    that.adQ();
                                    that.w1();
                                    that.refreshSecKillNum();
                                    that.adR();
                                    that.loadGroupBuyData();
                                    that.getActivityCountDownState();
                                    that.adL();
                                    that.cancelOnSocketPush = s.J.listen(13, that.onIncomingOrder.bind(that));
                                    that.calcVideoWindowInfo(n);
                                }
                            );
                        }
                    );
                }
            );
        }),
        calcVideoWindowInfo(t) {
            try {
                if (t) {
                    var e = Object.values(t);
                    var o = 1 / 0;
                    var a = -1 / 0;
                    var i = [];
                    var s = false;
                    for (var r of e) {
                        var { imgUrl: n, minOnSaleNormalPrice: d = 0, maxOnSaleNormalPrice: c = 0, minBuy: l } = r;
                        if (o > d) {
                            o = d;
                        }
                        if (a < c) {
                            a = c;
                        }
                        if (l) {
                            s = true;
                        }
                        i.push({
                            picUrl: n
                        });
                    }
                    this.s({
                        hasMinBuyGoods: s
                    });
                    this.setBottomWidgetState({
                        goodsMaxPrice: a,
                        goodsMinPrice: o,
                        goodsPicList: i
                    });
                }
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                this.$infoByBatch({
                    msg: 'calcVideoWindowInfo error',
                    data: t
                });
            }
        },
        adh(t) {
            var { reqStartTs: e, renderImageTextEndTs: o, renderStartTs: a } = t;
            var i = Date.now();
            var r = (0, s.k)(this.$currentPage, 'pageProperties.page_name') || 'ktt_activity';
            var n = 'useRecycle_' + this.useRecycle;
            var d = Math.abs(this.onAttachedTs - ((0, s.k)(this.$currentPage, '$performance.onLoadTime') || 0));
            var c = Math.abs(o - this.onAttachedTs) || 0;
            var l = Math.abs(i - this.onAttachedTs) || 0;
            var u = Math.abs(a - e) || 0;
            var h = Math.abs(i - a) || 0;
            (0, s.K)({
                type: 'activity_log_perm',
                tags: {
                    activityLoadPerm: r,
                    useRecycleTag: n,
                    validTime: l < 0 ? 'negative' : l > 20000 ? 'limit' : 'valid'
                },
                longFields: {
                    attachDuration: d,
                    whiteScreenDuration: c,
                    loadDuration: l,
                    reqDuration: u,
                    renderDuration: h
                }
            });
        },
        adi() {
            var { status: t, activityIsSoldOut: e, isHelpSellAct: o, isB: a } = this;
            a ||
                this.$impr({
                    page_el_sn: 8614698,
                    extParams: {
                        status: t,
                        is_sold_out: e,
                        is_help_sell: o
                    }
                });
        },
        addPerfTimeLogger(t, e) {
            if (this.$currentPage && 'perfLoggerFileds' in this.$currentPage && 'object' == typeof this.$currentPage.perfLoggerFileds) {
                this.$currentPage.perfLoggerFileds[t] = e;
            }
        },
        getActivityCountDownState() {
            var { serverTime: t, startTime: o, endTime: a } = this;
            var i = a - t;
            if (o > t) {
                var s = {
                    hasStart: false,
                    lessThan3Minutes: false
                };
                if (o - t <= 180000) {
                    s.lessThan3Minutes = true;
                }
                this.s(e({}, s));
            } else {
                if (a > t && i <= 86400000) {
                    this.s({
                        endLess24Hours: true
                    });
                }
            }
        },
        refreshSecKillNum() {
            var { collectionActivityNo: t, isB: e } = this;
            var o = e ? 0 : 1;
            if (t) {
                if (this.storeList.length) {
                    var a = this.zpSelectComponent('#food-principle-location');
                    if (a) {
                        a.tryGetLocation();
                    }
                }
                var { hasSpikeGoods: i } = (this.goodsList || []).concat(this.soldOutGoodsList || []).reduce(
                    (t, e) => {
                        if (!t.hasSpikeGoods) {
                            var { goodsActivityType: o } = this.goodsMap[e] || this.soldOutGoodsMap[e] || {};
                            if (1 === o) {
                                t.hasSpikeGoods = true;
                            }
                        }
                        return t;
                    },
                    {
                        hasSpikeGoods: false
                    }
                );
                if (i) {
                    (0, g.K)({
                        data: {
                            fromEnd: o,
                            activityNo: t
                        }
                    })
                        .then((t) => {
                            if (t && t.result) {
                                var e = (t.result && t.result.goodsSubscribeNumMap) || {};
                                this.s({
                                    goodsSubscribeNumMap: e
                                });
                            }
                        })
                        .catch(s.e);
                }
            }
        },
        _LS(t) {
            var { tabsMap: e, tabs: o } = this;
            var a = e[o[t]];
            if (a) {
                return this.handleTabSelect(
                    {
                        detail: {
                            value: a.tabKey,
                            index: t
                        }
                    },
                    {
                        duration: 0
                    }
                );
            }
        },
        adj(t) {
            var { value: e } = (0, s.g)(t);
            this.s({
                selectTabKey: e
            });
        },
        adk() {
            this.scrollToGoodsAction();
        },
        handleTabSelect: (0, s._)(function (t, o) {
            var { duration: a = 300 } = void 0 === o ? {} : o;
            var that = this;
            if (!that.goingToTab) {
                that.goingToTab = true;
                that.$showLoading({
                    mask: true,
                    delay: 500
                });
                var r = Date.now();
                var { value: n, index: d, selectGoodsId: c } = (0, s.g)(t);
                return (0, s.d)(
                    function () {
                        if (that.useRecycle) {
                            return (0, s.a8)(
                                that.kf(d, {
                                    selectGoodsId: c,
                                    duration: a
                                })
                            );
                        }
                        var { tabsMap: t, tabsLoadIndex: o, goodsList: r } = that;
                        var { goodsMap: l } = that;
                        var u = c ? l[c].index : l[t[n].list[0][0]].index;
                        return (0, s.D)(function () {
                            if (o > u) {
                                that.s({
                                    selectTabKey: n
                                });
                                return (0, s.a8)(
                                    that.scrollToTabByDex(d, {
                                        selectGoodsId: c,
                                        duration: a
                                    })
                                );
                            }
                            var t = u + S.L;
                            return (0, s.f)(
                                that.$setDataAsync(
                                    e(
                                        e(
                                            {
                                                hasMore: t < r.length,
                                                tabsLoadIndex: t
                                            },
                                            that.fx(t - o)
                                        ),
                                        {},
                                        {
                                            selectTabKey: n
                                        }
                                    )
                                ),
                                function () {
                                    return (0, s.a8)(
                                        that.scrollToTabByDex(d, {
                                            selectGoodsId: c,
                                            duration: a
                                        })
                                    );
                                }
                            );
                        });
                    },
                    function () {
                        (0, s.j)();
                        that.goingToTab = false;
                        if (that.goodsCnt >= that.minRecycleCnt) {
                            var t = 'useRecycle_' + that.useRecycle;
                            var e = Math.ceil(that.goodsCnt / 10);
                            var o = Math.ceil(that.goodsCnt / 50);
                            (0, s.K)({
                                type: 'activity_tab_select_perm',
                                tags: {
                                    tabSelectPerm: t,
                                    goodsCnt10Tag: e,
                                    goodsCnt50Tag: o
                                },
                                fields: {
                                    tabSelectPerm: t,
                                    goodsCnt10Tag: e,
                                    goodsCnt50Tag: o
                                },
                                longFields: {
                                    tabSelectDuration: Date.now() - r
                                }
                            });
                        }
                    }
                );
            }
        }),
        backHandle() {
            (0, s.dy)();
        },
        changeSubscribeStatus(t) {
            var { isSubscribed: e } = (0, s.g)(t);
            this.t('changeSubscribeStatus', {
                isSubscribed: e
            });
        },
        calcGiveawayGoods: (0, s._)(function () {
            var that = this;
            var { collectionActivityNo: o } = that;
            if ((that.querySkus() || []).length) {
                return (0, s.G)(
                    (0, s.o)(
                        function () {
                            return (0, s.f)(
                                (0, s.b)(
                                    e(
                                        e({}, g.N),
                                        {},
                                        {
                                            data: {
                                                ordering_goods_list: that.querySkus(),
                                                activity_no: o
                                            }
                                        }
                                    )
                                ),
                                function (e) {
                                    var {
                                        result: { orderingSkuGivingGoodsMap: o = {} }
                                    } = e;
                                    that.s({
                                        orderingSkuGivingGoodsMap: o
                                    });
                                }
                            );
                        },
                        function (e) {
                            that.$error({
                                e: e,
                                msg: 'get calc giveaway goods fail'
                            });
                        }
                    )
                );
            }
        }),
        toggleShoppingCart(t) {
            var { shoppingCartVisible: e, totalCount: o, goodsList: a } = this;
            var { fromSkuSelector: i, isFromBar: r } = (0, s.g)(t);
            if (e) {
                this.Hx();
            } else {
                r && !o
                    ? (this.scrollToGoodsArea(),
                      a.length &&
                          this.$showToast({
                              title: '请选择商品'
                          }))
                    : this.adl();
                this.calcGiveawayGoods();
                var n = (this.querySkus() || []).map((t) => t.goodsId);
                this.$click({
                    page_el_sn: 2544663,
                    extParams: {
                        kttfrom: i ? T.O.SKU_SELECTOR : T.O.ACTIVITY_DETAIL,
                        goods_id_list: n
                    }
                });
            }
            if (this.af) {
                this.af();
            }
        },
        adl() {
            this.s({
                shoppingCartVisible: true
            });
        },
        Hx() {
            this.s({
                shoppingCartVisible: false
            });
        },
        adm() {
            var { goodsList: t } = this;
            var { goodsMap: e } = this;
            var o = this.collectionActivityNo + '\n';
            this.debugCount++;
            t.forEach((t) => {
                o += e[t].goodsName + '  ' + e[t].goodsId + '\n';
            });
            if (this.debugCount >= 15 || 'test' === s.aC.env) {
                uni.showModal({
                    content: o,
                    confirmText: '复制',
                    success(t) {
                        if (t.confirm) {
                            (0, s.P)({
                                data: o
                            });
                        }
                    }
                });
                this.s({
                    isDebug: true
                });
            }
            setTimeout(() => {
                this.debugCount = 0;
            }, 3000);
        },
        previewImage(t) {
            var { current: e, urls: o } = t;
            var { watermark: a } = this;
            var { currentUrl: i, urlList: s } = (0, c.g)({
                current: e,
                urls: o,
                watermark: a
            });
            uni.previewImage({
                current: i,
                urls: s
            });
        },
        getAllImages() {
            if (this.allActivityImages && this.allActivityImages.length > 0) {
                return this.allActivityImages;
            }
            var t = this.imageTextVos
                .filter((t) => t.type === r.M.POSTER || t.type === r.M.THUMBNAIL)
                .reduce((t, e) => (e.type === r.M.POSTER ? [...t, e.content] : [...t, ...(e.content || [])]), []);
            this.allActivityImages = t;
            return this.allActivityImages;
        },
        handlePreviewImage(t) {
            var { item: e } = (0, s.g)(t);
            if (!this.isB && e) {
                this.$click({
                    page_el_sn: 9317803,
                    extParams: {
                        picture_idx: e.typeIdx,
                        picture_type: e.type
                    }
                });
            }
            var o = t.target.dataset.src;
            this.previewImage({
                current: o,
                urls: this.getAllImages() || []
            });
        },
        adn(t) {
            var { src: e } = (0, s.g)(t);
            this.previewImage({
                current: e,
                urls: this.captainQrcodeList.map((t) => t.fansCard.cardUrl)
            });
        },
        handleSelectSku(t) {
            var { selectedSkuId: e, count: o, goodsId: a, cachePointData: i, clearBallAnimation: r } = (0, s.g)(t);
            var n = {
                clearCachePoint: false
            };
            i ? ((n.waitFlyToCart = true), (n.cachePointData = i)) : r && (n.waitFlyToCart = false);
            this.s(n);
            this.handleCountChange(o, a, e);
        },
        ado() {
            this.s({
                selectedList: []
            });
        },
        handleAssistAdd: (0, s._)(function (t) {
            var that = this;
            var { goodsId: o, point: a } = (0, s.g)(t);
            var { goodsMap: i } = that;
            var { skuNum: r, selectedSkuId: n } = i[o];
            return (0, s.D)(function () {
                if (!(r > 1)) {
                    var t = that.handleCountChange;
                    return (0, s.f)(that._queryShoppingPoint(), function (i) {
                        t.call(that, 1, o, n, 0, a, i);
                    });
                }
                that.handleShowDetailById({
                    detail: {
                        id: o
                    }
                });
            });
        }),
        handleCountChange: (0, s.bM)(
            (0, s._)(function (t, o, a, i, r, n) {
                if (void 0 === i) {
                    i = 0;
                }
                var that = this;
                var {
                    selectedList: c,
                    selectSkuMap: l,
                    selectedSoldOutList: u = [],
                    showDetail: h,
                    collectionActivityNo: g,
                    selectedGoodInfoMap: f,
                    tabsIndexGoodsMap: m,
                    waitFlyToCart: y,
                    cachePointData: S,
                    totalCount: b,
                    goodsLimitBuyNum: T,
                    $gray: k,
                    isB: _
                } = that;
                var { skuMap: I, goodsMap: L } = that;
                var M = e({}, l);
                var x = e({}, I[a]);
                var O = L[o] || {};
                var { count: C = 0 } = M[a] || {};
                var G = {};
                var { tabKey: w, tabsIndex: A, giveawayEditable: D } = O;
                if (w && !u.includes(a)) {
                    var P = t ? C + t : i;
                    return (0, s.d)(
                        function () {
                            if (!_) {
                                var { desensitizedQuantity: t } = x;
                                return (0, s.f)(
                                    that.getAvaliableQuantity({
                                        desensitizedQuantity: t,
                                        quantityThreshold: k.quantityThreshold,
                                        currentCount: P,
                                        collectionActivityNo: g,
                                        goodsId: o,
                                        selectedSkuId: a
                                    }),
                                    function (t) {
                                        x.quantity = t;
                                    }
                                );
                            }
                        },
                        function () {
                            var l = false;
                            var u = (0, v.c)({
                                deltaCount: t,
                                selectedSkuId: a,
                                curCount: i,
                                selectedList: c,
                                selectSkuMap: M,
                                skuInfo: x,
                                goodsInfo: O,
                                customLimitBuyNum: T,
                                success: () => {
                                    var e = {};
                                    if (1 === t) {
                                        e = {
                                            pointA: r,
                                            pointC: n
                                        };
                                    }
                                    if (y) {
                                        e = S;
                                    }
                                    _ && !b
                                        ? setTimeout(() => {
                                              that._queryShoppingPoint().then((t) => {
                                                  if (t) {
                                                      e.pointC = t;
                                                      that.showFlyBallAnimation(e);
                                                  }
                                              });
                                          }, 200)
                                        : h
                                        ? setTimeout(() => {
                                              that.showFlyBallAnimation(e);
                                          }, 200)
                                        : that.showFlyBallAnimation(e);
                                },
                                originDeltaCount: t
                            });
                            var k = [...c];
                            c.includes(a) ||
                                ((M[a] = {
                                    count: 0
                                }),
                                k.push(a));
                            b || (G.couponTextTips = '');
                            return (0, s.d)(
                                function () {
                                    if (!u) {
                                        return (0, s.d)(
                                            function () {
                                                if (that.decreaseFromShoppingCart) {
                                                    return (0, s.f)(
                                                        that.$showModal({
                                                            content: '确认删除该商品吗？',
                                                            cancelText: '我再想想',
                                                            confirmText: '确认删除'
                                                        }),
                                                        function (t) {
                                                            that.handleTrackingOfStayDialog(t);
                                                            that.decreaseFromShoppingCart = false;
                                                            if (t.cancel) {
                                                                l = true;
                                                            }
                                                        }
                                                    );
                                                }
                                            },
                                            function (t) {
                                                if (l) {
                                                    return t;
                                                }
                                                k = k.filter((t) => t !== a);
                                                G['selectSkuMap.' + a + '.count'] = 0;
                                            }
                                        );
                                    }
                                    var t = u > 0 ? u : 0;
                                    M[a].count = t;
                                    G['selectSkuMap.' + a + '.count'] = t;
                                },
                                function (t) {
                                    if (l) {
                                        return t;
                                    }
                                    var { totalCount: i, currentPrice: r } = k.reduce(
                                        (t, e) => {
                                            var { count: o } = M[e];
                                            var { price: a } = I[e];
                                            t.totalCount += o;
                                            t.currentPrice += a * o;
                                            return t;
                                        },
                                        {
                                            totalCount: 0,
                                            currentPrice: 0
                                        }
                                    );
                                    var n = O.count + u - C;
                                    that.goodsMap[o].count = n;
                                    that.goodsMap[o].selectedSkuId = a;
                                    if (h) {
                                        G.selectGoodsInfo = that.goodsMap[o];
                                    }
                                    if (!that.addToCartReported && i > that.totalCount) {
                                        that.addToCartReported = true;
                                        (0, p.r)(g);
                                    }
                                    var c = {};
                                    k.forEach((t) => {
                                        c[t] = I[t];
                                    });
                                    f[a] = O;
                                    if (w in m && A in m[w] && o in m[w][A]) {
                                        G['tabsIndexGoodsMap.' + w + '[' + A + '].' + o + '.count'] = n;
                                        G['tabsIndexGoodsMap.' + w + '[' + A + '].' + o + '.selectSkuName'] = I[a].selectSkuName;
                                    }
                                    that.s(
                                        e(
                                            e({}, G),
                                            {},
                                            {
                                                currentPrice: s.N.price(r, 100),
                                                totalCount: i,
                                                selectedList: k,
                                                selectedListSkuMap: c,
                                                selectedGoodInfoMap: f
                                            }
                                        ),
                                        () => {
                                            that.getActivityOrderDicount();
                                        }
                                    );
                                    if (D) {
                                        that.calcGiveawayGoods();
                                    }
                                    if (that.groupBuyParams && that.groupBuyParams.finishSkuSelect) {
                                        that.handleSubmit();
                                    }
                                    that.updateSkuAmount(g, o, a, that.selectSkuMap[a].count).catch(s.e);
                                }
                            );
                        }
                    );
                }
            })
        ),
        showFlyBallAnimation(t) {
            if (void 0 === t) {
                t = {};
            }
            this.s(
                e(
                    e({}, t),
                    {},
                    {
                        waitFlyToCart: false,
                        cachePointData: {},
                        clearCachePoint: true
                    }
                )
            );
        },
        handleCountInput(t) {
            var { value: e, skuId: o, goodsId: a } = t.detail;
            var i = 0;
            if (et.test(e)) {
                i = +e;
            }
            this.handleCountChange(0, a, o, i);
        },
        handleCountBlur(t) {
            var { value: e, skuId: o, goodsId: a } = t.detail;
            var i = 0;
            if (et.test(e)) {
                i = +e;
            }
            this.handleCountChange(0, a, o, i);
        },
        _queryShoppingPoint() {
            return new Promise((t) => {
                var e = uni.createSelectorQuery().in(this);
                e.select('.__footer-bar >>> .__count-tag').boundingClientRect();
                e.exec((e) => {
                    var o = null;
                    if (e && e[0]) {
                        o = {
                            x: e[0].left,
                            y: e[0].top
                        };
                    }
                    t(o);
                });
            });
        },
        handleCountIncrease: (0, s._)(function (t) {
            var that = this;
            var { skuId: o, goodsId: a, point: i } = t.detail;
            var r = that.handleCountChange;
            return (0, s.f)(that._queryShoppingPoint(), function (t) {
                r.call(that, 1, a, o, 0, i, t);
            });
        }),
        handleCountDecrease(t) {
            var { skuId: e, goodsId: o, origin: a } = t.detail;
            this.decreaseFromShoppingCart = a === T.O.SHOP_CART;
            this.handleCountChange(-1, o, e);
        },
        handleGoodsRenderAction(t) {
            if (this.scrollToGoodsAndRenderFirst || t.scroll_to_goods) {
                this.scrollToGoodsArea().catch(() => {
                    if (this.scrollToGoodsAndRenderFirst) {
                        this.t('goodsListUnfixed');
                    }
                });
            }
            var e = Number(t.try_open_sku_goods_id);
            t.scroll_to_goods_or_open_sku && !this.headerShown
                ? this.canLeapToBuy
                    ? this.handleSubmit()
                    : this.scrollToGoodsAndRenderFirst || this.scrollToGoodsArea()
                : e &&
                  e &&
                  this.goodsMap[e] &&
                  this.handleShowDetailById({
                      detail: {
                          id: e
                      }
                  });
            if (this.scrollToGoodsAndRenderFirst && this._permReqStartTs) {
                this.adh({
                    reqStartTs: this._permReqStartTs,
                    renderStartTs: this._permRenderStartTs,
                    renderImageTextEndTs: Date.now()
                });
            }
            this.adi();
        },
        adp() {
            this.scrollToGoodsArea();
            (0, s.h)({
                title: '请选择商品'
            });
        },
        immeditateBuy(t) {
            var { orderGroupSn: e, id: o, goodsinfo: a = {} } = t.detail || {};
            var i = a.skuIdList;
            if (!(i && i.length < 1)) {
                var s = {
                    goodsInfo: this.goodsMap[o],
                    gamePlaySn: e,
                    goodsCount: 1,
                    targetSelectedSkuId: i[0]
                };
                this.handleCheckBuyGroup({}, s);
            }
        },
        handleCheckBuyGroup(t, e) {
            var { gamePlaySn: o, goodsCount: a, goodsInfo: i, targetSelectedSkuId: r } = e || (0, s.g)(t);
            var n = this.formatSubmitSku(r, a || 1);
            n.groupBuyParams = {
                gamePlaySn: o,
                goodsId: i.goodsId
            };
            n = [n];
            this.s({
                showDetail: false
            });
            this.t('submit', {
                selectGoods: n
            });
        },
        _adq(t, e, o) {
            if (void 0 === e) {
                e = {};
            }
            if (void 0 === o) {
                o = true;
            }
            if (t && o) {
                (0, s.h)({
                    title: t
                });
            }
        },
        directBuy(t) {
            this.handleSubmit(t);
        },
        handleSubmit: (0, s._)(function (t) {
            var o = false;
            var that = this;
            var {
                collectionActivityNo: n,
                showDetail: d,
                isB: c,
                isLocalLivingActivity: l,
                shoppingCartVisible: u,
                canMultiSkuLeapToOrder: h,
                canLeapToBuy: g,
                totalGoodsCnt: p,
                goodsList: f,
                canFastOrder: m
            } = that;
            var { fromSkuSelector: y, handBuySkuInfo: S, directBuySkuId: b, directBuyGoodsId: k, log: _ } = (0, s.g)(t);
            var { skuMap: I, goodsMap: L } = that;
            var M = [];
            that.payFromSkuSelector = !!y;
            if (y) {
                var { skuId: x, count: O } = S || {};
                M = [e({}, that.formatSubmitSku(x, O))];
            } else if (l && b) {
                var C = I[b];
                var { skuId: G, quantity: w, desensitizedQuantity: A } = C;
                var D = (0, v.c)({
                    deltaCount: 1,
                    selectedSkuId: G,
                    selectedList: [],
                    selectSkuMap: {},
                    skuInfo: e(
                        e({}, C),
                        {},
                        {
                            quantity: c ? w : A
                        }
                    ),
                    goodsInfo: L[k]
                });
                M = [e({}, that.formatSubmitSku(b, D || 1))];
            } else {
                M = that.querySkus();
            }
            if (_) {
                that.$click({
                    page_el_sn: _
                });
            } else {
                var P = (M || []).map((t) => t.goodsId);
                if (!P.length && g && 1 === p) {
                    P = f;
                }
                that.$click({
                    page_el_sn: 2544664,
                    extParams: {
                        kttfrom: y ? T.O.SKU_SELECTOR : T.O.ACTIVITY_DETAIL,
                        activity_no: n,
                        goods_id_list: P
                    }
                });
            }
            c || that.adr();
            var R = (0, s.bO)();
            var B = false;
            return (0, a._)(
                function () {
                    return (0, s.o)(
                        function () {
                            var { minPrice: t, goodsLoadError: a, goodsLoading: i, selectedGoodInfoMap: l = {}, selectedListSkuMap: g = {} } = that;
                            if (a) {
                                that._adq('商品列表加载失败，请重试');
                            } else {
                                if (!i) {
                                    return (0, s.d)(
                                        function () {
                                            if (!f || !L || 0 === f.length || 0 === Object.keys(L).length) {
                                                return (0, s.f)(
                                                    (0, s.aj)({
                                                        title: '无可售商品'
                                                    }),
                                                    function () {
                                                        that.scrollToGoodsArea(true);
                                                        o = true;
                                                    }
                                                );
                                            }
                                        },
                                        function (a) {
                                            var i = false;
                                            if (o) {
                                                return a;
                                            }
                                            var p = Math.round(100 * parseFloat(t));
                                            var S = f.filter((t) => (c ? L[t].quantity : L[t].desensitizedQuantity) > 0);
                                            if (0 !== S.length) {
                                                var b = S.filter((t) => !!L[t].noStartGoodsSpike);
                                                var T = S.filter((t) => !!L[t].hadEndGoodsSpike);
                                                if (b.length + T.length !== S.length) {
                                                    for (var k = {}, _ = 0; _ < M.length; _++) {
                                                        var { goodsNum: x, goodsName: O, goodsId: C } = M[_];
                                                        var { startBuy: G = 0 } = L[C] || {};
                                                        k[C] = M[_];
                                                        if (G && x < G) {
                                                            if (u) {
                                                                that.Hx();
                                                            }
                                                            return void that.handleQuickSelectGoods({
                                                                detail: {
                                                                    goodsId: C,
                                                                    toastMsg: O.slice(0, 30) + '，未达到商品起购件数'
                                                                }
                                                            });
                                                        }
                                                    }
                                                    if (f.length >= 1) {
                                                        for (var w = 0; w < f.length; w++) {
                                                            var A = L[f[w]] || {};
                                                            var { goodsNum: D } = k[f[w]] || {};
                                                            var P = y ? D : A.count;
                                                            if (A.minBuy && P < A.minBuy) {
                                                                if (u) {
                                                                    that.Hx();
                                                                }
                                                                return void that.handleQuickSelectGoods({
                                                                    detail: {
                                                                        goodsId: A.goodsId,
                                                                        toastMsg: '【' + (0, s.eR)(A.goodsName, 15) + '】必须购买'
                                                                    }
                                                                });
                                                            }
                                                        }
                                                    }
                                                    if (!(0 === M.length && S.length > 1)) {
                                                        return (0, s.d)(
                                                            function () {
                                                                if (!M.length && 1 === S.length && !L[S[0]].goodsGroupPurchase) {
                                                                    var o = L[S[0]];
                                                                    var a = o.skuIdList.length > 1;
                                                                    return (function () {
                                                                        if (a) {
                                                                            var n = o.goodsId;
                                                                            var d = that._sK({
                                                                                goodsInfo: L[n],
                                                                                skuMap: I
                                                                            });
                                                                            if (!h && !m) {
                                                                                var l = that.zpSelectComponent('#goods-item-component-' + n);
                                                                                return (0, s.d)(
                                                                                    function () {
                                                                                        if (l) {
                                                                                            return (0, s.f)(
                                                                                                l &&
                                                                                                    l.getFlyBallStartPoint({
                                                                                                        isMultiSku: true,
                                                                                                        goodsId: n
                                                                                                    }),
                                                                                                function (t) {
                                                                                                    var { x: e, y: o } = t;
                                                                                                    return (0, s.D)(function () {
                                                                                                        if (e && o) {
                                                                                                            return (0, s.f)(that._queryShoppingPoint(), function (e) {
                                                                                                                d.waitFlyToCart = true;
                                                                                                                d.cachePointData = {
                                                                                                                    pointA: t,
                                                                                                                    pointC: e
                                                                                                                };
                                                                                                            });
                                                                                                        }
                                                                                                    });
                                                                                                },
                                                                                                !l
                                                                                            );
                                                                                        }
                                                                                    },
                                                                                    function () {
                                                                                        if (that.shoppingCartVisible) {
                                                                                            d.shoppingCartVisible = false;
                                                                                        }
                                                                                        if (y) {
                                                                                            (0, s.h)({
                                                                                                title: '请选择商品'
                                                                                            });
                                                                                        }
                                                                                        that.s(d);
                                                                                        that._adq(
                                                                                            '单商品多sku打开商详',
                                                                                            {
                                                                                                nextData: d
                                                                                            },
                                                                                            false
                                                                                        );
                                                                                        i = true;
                                                                                    }
                                                                                );
                                                                            }
                                                                            that.t('onMultiSkuOrder', {
                                                                                goodsInfo: L[n],
                                                                                skuMap: d.skuSelectMap
                                                                            });
                                                                            i = true;
                                                                        } else {
                                                                            var u = I[o.skuIdList[0]];
                                                                            var { skuId: g, price: f, quantity: S, desensitizedQuantity: b } = u;
                                                                            if (t && f < p) {
                                                                                var T = s.N.price(p, 100);
                                                                                that._adq('距离起购价还差' + T + '元', {
                                                                                    selectGoods: M,
                                                                                    price: f,
                                                                                    limitPrice: p
                                                                                });
                                                                                return void (i = true);
                                                                            }
                                                                            var k = (0, v.g)({
                                                                                count: 1,
                                                                                goodsInfo: o,
                                                                                selectedList: [],
                                                                                skuInfo: e(
                                                                                    e({}, u),
                                                                                    {},
                                                                                    {
                                                                                        quantity: c ? S : b
                                                                                    }
                                                                                ),
                                                                                selectSkuMap: {},
                                                                                deltaCount: 0
                                                                            });
                                                                            M = [that.formatSubmitSku(g, k || 1)];
                                                                        }
                                                                    })();
                                                                }
                                                            },
                                                            function (t) {
                                                                if (i) {
                                                                    return t;
                                                                }
                                                                var o = M.map((t) => t.goodsId);
                                                                that.querySoldOutGoodsInfo(n, o);
                                                                that.t('submit', {
                                                                    selectGoods: M.map((t) => e(e(e({}, l[t.skuId]), g[t.skuId]), t)),
                                                                    eventId: R
                                                                });
                                                                if (d && y) {
                                                                    that.adJ();
                                                                }
                                                                B = true;
                                                            }
                                                        );
                                                    }
                                                    that.adp();
                                                } else {
                                                    that._adq('商品秒杀未开始或已结束', {
                                                        spikeNotStart: b,
                                                        spikeHadEnd: T,
                                                        canBuyGoodsList: S
                                                    });
                                                }
                                            } else {
                                                that._adq('商品已售罄，不能购买', {
                                                    goodsMap: L
                                                });
                                            }
                                        }
                                    );
                                }
                                that._adq('商品加载中，请稍后');
                            }
                        },
                        function (t) {
                            that._adq('系统异常', {
                                err: t,
                                errString: t && t.toString ? t.toString() : '',
                                stack: t && t.stack && t.stack.toString ? t.stack.toString() : ''
                            });
                        }
                    );
                },
                function (t, e) {
                    B || s.J.triggerOnce(R);
                    return (0, i._)(t, e);
                }
            );
        }),
        pH(t) {
            var { goodsId: o } = (0, s.g)(t);
            var { skuMap: a, goodsMap: i } = this;
            var { isB: r } = this;
            var n = i[o] || {};
            var { skuNum: d, selectedSkuId: c, quantity: l, desensitizedQuantity: u, skuIdList: h } = n;
            var g = r ? l : u;
            var p = new s.bN();
            p.add('minValue', g, 1, '商品已售罄');
            var f = p.validate();
            if (f)
                this.$showToast({
                    title: f
                });
            else if (1 === d) {
                var m = c || h[0];
                var y = a[m];
                var S = (0, v.g)({
                    count: 1,
                    goodsInfo: n,
                    selectedList: [],
                    skuInfo: e(
                        e({}, y),
                        {},
                        {
                            quantity: r ? l : u
                        }
                    ),
                    selectSkuMap: {},
                    deltaCount: 0
                });
                this.t('directBuyOneGoods', {
                    selectGoods: e(e(e({}, n), y), this.formatSubmitSku(m, S || 1)),
                    showGoodsInfoDetail: true,
                    goodsInfo: n
                });
            } else {
                var { skuSelectMap: b } = this._sK({
                    goodsInfo: i[o],
                    skuMap: a
                });
                this.t('onMultiSkuOrder', {
                    goodsInfo: n,
                    skuMap: b,
                    showGoodsInfoDetail: true
                });
            }
        },
        adr: (0, s._)(function () {
            var that = this;
            return (0, s.G)(
                (0, s.o)(function () {
                    return (0, s.f)(s.cA.getInstance(), function (e) {
                        var o = (0, s.k)((e = e || {}), 'templateVoMap.feedsMinaSub') || [];
                        return (0, s.f)((0, s.F)(o), function (e) {
                            var { allAuth: a } = e;
                            var { INDEX_FEEDS_ITEM: i } = s.bJ;
                            if (a) {
                                (0, s.cz)({
                                    templateList: o,
                                    scene: '' + i.pageName,
                                    groupUserNo: (that.captainData || {}).userNo || ''
                                });
                            }
                        });
                    });
                }, s.q)
            );
        }),
        querySoldOutGoodsInfo: (0, s._)(function (t, o) {
            var that = this;
            return (0, s.G)(
                (0, s.o)(
                    function () {
                        var { selectedList: i, selectedSoldOutList: r, selectSkuMap: n } = that;
                        var { skuMap: d } = that;
                        var c = i.concat(r).map((t) => {
                            var { goodsId: e } = d[t] || {};
                            return e;
                        });
                        var l = [...new Set(c.concat(o))];
                        return (0, s.f)(
                            that.$baseRequest(
                                e(
                                    e({}, h.q),
                                    {},
                                    {
                                        data: {
                                            collection_activity_no: t,
                                            target_goods_ids: l
                                        }
                                    }
                                )
                            ),
                            function (t) {
                                var {
                                    result: { goodsInfoWithSkuVoList: e = [] }
                                } = t;
                                var o = [];
                                var d = [];
                                e.flatMap((t) => t.skuList).forEach((t) => {
                                    if (i.concat(r).includes(t.skuId)) {
                                        t.desensitizedQuantity > 0 ? o.push(t.skuId) : d.push(t.skuId);
                                    }
                                });
                                var { totalCount: c, currentPrice: l } = o.reduce(
                                    (t, e) => {
                                        var { count: o } = n[e];
                                        var { price: i } = that.skuMap[e];
                                        t.totalCount += o;
                                        t.currentPrice += i * o;
                                        return t;
                                    },
                                    {
                                        totalCount: 0,
                                        currentPrice: 0
                                    }
                                );
                                that.s({
                                    selectedSoldOutList: d,
                                    selectedList: o,
                                    totalCount: c,
                                    currentPrice: s.N.price(l, 100)
                                });
                            }
                        );
                    },
                    function (t) {
                        that.$infoByBatch({
                            data: t,
                            msg: 'querySoldOutGoodsInfo error'
                        });
                    }
                )
            );
        }),
        ads() {
            this.s({
                selectedSoldOutList: []
            });
        },
        querySkus() {
            var { selectedList: t, selectedSoldOutList: e } = this;
            return t
                .concat(e)
                .map((t) => this.formatSubmitSku(t))
                .filter((t) => t.goodsNum);
        },
        formatSubmitSku(t, e) {
            var { selectSkuMap: o } = this;
            var { skuMap: a, goodsMap: i } = this;
            var { goodsId: s, priceYuan: r, selectSkuName: n, price: d } = a[t] || {};
            i[s] ||
                this.$error({
                    e: 'formatSubmitSku未读取到goodsName',
                    data: {
                        selectSkuMap: o,
                        skuMap: a,
                        targetCount: e,
                        skuId: t,
                        goodsMap: i
                    },
                    msg: 'undefined is not an object'
                });
            var { goodsName: c, giveawayEditable: l } = i[s] || {};
            var { count: u = 0 } = o[t] || {};
            return {
                skuId: t,
                goodsId: s,
                goodsNum: e || u || 0,
                goodsName: c,
                fmtPrice: r,
                goodsSpecification: n,
                price: d,
                hasGift: !!l
            };
        },
        copyText(t) {
            var e = (0, s.g)(t, 'idx') || 0;
            var { selectTextIndex: o, isCustomeCopyText: a } = this;
            if (o !== e && a) {
                this.initCopyText();
            }
            var i = this.imageTextVos[e].content;
            var r = i.match(/(https?:\/\/|www\.)[^\s]+/g);
            var n = false;
            var d = '';
            if (r) {
                d = r.join('；');
                n = true;
            }
            this.s({
                copyTextContent: i,
                copyUrlsContent: d,
                isContainUrl: n,
                isCustomeCopyText: true,
                selectTextIndex: e
            });
        },
        handleCopyText() {
            var { copyTextContent: t } = this;
            this.copyToClipboard(t);
            this.initCopyText();
        },
        initCopyText() {
            var { isCustomeCopyText: t } = this;
            if (t) {
                this.s({
                    isCustomeCopyText: false,
                    selectTextIndex: null
                });
            }
        },
        handleCopy() {
            var { copyUrlsContent: t } = this;
            this.copyToClipboard(t);
            this.initCopyText();
        },
        copyToClipboard(t) {
            (0, s.P)({
                data: t
            });
        },
        playVideo(t) {
            var e;
            var o = (0, s.g)(t, 'idx') || 0;
            this.ta(this.$click, o);
            this.s({
                currentPlayingIdx: o
            });
            var a = (0, s.k)(this, 'data.captainData.userNo');
            if (a && !(null === (e = this) || void 0 === e ? void 0 : e.isB)) {
                (0, s.cr)(a);
            }
        },
        playEnded(t) {
            var { idx: e } = (0, s.g)(t);
            this.s({
                currentPlayingIdx: -1
            });
            this.adN(e);
        },
        copyActivity: (0, s._)(function () {
            var { collectionActivityNo: t } = this;
            var { store: e = {} } = getApp();
            var {
                main: { bUserInfo: o, userInfo: a }
            } = e.getState && e.getState();
            return (0, s.d)(
                function () {
                    if (!o.mallId) {
                        return (0, s.a8)(
                            (0, d.c)({
                                access_token: a.access_token
                            })
                        );
                    }
                },
                function () {
                    (0, s.O)({
                        url: s.L.createChain,
                        params: {
                            collection_activity_no: t,
                            is_only_copy: 1
                        }
                    });
                }
            );
        }),
        adt() {
            var { isSelf: t, collectionActivityNo: e } = this;
            t
                ? (0, s.O)({
                      url: s.L.createChain,
                      params: {
                          collection_activity_no: e,
                          copy_my_chain: 1,
                          is_create_new: 1,
                          is_only_copy_self: 1
                      }
                  })
                : this.s({
                      showSelectRoleDialog: true
                  });
        },
        adu() {
            this.s({
                showSelectRoleDialog: false
            });
        },
        adv(t) {
            var { self: e } = (0, s.g)(t);
            this.s({
                selectRoleSelf: !!e
            });
        },
        adw() {
            var { selectRoleSelf: t, collectionActivityNo: e } = this;
            (0, s.O)(
                t
                    ? {
                          url: s.L.createChain,
                          params: {
                              collection_activity_no: e,
                              is_only_copy: 1,
                              scene_user_no: (0, s.ae)()
                          },
                          complete: () => {
                              this.adu();
                          }
                      }
                    : {
                          url: s.L.createChain,
                          params: {
                              collection_activity_no: e,
                              copy_my_chain: 1,
                              is_create_new: 1,
                              is_only_copy_self: 1
                          },
                          complete: () => {
                              this.adu();
                          }
                      }
            );
        },
        loadMoreCacheList() {
            return new Promise((t) => {
                if (this.loading) {
                    t();
                } else {
                    this.loading = true;
                    var { tabsLoadIndex: o } = this;
                    var a = o + S.L;
                    var i = a < this.goodsList.length;
                    this.s(
                        e(
                            e(
                                {
                                    tabsLoadIndex: a
                                },
                                this.fx(S.L)
                            ),
                            {},
                            {
                                hasMore: i
                            }
                        ),
                        () => {
                            this.loading = false;
                            t();
                        }
                    );
                }
            });
        },
        _fw(t, e, o) {
            var a = this.goodsMap[t];
            var { tabKey: i, tabsIndex: s } = a;
            i in e || (e[i] = []);
            s in e[i] || (e[i][s] = {});
            e[i][s][t] = a;
            if (o) {
                o['tabsIndexGoodsMap.' + i + '[' + s + ']'] = e[i][s];
            }
        },
        fx(t, e) {
            for (var { tabsLoadIndex: o, goodsList: a, tabsIndexGoodsMap: i } = this, s = void 0 !== e ? e : o, r = {}, n = 0; n < t; n++) {
                var d = s + n;
                if (d >= a.length) {
                    break;
                }
                this._fw(a[d], i, r);
            }
            return r;
        },
        toggleSoldOutBlock: (0, s._)(function () {
            var that = this;
            var { isSoldOutBlockExpended: e, useRecycle: o } = that;
            var a = {
                isSoldOutBlockExpended: !e
            };
            return (0, s.d)(
                function () {
                    if (!a.isSoldOutBlockExpended) {
                        a.soldOutGoodsTabs = [];
                        a.soldOutGoodsTabsMap = {};
                        return (0, s.d)(
                            function () {
                                if (!that.soldOutListHeight) {
                                    return (0, s.f)((0, s.eP)(that, '.sold-out-goods-list'), function (e) {
                                        that.soldOutListHeight = e;
                                    });
                                }
                            },
                            function () {
                                return (0, s.D)(function () {
                                    if (that.soldOutListHeight > at) {
                                        return (0, s.d)(
                                            function () {
                                                if (tt) {
                                                    return (0, s.a8)(
                                                        that.scrollToSoldOutArea({
                                                            offsetTop: -300
                                                        })
                                                    );
                                                }
                                                that.scrollToSoldOutArea({
                                                    offsetTop: -300
                                                });
                                            },
                                            function () {
                                                if (o) {
                                                    that.preLoadAboverSoldOutGoods().catch((e) => {
                                                        that.$error({
                                                            msg: 'preLoadAboverSoldOutGoods error',
                                                            e: e
                                                        });
                                                    });
                                                }
                                            }
                                        );
                                    }
                                });
                            }
                        );
                    }
                    that.$showLoading();
                    that.ady();
                },
                function () {
                    that.s(a, () => {
                        that.$hideLoading();
                    });
                }
            );
        }),
        adx(t) {
            if (void 0 === t) {
                t = 0;
            }
            var e = t * S.L;
            var o = this.soldOutGoodsList.slice(e, e + S.L);
            var a = o.reduce((t, e) => ((t[e] = this.soldOutGoodsMap[e]), t), {});
            return {
                list: o,
                fragGoodsMap: a
            };
        },
        ady: (0, s._)(function () {
            var that = this;
            return (0, s.G)(
                (0, s.o)(
                    function () {
                        var o = 0;
                        var a = true;
                        return (0, s.G)(
                            (0, s.eT)(
                                function () {
                                    return !!a;
                                },
                                void 0,
                                function () {
                                    var { list: i, fragGoodsMap: r } = that.adx(o);
                                    a = (null == i ? void 0 : i.length) === S.L;
                                    return (0, s.f)(that.$setDataAsync(t(t({}, 'soldOutGoodsTabs[' + o + ']', i), 'soldOutGoodsTabsMap[' + o + ']', r)), function () {
                                        o += 1;
                                    });
                                }
                            )
                        );
                    },
                    function (t) {
                        that.$error({
                            e: t,
                            msg: 'load sold out goods fail'
                        });
                    }
                )
            );
        }),
        handleShare(t) {
            var { value: e } = (0, s.g)(t);
            e.orderGroupSn = (0, s.k)(this.groupBuyShareData || {}, '[' + e.goodsId + '].orderGroupSn');
            this.t('onShare', {
                value: e
            });
        },
        onSearchCarouselFocus(t) {
            var { curRecommendInfo: e = {}, curRecommendIndex: o } = (0, s.g)(t);
            this.s({
                curRecommendInfo: e,
                curRecommendIndex: o
            });
        },
        adz() {
            this.s({
                searchInputFocus: true
            });
        },
        adA() {
            this.s({
                searchInputFocus: false
            });
        },
        adB(t) {
            var e = t.detail.value;
            var { realSearchText: o } = this;
            this.s(
                {
                    searchInputText: e,
                    curRecommendInfo: {}
                },
                () => {
                    if (!e && o) {
                        this.trySearch();
                    }
                }
            );
        },
        adC() {
            this.s(
                {
                    searchInputText: '',
                    curRecommendInfo: {}
                },
                () => {
                    var { realSearchText: t } = this;
                    if (t) {
                        this.trySearch();
                    }
                }
            );
        },
        _adD(t) {
            var e = this.goodsMap[t] || {};
            var { goodsName: o, specNameStr: a, specParentNameStr: i } = e;
            return this.adK({
                keyword: (0, _.t)(this.searchInputText),
                strList: [(0, _.t)(o), (0, _.t)(a), (0, _.t)(i)]
            });
        },
        _adE(t) {
            var { tabsIndexGoodsMap: e, nextData: o } = void 0 === t ? {} : t;
            var { tabs: a } = this;
            var i = -1;
            a.forEach((t, a) => {
                var s = 0;
                (this.tabsMap[t].list || []).forEach((t) =>
                    (t || []).forEach((t) => {
                        if (this._adD(t)) {
                            s++;
                            if (i < 0) {
                                i = a;
                            }
                            if (e) {
                                this._fw(t, e);
                            }
                        }
                    })
                );
                o['tabsMap.' + t + '.visibleCount'] = s;
                o['tabsMap.' + t + '.showTopLine'] = s && a > i;
            });
            return i;
        },
        trySearch: (0, s._)(function () {
            var that = this;
            (0, s.i)();
            var { curRecommendInfo: e } = that;
            var o = that.searchInputText || e.goodsName || '';
            that.s({
                searchInputText: o,
                realSearchText: o,
                curRecommendInfo: {}
            });
            return (0, s.d)(
                function () {
                    return (0, s.a8)(o ? that.adF() : that.clearSearch());
                },
                function () {
                    (0, s.j)();
                }
            );
        }),
        clearSearch: (0, s._)(function () {
            var that = this;
            var { goodsList: o, useRecycle: a } = that;
            var { soldOutGoodsList: i } = that;
            var r = {
                isSearch: false,
                showNoSearchResultBlock: false,
                tabsLoadIndex: 0,
                showSoldOutTopLine: i.length && o.length > 0,
                soldOutGoodsList: i,
                isSoldOutBlockExpended: false,
                soldOutGoodsTabs: [],
                soldOutGoodsTabsMap: {}
            };
            that._adE({
                nextData: r
            });
            return (0, s.d)(
                function () {
                    if (a) {
                        that.recycleSearching = false;
                        return (0, s.a8)(that.j7(r));
                    }
                    that.tabsLoadIndex = 0;
                    var { tabsLoadIndex: i } = that;
                    var n = i + S.L;
                    Object.assign(
                        r,
                        e(
                            e(
                                {
                                    tabsLoadIndex: S.L
                                },
                                that.fx(S.L, 0)
                            ),
                            {},
                            {
                                hasMore: n < o.length
                            }
                        )
                    );
                    that.s(r);
                },
                function () {
                    return (0, s.a8)(that._LS(0));
                }
            );
        }),
        adF: (0, s._)(function () {
            var that = this;
            var { tabs: e, goodsList: o, useRecycle: a } = that;
            var { soldOutGoodsList: i } = that;
            var r = {
                isSearch: true,
                hasMore: false
            };
            r.tabsLoadIndex = o.length;
            var n = false;
            var d = i.filter((e) => {
                var o = that._adD(e);
                if (o) {
                    n = true;
                }
                return o;
            });
            r.soldOutGoodsTabs = [d];
            r.soldOutGoodsTabsMap = {
                0: d.reduce((e, o) => ((e[o] = that.soldOutGoodsMap[o]), e), {})
            };
            var c = {};
            var l = that._adE({
                tabsIndexGoodsMap: c,
                nextData: r
            });
            r.tabsIndexGoodsMap = c;
            r.showNoSearchResultBlock = !n && l < 0;
            r.showSoldOutTopLine = n && l >= 0;
            var u = l >= 0 ? l : e.length - 1;
            u = u < 0 ? 0 : u;
            r.selectTabKey = e[u];
            r.searchLoading = true;
            return (0, s.d)(
                function () {
                    if (a && !r.showNoSearchResultBlock) {
                        return (0, s.f)(that.kg(), function (t) {
                            Object.assign(r, t);
                        });
                    }
                },
                function () {
                    return (0, s.f)(that.$setDataAsync(r), function () {
                        return (0, s.f)(that._LS(u), function () {
                            that.s({
                                searchLoading: false
                            });
                        });
                    });
                }
            );
        }),
        adG() {
            this.t('onGoodsReload');
        },
        _sK(t) {
            var { goodsInfo: e, skuMap: o, orderGroupSn: a } = t;
            var { skuIdList: i = [] } = e;
            return {
                showDetail: true,
                orderGroupSn: a,
                selectGoodsInfo: e,
                skuSelectMap: i.reduce((t, e) => ((t[e] = o[e]), t), {})
            };
        },
        handleShowDetailById: (0, s._)(function (t) {
            var that = this;
            var { id: a, orderGroupSn: i, selectedSkuId: r, point: n } = (0, s.g)(t);
            var { skuMap: d, goodsMap: c } = that;
            var l = c[a] || {};
            if (r) {
                l.selectedSkuId = r;
            }
            var u = e(
                {},
                that._sK({
                    goodsInfo: l,
                    skuMap: d,
                    orderGroupSn: i
                })
            );
            return (0, s.d)(
                function () {
                    if (n) {
                        return (0, s.f)(that._queryShoppingPoint(), function (t) {
                            u.waitFlyToCart = true;
                            u.cachePointData = {
                                pointA: n,
                                pointC: t
                            };
                        });
                    }
                },
                function () {
                    that.s(u);
                }
            );
        }),
        closeSkuSelector() {
            var t = {
                showDetail: false
            };
            if (this.clearCachePoint) {
                t.waitFlyToCart = false;
                t.cachePointData = {};
            }
            this.s(t);
        },
        goActivityOwnerHome() {
            var t = (0, s.k)(this, 'captainData.userNo');
            this.$click({
                page_el_sn: 9415201
            });
            (0, s.O)({
                url: s.L.captain,
                params: {
                    user_no: t
                }
            });
        },
        goToMyOrderListOfActivity: (0, s._)(function () {
            var that = this;
            var { collectionActivityNo: e, subActivityType: o } = that;
            if ((0, s.eS)()) {
                if (e) {
                    return (0, s.f)(
                        that.checkShowProfileDialog({
                            profileScene: 'goToMyOrderListOfActivity'
                        }),
                        function (t) {
                            if (0 !== t) {
                                (0, s.O)({
                                    url: s.L.personCenterToC,
                                    params: {
                                        collection_activity_no: e,
                                        sub_activity_type: o,
                                        scene_activity_no: ''
                                    }
                                });
                            }
                        }
                    );
                }
            } else {
                that.t('login', {
                    scene: 'goToMyOrderListOfActivity'
                });
            }
        }),
        handleActivityStart() {
            this.t('activityStart');
        },
        handleActivityStop(t) {
            this.t('activityStop', t && t.detail);
        },
        adH(e) {
            var { goodsId: o, bool: a } = e.detail;
            var i = this.goodsMap[o] || {};
            var { tabKey: s, tabsIndex: r } = i;
            i.subscribe = a;
            this.s(t({}, 'tabsIndexGoodsMap.' + s + '[' + r + '].' + o + '.subscribe', a));
        },
        ft(e) {
            var { goodsId: o } = e.detail;
            var a = this.goodsMap[o] || {};
            var { tabKey: i, tabsIndex: s } = a;
            a.noStartGoodsSpike = false;
            a.goodsSpikeGoing = true;
            a.lessThan3MinutesSpike = false;
            if (i && s >= 0 && o) {
                this.s(
                    t(
                        t(
                            t({}, 'tabsIndexGoodsMap.' + i + '[' + s + '].' + o + '.noStartGoodsSpike', false),
                            'tabsIndexGoodsMap.' + i + '[' + s + '].' + o + '.goodsSpikeGoing',
                            true
                        ),
                        'tabsIndexGoodsMap.' + i + '[' + s + '].' + o + '.lessThan3MinutesSpike',
                        false
                    )
                );
            }
        },
        updateGoods(o, a) {
            var { goodsId: i } = o;
            var r = this.goodsMap[i] || {};
            var { tabKey: n, tabsIndex: d } = r;
            var { tabsIndexGoodsMap: c } = this;
            if (n && d >= 0 && i) {
                Object.assign(r, a);
                var l = (0, s.k)(c, n + '[' + d + '].' + i);
                this.s(t({}, 'tabsIndexGoodsMap.' + n + '[' + d + '].' + i, e(e({}, l), a)));
            }
        },
        fu(e) {
            var { goodsId: o } = e.detail;
            var a = this.goodsMap[o] || {};
            var { tabKey: i, tabsIndex: s } = a;
            a.hadEndGoodsSpike = true;
            a.goodsSpikeGoing = false;
            if (i && s >= 0 && o) {
                this.s(
                    t(t({}, 'tabsIndexGoodsMap.' + i + '[' + s + '].' + o + '.hadEndGoodsSpike', true), 'tabsIndexGoodsMap.' + i + '[' + s + '].' + o + '.goodsSpikeGoing', false)
                );
            }
        },
        fv(e) {
            var { goodsId: o } = e.detail;
            var a = this.goodsMap[o] || {};
            var { tabKey: i, tabsIndex: s } = a;
            a.lessThan3MinutesSpike = true;
            if (i && s >= 0 && o) {
                this.s(t({}, 'tabsIndexGoodsMap.' + i + '[' + s + '].' + o + '.lessThan3MinutesSpike', true));
            }
        },
        handleRestart() {
            this.t('restartHelpSell');
        },
        handleRecover() {
            this.t('handleRecover');
        },
        ms(t) {
            var e = (0, s.g)(t, 'idx') || 0;
            this.ta(this.$impr, e);
        },
        ta(t, e) {
            var o = this.imageTextVos[e] || {};
            var { isB: a } = this;
            var i = o.content || '';
            t.call(this, {
                page_el_sn: a ? s.a1.videoEle : 3250526,
                extParams: {
                    url: i,
                    video_url: i,
                    user_no: (this.captainData || {}).userNo || ''
                }
            });
        },
        navToCommissionToBePay() {
            this.$click({
                page_el_sn: 5536672
            });
            var { collectionActivityNo: t } = this;
            (0, s.O)({
                url: s.L.commissionToBePay + '?collectionActivityNo=' + t
            });
        },
        modifyRedPacketSet() {
            var { isB: t } = this;
            if (t) {
                this.t('modifyRedPacketSet', {
                    isFirst: true
                });
            }
        },
        openFirstRedpacket() {
            var { validFirstCoupon: t } = this;
            t ||
                (this.t('openFirstPacket'),
                this.$click({
                    page_el_sn: 5960072
                }),
                (0, s.K)({
                    type: 'newer_discount',
                    tags: {
                        newerDiscount: 'activity-receive'
                    }
                }));
        },
        openSuperiseRedpacket() {
            var { canReceiveSuperiseCoupon: t, isB: e } = this;
            if (t) {
                e ||
                    this.$click({
                        page_el_sn: 7617083
                    });
                this.t('openRedPacket');
            }
        },
        showReceiveRecord() {
            this.t('onShowFirstCouponRecord');
        },
        showSuperiseReceiveRecord() {
            this.t('onShowRedpacketRecord');
        },
        adI() {
            this.s({
                certificationDialogVisible: !this.certificationDialogVisible
            });
        },
        toggleStorageIcon() {
            this.t('toggleStorageIcon');
        },
        handleTrackingOfStayDialog(t) {
            var { isB: e } = this;
            if (t.confirm) {
                this.$click({
                    page_el_sn: e ? s.a1.CONFIRM_BTN_STAY_DIALOG : 4679441
                });
            }
            if (t.cancel) {
                this.$click({
                    page_el_sn: e ? s.a1.CANCEL_BTN_STAY_DIALOG : 4679442
                });
            }
        },
        adJ() {
            this.skuSelectorComponent || (this.skuSelectorComponent = this.zpSelectComponent('#sku-selector'));
            if (this.skuSelectorComponent) {
                this.skuSelectorComponent.closeSkuSelector();
            }
        },
        adK: (t) => {
            var { keyword: e = '', strList: o = [] } = t;
            return (o || []).some((t) => !!t && t.toString().toLowerCase().indexOf(e.toLowerCase()) > -1);
        },
        showFansCardDialog(t) {
            var { fansCard: e } = (0, s.g)(t);
            var { isB: o } = this;
            o ||
                this.$click({
                    page_el_sn: 9186992
                });
            var { cardUrl: a } = e || {};
            uni.previewImage({
                current: a,
                urls: [a]
            });
        },
        getPaySuccessShareInfo(t) {
            var e = this.zpSelectComponent('#quick-pay-checkout-panel');
            return e && e.getShareInfo(t, true);
        },
        fr(t, e) {
            var o = Object.keys(t || {}).reduce(
                (o, a) => (
                    (o[a] = {
                        count: t[a] || 0,
                        isReminded: e.includes(+a)
                    }),
                    o
                ),
                {}
            );
            this.s({
                goodsRemindedMap: o
            });
        },
        fs(o) {
            var { goodsId: a, isFromSku: i } = (0, s.g)(o);
            var { collectionActivityNo: r, goodsRemindedMap: n } = this;
            var { count: d = 0 } = n[a] || {};
            this.$click({
                page_el_sn: i ? 5049027 : 5048658
            });
            if (a && r) {
                this.$baseRequest(
                    e(
                        e({}, g.L),
                        {},
                        {
                            data: {
                                goods_id: a,
                                activity_no: r
                            }
                        }
                    )
                )
                    .then((e) => {
                        var { hadReminded: o } = e.result || {};
                        if (o) {
                            (0, s.h)({
                                title: '已提醒团长补货'
                            });
                            this.s(t(t({}, 'goodsRemindedMap.' + a + '.count', d + 1), 'goodsRemindedMap.' + a + '.isReminded', true));
                        }
                    })
                    .catch((t) => {
                        this.$error({
                            e: t,
                            msg: 'reminder error'
                        });
                        (0, s.h)({
                            title: '请稍后再试'
                        });
                    });
            }
        },
        adL() {
            var t = Object.keys(this.goodsMap || {}).find((t) => {
                var e = this.goodsMap[t] || {};
                return e.imageMark && e.imageMark.markId === n.S;
            });
            this.s({
                hasStartGoods: !!t
            });
        },
        handleOperateChange(t) {
            var {
                value: e,
                option: { url: o }
            } = (0, s.g)(t);
            if ('download' === e && o) {
                (0, s.Q)(o, {
                    isVideo: true
                }).catch(s.e);
            }
        },
        eL(t) {
            var { url: e } = (0, s.g)(t);
            var { captainData: o } = this;
            if (o.groupVideoDownloadMod) {
                this.handleShowOperatePanel({
                    options: [
                        {
                            key: 'download',
                            title: '下载视频',
                            url: e
                        }
                    ]
                });
            }
        },
        CE() {
            var { helpSellRewardInfo: t } = this;
            this.$click({
                page_el_sn: 5536673
            });
            (0, s.O)({
                url: s.L.helpSellRewardToC,
                params: {
                    award_act_id: t.awardActId,
                    user_no: t.userNo || ''
                }
            });
        },
        ab7() {
            var { parentDragonTigerSn: t } = this.groupHelpSellAward;
            (0, s.O)({
                url: s.L.helpSellRewardToC,
                params: {
                    award_act_id: t,
                    is_group_lhb: 1
                }
            });
        },
        adM() {
            var { collectionActivityNo: t } = this;
            (0, s.O)({
                url: s.L.pendingPayList,
                params: {
                    collection_activity_no: t
                }
            });
        },
        refreshFormatMomentsInfoList() {
            this.t('refreshFormatMomentsInfoList');
        },
        mw(e) {
            var { playedtime: o, idx: a, duration: i } = (0, s.g)(e);
            this._videoPlayTimeMap[a] = {
                playedtime: o,
                idx: a,
                duration: i
            };
            this.s(t({}, 'videoPauseMap[' + a + ']', false));
        },
        mu(e) {
            var { currentPlayingIdx: o } = this;
            var { idx: a } = (0, s.g)(e);
            if (o === a) {
                this.s(t({}, 'videoPauseMap[' + a + ']', true));
                this.adN(a);
            }
        },
        adN(t) {
            var { isB: e, collectionActivityNo: o } = this;
            if (!(e || t < 0)) {
                var a = (this.imageTextVos || [])[t] || {};
                if (this._videoPlayTimeMap[t]) {
                    var { playedtime: i, duration: s } = this._videoPlayTimeMap[t] || {};
                    this.$click({
                        page_el_sn: 7447779,
                        extParams: {
                            video_url: (null == a ? void 0 : a.content) || '',
                            real_watch_time: Math.min(i, s),
                            activity_no: o
                        }
                    });
                }
            }
        },
        adO() {
            this.s({
                showAnimationGoodsId: ''
            });
        },
        adP(t) {
            this.s({
                pageVisible: t
            });
        },
        onIncomingOrder(t) {
            var e;
            var o;
            t = t || {};
            var { collectionActivityNo: a } = this;
            var { page: i = '', bizSn: s = '', bizData: r = {}, bizScene: n } = t;
            if (
                i === (null === (o = null === (e = this.$currentPage) || void 0 === e ? void 0 : e.pageProperties) || void 0 === o ? void 0 : o.page_name) &&
                a === s &&
                'activity_detail_order_push_v2' === n
            ) {
                var d = this.zpSelectComponent('#order-chain-list');
                if (d) {
                    d.onIncomingOrder(r);
                }
            }
        },
        adQ() {
            if (this.showOrderChainList) {
                var t = this.zpSelectComponent('#order-chain-list');
                if (t) {
                    t.refresh();
                }
            }
            this.s({
                showOrderChainList: true
            });
        },
        handleFetchChainList() {
            this.s({
                chainListActive: true
            });
        },
        adR() {
            var { activityType: t, isHelpSellAct: e, isShowHelpSellRank: o } = this;
            if (t === s.cm.DISTRIBUTION) {
                o && e
                    ? this.adS()
                    : this.s({
                          showNormalChainListWithNoHelpRecord: true
                      });
            }
        },
        adS: (0, s._)(function () {
            var that = this;
            return (0, s.G)(
                (0, s.o)(function () {
                    var { collectionActivityNo: o } = that;
                    return (0, s.f)(
                        (0, s.b)(
                            e(
                                e({}, g.O),
                                {},
                                {
                                    auth: false,
                                    noSignRetry: true,
                                    timeout: 20000,
                                    data: {
                                        activity_no: o,
                                        page: 1,
                                        size: 200
                                    }
                                }
                            )
                        ).catch(s.e),
                        function (e) {
                            var o = (e = e || {}).ownRank || {};
                            if (o.sellAmount) {
                                o.sellAmount = s.N.price(o.sellAmount, 100);
                            }
                            var { userInfo: a } = that;
                            var i = (e.list || []).reduce((t, e) => ((e.sellAmount = s.N.price(e.sellAmount, 100)), a.userNo === e.userNo ? t : t.concat(e)), []);
                            var r = (e.list || []).length > 0;
                            if (r) {
                                that.jT();
                            }
                            that.s({
                                helpSellRecordList: i,
                                ownSellRecord: o,
                                showHelpSellRecord: r,
                                showNormalChainListWithNoHelpRecord: !r
                            });
                        }
                    );
                }, s.q)
            );
        }),
        adT() {
            this.s({
                isToggleHelpSellTips: !this.isToggleHelpSellTips
            });
        },
        adU() {
            this.$addNextShowCallback(() => {
                this.getSelectSkuMap(this.collectionActivityNo);
            });
        },
        w1() {
            var { collectionActivityNo: t, status: e, isHelpSellAct: o, activityIsSoldOut: a } = this;
            (e !== s.M.STOPPED && ((e !== s.M.NOT_STARTED && !a) || o)) ||
                this.$baseRequest({
                    url: '/api/ktt_gateway/activity/feeds/rec_in_group',
                    $e: true,
                    $c: true,
                    $s: true,
                    data: {
                        activity_no: t,
                        list_id: '',
                        page_size: 5,
                        previous_request_id: '',
                        show_label_scene: 20001
                    }
                })
                    .then((t) => {
                        var { list: e } = (null == t ? void 0 : t.result) || {};
                        if (((null == e ? void 0 : e.length) || 0) >= 3) {
                            var o =
                                null == e
                                    ? void 0
                                    : e.slice(0, 3).map((t) => {
                                          var e;
                                          var { displayImageList: o, activityTagVo: a, activityNo: i, showLabelVo: r } = t;
                                          var { explosiveGoodsTagVo: n, hotSaleTagVo: d, highCommissionTagVo: c } = a || {};
                                          var l = '';
                                          (null == n ? void 0 : n.purchaseRate)
                                              ? (l = '转化率' + Math.floor(n.purchaseRate / 1000) + '%')
                                              : (null == c ? void 0 : c.minCommission)
                                              ? (l = '佣金率' + Math.floor(c.minCommission / 1000))
                                              : (null == d ? void 0 : d.saleCount) && (l = '热卖' + d.saleCount);
                                          return {
                                              coverImg: (null === (e = null == o ? void 0 : o[0]) || void 0 === e ? void 0 : e.picUrl) || s.ar[0],
                                              activityNo: i,
                                              decorateStr: l,
                                              showLabelVo: r
                                          };
                                      });
                            this.s({
                                recLists: o
                            });
                        }
                    })
                    .catch(s.e);
        },
        showRejectGuide(t) {
            var { rejectId: e, templateList: o } = (0, s.g)(t);
            this.rejectSelectId = e;
            var a = this.zpSelectComponent('#authRejectSubscribeGuide');
            if (a) {
                a.setTemplateList(o);
            }
            this.s({
                showRejectGuide: true,
                rejectGuideType: k.R.GOODS_FLASH_SALE
            });
            if (this.$currentPage) {
                this.$currentPage.showSubscribeType = k.R.GOODS_FLASH_SALE;
            }
        },
        adV() {
            this.s({
                isWidthVideoWindow: true
            });
        },
        switchSubscribeGuidePanel() {
            var t;
            var e = this.zpSelectComponent('#authRejectSubscribeGuide');
            if (e && (null === (t = e.data) || void 0 === t ? void 0 : t.show)) {
                e.switchGuidePanel();
            }
        },
        adW() {
            var t;
            var e;
            this.recActivityPanelComp || (this.recActivityPanelComp = this.zpSelectComponent('#rec-activity-panel'));
            this.$click({
                page_el_sn: 8579443
            });
            null === (e = null === (t = this.recActivityPanelComp) || void 0 === t ? void 0 : t.toggleRecPanel) || void 0 === e || e.call(t);
        },
        adX(t) {
            var { recActivityTipDisplayImg: e } = (0, s.g)(t);
            this.s({
                ableRecMoreActivity: true,
                recActivityTipDisplayImg: e
            });
        },
        adY: (0, s._)(function (t) {
            var that = this;
            var { item: o } = (0, s.g)(t);
            var { isB: a } = that;
            a ||
                that.$impr({
                    page_el_sn: 9186992
                });
            return (0, s.D)(function () {
                if (o.isFirstFansCard && !a) {
                    return (0, s.f)(that.checkFrequencyShow('showAddFansTips'), function () {
                        if (that.freqShowStore.showAddFansTips.show) {
                            that.s({
                                showFansCardTips: true
                            });
                            that.hideFrequencyShow('showAddFansTips');
                            setTimeout(() => {
                                that.s({
                                    showFansCardTips: false
                                });
                            }, 4000);
                        }
                    });
                }
            });
        }),
        mx(t) {
            var { item: e } = (0, s.g)(t);
            var { isB: o } = this;
            o ||
                this.$impr({
                    page_el_sn: 9317803,
                    extParams: {
                        picture_idx: e.typeIdx,
                        picture_type: e.type
                    }
                });
        },
        handleScrollTop(t) {
            var { hideCouponSide: e } = this;
            this.g1(t);
            e ||
                this.s({
                    hideCouponSide: true
                });
            if (this.scrollHideTimer) {
                clearTimeout(this.scrollHideTimer);
            }
            this.scrollHideTimer = setTimeout(() => {
                this.s({
                    hideCouponSide: false
                });
            }, 2000);
        },
        g1: (0, s.bV)(function (t) {
            var { showActivityBubble: e, showScrollToTop: o, showShareTips: a, showVideoByScrollTop: i } = this;
            var s = t >= 1800;
            if (s !== o) {
                this.s({
                    showScrollToTop: s
                });
            }
            var r = t < 850 && !a;
            if (r !== e) {
                this.s({
                    showActivityBubble: r
                });
            }
            i ||
                this.s({
                    showVideoByScrollTop: t >= 400
                });
        }, 100),
        scrollToTop() {
            uni.pageScrollTo({
                scrollTop: 0
            });
        },
        adZ() {
            var { collectionActivityNo: t } = this;
            (0, s.O)({
                url: s.L.acgActivitySchedule,
                params: {
                    collection_activity_no: t
                }
            });
        },
        handleShowActivityGoodsPanel() {
            var { collectionActivityNo: t, isB: e } = this;
            (0, s.O)({
                url: s.L.acgActivitySchedule,
                params: {
                    collection_activity_no: t,
                    is_b: e ? '1' : ''
                }
            });
        },
        ad0() {
            this.scrollToTargetBlock(this, '#activity-goods-list', false, 1);
        },
        ad1() {
            this.goodsList.length > 1 ? this.t('selectGoods') : this.t('showShoppingPanel');
        },
        ad2() {
            this.$click({
                page_el_sn: 9969189
            });
        },
        ad3() {
            (0, s.O)({
                url: s.L.groupLicensePreview,
                params: {
                    collection_activity_no: this.collectionActivityNo
                }
            });
        }
    }
});
</script>
<style>
.g9n {
    background-color: #f4f4f4;
    box-sizing: border-box;
    height: 100vh;
    left: 0;
    overflow-y: auto;
    position: fixed;
    right: 0;
    top: 0;
    width: 100%;
    z-index: 100;
}
.g9n .ejg {
    margin-top: 0 !important;
}
@keyframes opacityHidden {
    0% {
        height: auto;
    }
    to {
        height: 0;
        padding: 0;
    }
}
.bjd {
    height: 1px;
    pointer-events: none;
    width: 100%;
}
.eiz {
    margin-top: 16rpx;
}
.eiz:first-child {
    margin-top: 24rpx;
}
.activity-container.ac2 {
    margin-top: 0;
}
.activity-container {
    z-index: auto;
}
.activity-container .g9o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1c4f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 112rpx;
    margin-top: 24rpx;
    width: 686rpx;
}
.activity-container .g9p {
    background-color: #fff;
    padding: 24rpx 32rpx 16rpx;
}
.activity-container .g9p .g9q {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    padding: 24rpx;
}
.activity-container .g9p.g9r {
    border-radius: 16rpx 16rpx 0 0;
}
.activity-container .g9p.g9s {
    margin-top: 0;
    padding-top: 16rpx;
}
.activity-container .g9t {
    align-items: center;
    background: #fff9e4;
    display: flex;
    flex-direction: row;
    height: 70rpx;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 0 32rpx;
    width: 750rpx;
}
.activity-container .g9t .g9u {
    color: #ff6722;
    font-size: 26rpx;
    font-weight: 400;
    height: 34rpx;
    line-height: 34rpx;
    width: 544rpx;
}
.activity-container .g9t .g9v {
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    font-size: 26rpx;
    height: 42rpx;
    padding: 0 8rpx;
    width: 102rpx;
}
.activity-container .ejb {
    height: 0;
}
.activity-container .bf4 {
    height: 1px;
    width: 100%;
}
.activity-container .g9z {
    background-color: rgba(255, 249, 228, 0.65);
    border-radius: 8rpx;
    margin-bottom: 16rpx;
    padding: 16rpx 24rpx;
}
.activity-container .g9z.bnx {
    background-color: rgba(0, 0, 0, 0.03);
}
.activity-container .g9z .g90 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: calc(32rpx * var(--ktt-font-scale, 1));
    margin-right: 16rpx;
    width: calc(32rpx * var(--ktt-font-scale, 1));
}
.activity-container .g91 {
    align-items: center;
    display: flex;
}
.activity-container .g91 .g92 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/eae4.png.slim.png');
}
.activity-container .g91.g93 {
    align-items: flex-start;
    position: relative;
}
.activity-container .g91.g93 .g94 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding-bottom: 16rpx;
}
.activity-container .g91.g93 .cv5 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding-bottom: 20rpx;
}
.activity-container .g91.g93 .g92 {
    margin-top: 8rpx;
}
.activity-container .g91 .g94 {
    flex-grow: 1;
}
.activity-container .g91 .g95 {
    align-items: center;
    color: #58595b;
    display: inline-flex;
    flex-wrap: wrap;
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
    line-height: calc(1 * var(--ktt-font-scale, 1));
}
.activity-container .g91 .g96 {
    align-items: center;
    display: inline-flex;
    height: calc(32rpx * var(--ktt-font-scale, 1));
}
.activity-container .g91 .g96:first-child .g97 {
    min-width: 120rpx;
}
.activity-container .g91 .fl {
    background-color: #d8d8d8;
    height: 20rpx;
    margin: 0 24rpx;
    width: 1px;
}
.activity-container .g91 .g97 {
    margin-right: 24rpx;
}
.activity-container .g91 .ek2 {
    color: #ff6722;
    font-family: PingFangSC-Regular;
}
.activity-container .kt {
    align-items: center;
    display: flex;
    padding-top: 20rpx;
}
.activity-container .kt .g98 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7742.png.slim.png');
}
.activity-container .kt .cv5 {
    flex-grow: 1;
}
.activity-container .kt .cwt {
    align-items: center;
    display: flex;
    height: 32rpx;
    justify-content: space-between;
    margin-bottom: 20rpx;
}
.activity-container .kt .cwt:last-child {
    margin-bottom: 0;
}
.activity-container .kt .cwt:nth-child(2n) .g97 {
    width: auto;
}
.activity-container .kt .cv6 {
    align-items: center;
    display: flex;
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
    line-height: 1;
}
.activity-container .kt .e7o {
    color: #58595b;
    margin-right: 24rpx;
}
.activity-container .kt .g99 {
    color: #151516;
    max-width: 414rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.activity-container .kt .g9_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b8d3.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 16rpx;
}
.activity-container .awf {
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    margin-top: 20rpx;
}
.activity-container .awf .g9- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/56c8.png.slim.png');
    flex-shrink: 0;
}
.activity-container .awf .g_a {
    align-items: flex-start;
    display: flex;
    flex-grow: 1;
}
.activity-container .awf .g_b {
    display: flex;
    flex-grow: 1;
}
.activity-container .awf .g_c {
    color: #58595b;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-right: 24rpx;
    width: 120rpx;
}
.activity-container .awf .g_d {
    flex-grow: 1;
}
.activity-container .awf .d9x {
    color: #151516;
    line-height: 32rpx;
    max-width: 412rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.activity-container .awf .d9x.af2 {
    height: auto;
    overflow: auto;
    text-overflow: unset;
    white-space: normal;
    word-break: normal;
}
.activity-container .awf .g_e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b8d3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 16rpx 32rpx;
    flex-shrink: 0;
    height: 40rpx;
    left: 8rpx;
    margin-left: 8rpx;
    position: relative;
    transform: rotate(90deg);
    transform-origin: center;
    width: 32rpx;
}
.activity-container .awf .g_e.x0 {
    transform: rotate(-90deg);
}
.activity-container .g_h {
    color: #58595b;
    font-size: 24rpx;
    justify-content: space-between;
    margin-top: 20rpx;
}
.activity-container .g_h,
.activity-container .g_h .g_i {
    align-items: center;
    display: flex;
}
.activity-container .g_h .g_j {
    margin-right: 24rpx;
    width: 120rpx;
}
.activity-container .g_h .g_k {
    color: #ff6722;
}
.activity-container .g_h .g_l {
    align-items: center;
    background: #ff6722;
    border-radius: 4rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    width: 88rpx;
}
.activity-container .g_n {
    color: #9c9c9c;
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    line-height: 1;
    margin-bottom: 16rpx;
}
.activity-container .g_n text {
    color: #ff6722;
}
.activity-container .d1 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-wrap: wrap;
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    justify-content: space-between;
}
.activity-container .d1 .bno {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
}
.activity-container .d1 .bno .ei5 {
    flex-wrap: wrap;
    justify-content: flex-start;
    margin-bottom: 16rpx;
    width: 540rpx;
}
.activity-container .d1 .bno .ei5,
.activity-container .d1 .bno .ei6,
.activity-container .d1 .bno .ei7 {
    align-items: center;
    display: flex;
    flex-direction: row;
}
.activity-container .d1 .bno .h9 {
    background: rgba(0, 0, 0, 0.08);
    height: 16rpx;
    margin: 0 18rpx;
    width: 2rpx;
}
.activity-container .d1 .bno .g_o {
    align-items: center;
    display: flex;
    flex-direction: row;
}
.activity-container .d1 .bno .g_p {
    align-items: center;
    display: flex;
}
.activity-container .d1 .bno .g_p::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/dba565.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 24rpx;
    margin-left: 2rpx;
    width: 12rpx;
}
.activity-container .d1 .avk {
    align-items: center;
    display: flex;
    margin-bottom: 16rpx;
}
.activity-container .d1 .a6l text {
    margin-right: 10rpx;
}
.activity-container .d1 .ei8 {
    align-items: center;
    display: flex;
}
.activity-container .d1 .ei8::after {
    background-color: rgba(0, 0, 0, 0.08);
    content: '';
    display: inline-block;
    height: 16rpx;
    margin-left: 16rpx;
    margin-right: 16rpx;
    width: 2rpx;
}
.activity-container .d1 .e35 {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    height: 46rpx;
    width: 126rpx;
}
.activity-container .d1 .e35 .dl {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 100%;
    justify-content: center;
    width: 100%;
}
.activity-container .jn {
    display: flex;
}
.activity-container .jn .dl {
    color: #464748;
    font-size: 28rpx;
    font-weight: 500;
    height: 32rpx;
    line-height: 32rpx;
    width: 112rpx;
}
.activity-container .jn .j0 {
    display: flex;
    flex-wrap: wrap;
    margin-top: 8rpx;
}
.activity-container .jn .j0 .dd {
    align-items: center;
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 4rpx;
    color: #ff6722;
    display: flex;
    font-size: 22rpx;
    justify-content: center;
    line-height: 22rpx;
    margin-right: 8rpx;
    margin-top: 8rpx;
    padding: 6rpx 8rpx;
}
.activity-container .jn .j0 .dd.ado {
    border: 1px solid rgba(143, 95, 58, 0.4);
    color: #8f5f3a;
}
.activity-container .ei9 {
    margin-bottom: 16rpx;
    margin-top: 24rpx;
    padding-top: 24rpx;
    position: relative;
}
.activity-container .ei9 .g_r {
    position: relative;
}
.activity-container .ei9 .g_r.dfw {
    height: 600rpx;
    overflow: hidden;
}
.activity-container .ei9 .g_r .g_s {
    background: linear-gradient(hsla(0, 0%, 100%, 0), #fff);
    background-image: linear-gradient(180deg, hsla(0, 0%, 100%, 0), #fff);
    bottom: 0;
    height: 200rpx;
    position: absolute;
    width: 100%;
}
.activity-container .ei9 .g_t {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 24rpx;
}
.activity-container .ei9 .g_t::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3049.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 26rpx;
    margin-left: 4rpx;
    width: 26rpx;
}
.activity-container .ei9::before {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    height: 1px;
    left: -32rpx;
    position: absolute;
    top: 0;
    width: 100vw;
}
.activity-container .g_u {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    display: flex;
    height: 120rpx;
    justify-content: space-between;
    padding: 0 20rpx;
    position: relative;
}
.activity-container .g_u .dii {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8c44.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 46rpx;
    position: absolute;
    right: 0;
    top: -16rpx;
    width: 448rpx;
}
.activity-container .g_u .left {
    align-items: center;
    display: flex;
}
.activity-container .g_u .left .g_v {
    border-radius: 4rpx;
    height: 80rpx;
    width: 80rpx;
}
.activity-container .g_u .left .q4 {
    margin-left: 16rpx;
}
.activity-container .g_u .left .q4 .t {
    color: #151516;
    font-size: 30rpx;
}
.activity-container .g_u .left .q4 .nk,
.activity-container .g_u .left .q4 .t {
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 380rpx;
}
.activity-container .g_u .left .q4 .nk {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.activity-container .g_u .right {
    align-items: center;
    border: 1px solid rgba(var(--theme-color-green-a), var(--theme-color-green-b), var(--theme-color-green-c), 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    width: 144rpx;
}
.activity-container .dxu {
    background-color: rgba(0, 0, 0, 0.03);
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 24rpx;
}
.activity-container .dxu .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 700;
    margin-bottom: 24rpx;
    margin-left: -8rpx;
}
.activity-container .dxu .t .ge3 {
    height: 42rpx;
    margin-right: 4rpx;
    width: 42rpx;
}
.activity-container .g_w {
    margin: 24rpx 0;
}
.activity-container .g_w .b2z {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
}
.activity-container .g_w .b2z .aio {
    height: 26rpx;
    margin-right: 8rpx;
    width: 26rpx;
}
.activity-container .g_w .g_x {
    margin-top: 24rpx;
}
.activity-container .g_w .g_x .m1 {
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 12rpx;
    display: inline-block;
    height: 200rpx;
    margin-bottom: 24rpx;
    margin-right: 20rpx;
    width: 200rpx;
}
.activity-container .g_w .g_x .m1:nth-child(3n) {
    margin-right: 0;
}
.activity-container .ei_ {
    font-size: 0;
    margin: 16rpx auto 0;
    position: relative;
    z-index: 0;
}
.activity-container .ei_:first-child {
    margin-top: 0;
}
.activity-container .ah- {
    color: #464748;
    font-size: calc(30rpx * var(--ktt-font-scale, 1));
    font-weight: 400;
    line-height: calc(56rpx * var(--ktt-font-scale, 1));
    position: relative;
    word-break: break-all;
}
.activity-container .ah-.e32 {
    background-color: rgba(0, 0, 0, 0.08);
}
.activity-container .ah- .e33 {
    background-color: rgba(0, 0, 0, 0.8);
    border-radius: 8rpx;
    left: 50%;
    position: absolute;
    top: 0;
    transform: translateX(-50%) translateY(-120%);
}
.activity-container .ah- .e34 {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    justify-content: space-between;
    line-height: 36rpx;
    position: relative;
}
.activity-container .ah- .e34 .e35 {
    padding: 12rpx 24rpx;
}
.activity-container .ah- .e34 .b2q {
    border-left: 1px solid hsla(0, 0%, 100%, 0.5);
}
.activity-container .ah- .e36 {
    border: 12rpx solid transparent;
    border-top-color: rgba(0, 0, 0, 0.8);
    left: 50%;
    position: absolute;
    top: 100%;
    transform: translateX(-50%);
    width: 2rpx;
}
.activity-container .ah- .b7 {
    white-space: pre-wrap;
    word-break: break-word;
}
.activity-container .__text-space {
    margin-top: 32rpx;
}
.activity-container .ei- {
    width: 100%;
}
.activity-container .b4w {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
}
.activity-container .b4w .aef {
    flex-shrink: 0;
    height: 224rpx;
    margin-top: 16rpx;
    width: 224rpx;
}
.activity-container .b4w .eja {
    margin-top: 0;
}
.activity-container .b4w .fwa {
    flex-shrink: 0;
    width: 224rpx;
}
.activity-container .iw {
    height: 470rpx;
    width: 100%;
}
.activity-container .f9.gc {
    background-color: rgba(123, 78, 255, 0.12);
}
.activity-container .f9 {
    background-color: rgba(7, 193, 96, 0.12);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin: 0 16rpx 16rpx 0;
    padding: 0 4rpx;
    width: auto;
}
@keyframes rotate-animation {
    0% {
        transform: rotate(0);
    }
    100% {
        transform: rotate(1turn);
    }
}
.activity-container .aw4 {
    align-items: center;
    background-color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 128rpx;
    justify-content: center;
    line-height: 40rpx;
    margin: 0 0 24rpx;
}
.activity-container .aw4::before {
    animation: rotate-animation 1s linear infinite;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/694a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: inline-block;
    height: 48rpx;
    padding-right: 12rpx;
    width: 48rpx;
}
.activity-container .g_y {
    margin-top: 24rpx;
}
.activity-container .ejg {
    background-color: #f4f4f4;
    margin-top: 24rpx;
}
.activity-container .ejg ::-webkit-scrollbar {
    color: transparent;
    height: 0;
    width: 0;
}
.activity-container .ejg .dh8 {
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    z-index: 104;
}
.activity-container .ejg .dh8 .fwv {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx 32rpx;
    width: 100%;
}
.activity-container .ejg .dh8 .fwv .g_z {
    flex-grow: 1;
    height: 76rpx;
    position: relative;
}
.activity-container .ejg .dh8 .fwv .g_z input {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    color: #151516;
    display: block;
    font-size: 32rpx;
    height: 100%;
    padding: 0 80rpx;
}
.activity-container .ejg .dh8 .fwv .g_z .gu- {
    color: #9c9c9c;
    font-size: 32rpx;
}
.activity-container .ejg .dh8 .fwv .g_z .epk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/658c.png.slim.png');
    background-size: contain;
    height: 30rpx;
    left: 34rpx;
    width: 30rpx;
}
.activity-container .ejg .dh8 .fwv .g_z .ar_,
.activity-container .ejg .dh8 .fwv .g_z .epk {
    background-position: 50%;
    background-repeat: no-repeat;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
}
.activity-container .ejg .dh8 .fwv .g_z .ar_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c13b.png.slim.png');
    background-size: 36rpx 36rpx;
    height: 76rpx;
    right: 12rpx;
    width: 76rpx;
}
.activity-container .ejg .dh8 .fwv .ar7 {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 32rpx;
    height: 76rpx;
    margin-right: -32rpx;
    padding-left: 30rpx;
    width: 122rpx;
}
.activity-container .ejg .dh8 .av7 {
    padding: 0;
}
.activity-container .ejg .dh8 .av7 .av8 {
    padding: 0 32rpx;
}
.activity-container .ejg .dh8 .ejh {
    color: #58595b;
    font-family: unset;
    font-weight: 400;
}
.activity-container .ejg .eji {
    background: #fff;
}
.activity-container .ejg .eji .awp {
    background: #f4f4f4;
    height: 1rpx;
    margin: auto;
}
.activity-container .ejg .sold-out-goods-list {
    background-color: #fff;
    overflow: hidden;
}
.activity-container .ejg .sold-out-goods-list .l_ {
    background: #f4f4f4;
    height: 1rpx;
    margin: auto;
}
.activity-container .ejg .sold-out-goods-list .aw5 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 1;
    padding: 34rpx 0;
    position: relative;
    width: 100%;
}
.activity-container .ejg .sold-out-goods-list .aw5 .aw6 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b583.png.slim.png');
}
.activity-container .ejg .sold-out-goods-list .aw5 .aw6,
.activity-container .ejg .sold-out-goods-list .aw5 .aw7 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 4rpx;
    width: 26rpx;
}
.activity-container .ejg .sold-out-goods-list .aw5 .aw7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8277.png.slim.png');
}
.activity-container .ejg .gn_ {
    min-height: 400rpx;
    position: relative;
}
.activity-container .g_0 {
    background-color: #fff;
    color: #9c9c9c;
    margin: 0 0 24rpx;
    padding: 60rpx 0;
    text-align: center;
}
.activity-container .g_0 .k1 {
    display: block;
    margin: auto;
    width: 160rpx;
}
.activity-container .g_0 .m2 {
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 32rpx;
}
.activity-container .g_0 .aqf {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: inline-block;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 32rpx;
    padding: 16rpx 24rpx;
}
.activity-container .aw_ {
    align-items: center;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.activity-container .aw_ .btn {
    align-items: center;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 340rpx;
}
.activity-container .aw_ .btn.aw- {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.activity-container .aw_ .btn.axa {
    background: rgba(var(--theme-color-green-a), var(--theme-color-green-b), var(--theme-color-green-c), 0.5);
}
.activity-container .aw_ .btn.axb {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.activity-container .g_1 {
    background-color: #fff9e4;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    height: 88rpx;
    justify-content: space-between;
    line-height: 88rpx;
    padding: 0 24rpx;
}
.activity-container .g_1 .right {
    align-items: center;
    display: flex;
}
.activity-container .g_1 .right .as0 {
    border-radius: 4px;
    height: 56rpx;
    margin-left: 8rpx;
    width: 56rpx;
}
.activity-container .g_1 .right::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b268.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 28rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.activity-container .arg {
    background-color: #fff3ce;
    color: #ff6722;
    font-size: 26rpx;
    height: 58rpx;
    line-height: 58rpx;
    text-align: center;
}
.activity-container .axc {
    padding: 12rpx 24rpx;
}
.activity-container .axc .axd {
    background-color: #aee6c9;
    border-radius: 200rpx;
    box-shadow: 0 0 16rpx 4rpx rgba(0, 0, 0, 0.06);
    color: #fff;
    font-size: 44rpx;
    font-weight: 500;
    height: 106rpx;
    line-height: 106rpx;
    text-align: center;
}
.activity-container .fixed-footer-contianer {
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    z-index: 199;
}
.activity-container .fixed-footer-contianer .g_2 {
    align-items: center;
    background: #fff;
    border-radius: 10rpx;
    box-shadow: 0rpx 0rpx 12rpx 0rpx rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    height: 164rpx;
    justify-content: center;
    position: absolute;
    right: 32rpx;
    transform: translateY(-100%);
    width: 128rpx;
}
.activity-container .fixed-footer-contianer .g_2 .g_3 {
    position: relative;
}
.activity-container .fixed-footer-contianer .g_2 .g_3 .g_4 {
    border-radius: 8rpx;
    height: 120rpx;
    overflow: hidden;
    position: relative;
    width: 120rpx;
}
.activity-container .fixed-footer-contianer .g_2 .g_3 .g_4 .fc- {
    border-radius: 8rpx;
    height: 120rpx;
    width: 120rpx;
}
.activity-container .fixed-footer-contianer .g_2 .g_3 .g_5 {
    background: rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    pointer-events: none;
    position: absolute;
    right: 0;
    top: 0;
}
.activity-container .fixed-footer-contianer .g_2 .g_3 .g_6 {
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 0 8rpx 0 8rpx;
    color: #fff;
    font-size: 20rpx;
    height: 32rpx;
    position: absolute;
    right: 0;
    text-align: center;
    top: 0;
    width: 32rpx;
}
.activity-container .fixed-footer-contianer .g_2 .g_8 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 40rpx;
    justify-content: center;
    line-height: 1;
    width: 128rpx;
}
.activity-container .fixed-footer-contianer .g_2 .g_8 .g_9 {
    height: 24rpx;
    width: 24rpx;
}
.activity-container .c1w {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
    opacity: 1;
    position: absolute;
    right: 0;
    top: -206rpx;
    transform: translate(0, -100%);
    transition: transform 0.4s linear;
}
.activity-container .c1w.g-a {
    top: -531rpx;
}
.activity-container .c1w.g-a.g-b {
    top: -411rpx;
}
.activity-container .c1w.g-c {
    top: -415rpx;
}
.activity-container .c1w.g-d {
    opacity: 0.6;
    transform: translate(100%, -100%);
}
.activity-container .c1w .g-e {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8f29.png.slim.png');
    display: flex;
    flex-direction: column;
    height: 228rpx;
    margin-top: 80rpx;
    padding-top: 34rpx;
    width: 188rpx;
}
.activity-container .c1w .g-e,
.activity-container .c1w .g-e .g-f {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    position: relative;
}
.activity-container .c1w .g-e .g-f {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a438.png.slim.png');
    height: 32rpx;
    width: 32rpx;
}
.activity-container .c1w .g-e .g-f::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 16rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.activity-container .c1w .g-e .g-f {
    position: absolute;
    right: 16rpx;
    top: -32rpx;
}
.activity-container .c1w .g-e .akg {
    color: #ff1919;
    font-family: ktt-number;
    font-size: 48rpx;
    line-height: 1;
}
.activity-container .c1w .g-e .akg.g-g {
    font-size: 40rpx;
    line-height: 48rpx;
}
.activity-container .c1w .g-e .akg text {
    display: inline-block;
    font-size: 24rpx;
    font-weight: 700;
    line-height: 1;
}
.activity-container .c1w .g-e .akg .g-h {
    font-size: 26rpx;
    font-weight: 400;
}
.activity-container .c1w .g-e .ko {
    color: #fff;
    font-family: PingFangSC-Medium;
    font-size: 24rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 12rpx;
    margin-top: 36rpx;
}
.activity-container .c1w .g-e .g-i {
    align-items: center;
    background: rgba(0, 0, 0, 0.12);
    border-radius: 4rpx;
    color: #fff;
    display: flex;
    font-family: ktt-number;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    line-height: 1;
    width: 36rpx;
}
.activity-container .c1w .g-e .g-i.cdd {
    margin: 0 4rpx;
}
.activity-container .c1w .g-e .g-j {
    color: #fff;
    font-size: 24rpx;
    line-height: 1;
    margin: 0;
    text-align: center;
    width: 14rpx;
}
.activity-container .c1w .g-e .kp {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
}
.activity-container .c16 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5ed6.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 96rpx;
    opacity: 0;
    position: absolute;
    right: 12rpx;
    top: -138rpx;
    transform: translateY(96rpx);
    transition: transform 0.8s ease, opacity 0.6s ease;
    width: 96rpx;
    will-change: transform, opacity;
    z-index: 2;
}
.activity-container .c16.h4 {
    opacity: 1;
    top: -158rpx;
    transform: translateY(0);
}
.activity-container .g-k {
    z-index: 10000;
}
.activity-container .__footer-bar {
    background: #fff;
    position: relative;
}
.activity-container .__footer-bar .aw_ {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.activity-container .__footer-bar .aw_ .btn {
    align-items: center;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.activity-container .__footer-bar .aw_ .btn.aw- {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.activity-container .__footer-bar .aw_ .btn.axa {
    background: rgba(var(--theme-color-green-a), var(--theme-color-green-b), var(--theme-color-green-c), 0.5);
}
.activity-container .__footer-bar .aw_ .btn.axb {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
    margin-right: 24rpx;
}
.activity-container .__footer-bar .aw_ .g-l {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-direction: column;
    font-size: 24rpx;
    line-height: 1;
    margin-right: 24rpx;
    width: 64rpx;
}
.activity-container .__footer-bar .aw_ .g-l .g-m {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/671a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 52rpx;
    margin-bottom: 4rpx;
    width: 52rpx;
}
.ejc {
    left: 0rpx;
    position: fixed;
    right: 0;
    z-index: 105;
}
.ejc .ejd {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 72rpx;
    justify-content: space-around;
    position: relative;
}
.ejc .ejd::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 1px;
    left: 0;
    position: absolute;
    right: 0;
}
.ejc .ejd .av8 {
    flex-grow: 1;
    height: 100%;
}
.ejc .ejd .eje {
    height: 100%;
    text-align: center;
}
.ejc .ejd .eje.ejf {
    min-width: 120rpx;
}
.ejc .ejd .tab-item {
    align-items: center;
    color: #58595b;
    display: inline-flex;
    font-size: 30rpx;
    height: 100%;
    justify-content: center;
    line-height: 32rpx;
    position: relative;
}
.ejc .ejd .tab-item.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.ejc .ejd .tab-item.lz::after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 2px;
    left: 0;
    position: absolute;
    right: 0;
    width: 100%;
}
.ejc .ejd .tab-item:last-child {
    margin-right: 0;
}
.c15 {
    background-color: rgba(0, 0, 0, 0.8);
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    transition: all 0.2s ease-in-out;
    width: 100vw;
    z-index: 9999;
}
.cate-name {
    background: #fff;
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    height: 94rpx;
    line-height: 32rpx;
    padding-left: 30rpx;
    padding-top: 40rpx;
    position: -webkit-sticky;
    position: sticky;
    z-index: 1;
}
.ao8 {
    background: #fff9e4;
    height: 70rpx;
    position: relative;
    width: 100%;
    z-index: 3;
}
.ao8 .ao9,
.ao8 .ao9 .g-n {
    height: 70rpx;
    width: 750rpx;
}
.ao8 .ao9 .g-n {
    --ktt-font-scale: 1;
    color: #ff6722;
    font-size: 26rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 10rpx 24rpx;
}
.ao8 .ao9 .g-n,
.ao8 .ao9 .g-n .bj5 {
    align-items: center;
    display: flex;
}
.ao8 .ao9 .g-n .bj5 .gr {
    max-width: 502rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ao8 .ao9 .g-n .bj5 .gp {
    height: 34rpx;
    margin-right: 8rpx;
    width: 34rpx;
}
.ao8 .ao9 .g-n .fn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 26rpx;
    font-weight: 400;
    height: 50rpx;
    justify-content: center;
    line-height: 26rpx;
    width: 110rpx;
}
.av2 {
    background-color: #fff;
    padding-bottom: 108rpx;
}
.av2 .aw2 .arz {
    height: calc(80vh - 220rpx - constant(safe-area-inset-bottom));
    height: calc(80vh - 220rpx - env(safe-area-inset-bottom));
    position: relative;
}
.av2 .aw2 .arz.s3 {
    margin-bottom: 60rpx;
}
.av2 .aw2 .abd .awk {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 0 32rpx;
}
.av2 .aw2 .abd .g-o {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    justify-content: space-between;
    padding: 40rpx 32rpx 0rpx;
}
.av2 .aw2 .abd .g-o .g-p .g-q {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ec49.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-left: 4rpx;
    width: 36rpx;
}
.av2 .aw2 .abd .g-o .g-p {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
}
.es3 {
    background-color: #fff;
    height: 644rpx;
    position: relative;
}
.es3 .dp0 {
    align-items: center;
    box-shadow: 0 1px 0 0 rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 28rpx;
    height: 112rpx;
    padding-left: 32rpx;
}
.es3 .g3 {
    border-radius: 8rpx;
    display: block;
    height: 56rpx;
    margin-left: 24rpx;
    margin-right: 16rpx;
    width: 56rpx;
}
.es3 .d30 {
    bottom: 0;
    left: 0;
    padding: 24rpx 24rpx 0;
    position: absolute;
    right: 0;
}
.es3 .d30 .uo {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.g-r {
    height: 196rpx;
}
.__transparent {
    background: transparent;
}
.__white-bg {
    background: hsla(0, 0%, 100%, 0.98) !important;
}
.ejj {
    background-color: #fff;
    display: flex;
}
.g-s {
    width: 160rpx;
    z-index: 1;
}
.ejk {
    width: 100%;
}
.g-t {
    width: calc(100vw - 160rpx);
}
.aw8 {
    background-size: 100%auto;
    width: 100%;
}
.aw9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e74c.png.slim.png');
}
.g-u {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9b19.png.slim.png');
}
.observer {
    height: 1px;
}
.eh1 {
    margin-top: 24rpx;
}
.bit {
    margin-bottom: 24rpx;
}
.ejr {
    align-items: center;
    display: flex;
}
.ejr .ejs {
    border-radius: 8rpx;
    height: 48rpx;
    margin-right: 10rpx;
    width: 48rpx;
}
.ejr .a9l {
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    max-width: 300rpx;
    overflow: hidden;
    text-overflow: ellipsis;
}
.ejr text {
    color: #151516;
    font-size: 30rpx;
}
.ejr {
    margin-left: 32rpx;
}
@import '@/pages/c/a/a.css';
</style>
