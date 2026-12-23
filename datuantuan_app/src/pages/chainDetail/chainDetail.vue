<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="footerFixed" v-if="false">
            <v
                @tap.native.stop.prevent.capture="parseEventDynamicCode($event, widgetNumber < 2 ? '' : 'toggleStorageIcon')"
                :class="widgetNumber < 2 ? 'bf_' : 'bgb'"
                v-if="showFixedWidgetEntry && subActivityType !== SUB_ACTIVITY_TYPE.ACG_GOODS"
            >
                <v @tap.native="parseEventDynamicCode($event, widgetNumber < 0 ? 'toggleStorageIcon' : '')">
                    <v :class="'bi6 bi7 ' + (widgetNumber < 0 ? 'bf-' : 'bga')" v-if="fixedIconInfo.highPotentialUser">
                        <e useNew log="9196816">
                            <v @tap.native="acV" class="biv biy"></v>
                        </e>
                    </v>
                    <v :class="'bi6 ' + (widgetNumber < 0 ? 'bf-' : 'bga')" v-if="fixedIconInfo.helpSellEntry">
                        <v @tap.native="acr" :class="'biv ' + (managerHasHelpSell ? 'bix' : 'biw')"></v>
                    </v>
                    <v :class="'bi4 ' + (widgetNumber < 0 ? 'bf-' : 'bga')" v-if="!$isGroupAdmin && wheelId">
                        <fd @fixedIconShow="fixedIconShow" :collectionActivityNo="collectionActivityNo" externalClass="bi0" :wheelId="wheelId"></fd>
                    </v>
                    <v
                        :class="'bi3 ' + (widgetNumber < 0 ? 'bf-' : 'bga') + ' ' + (fixedIconInfo.liveShow ? '' : 'bi2')"
                        v-if="!$isGroupAdmin && collectionActivityNo && status !== ActivityStatus.PREVIEW"
                    >
                        <ff
                            @fixedIconShow="fixedIconShow($event, { tagId: 'boradCast' })"
                            :canTransform="canTransform"
                            :collectionActivityNo="collectionActivityNo"
                            :cover="goodsInfoWithSkuVoList[0].goodsCover || goodsInfoWithSkuVoList[0].picUrlList[0] || userInfo.avatar"
                            externalClass="bi1"
                            id="boradCast"
                            :informType="informType"
                            :title="liveRoomTitle"
                            :userInfo="userInfo"
                        ></ff>
                    </v>
                    <v :class="'bi5 ' + (widgetNumber < 0 ? 'bf-' : 'bga')" v-if="fixedIconInfo.assistFreeOrderEntry">
                        <v @tap.native="acZ" class="biz"></v>
                    </v>
                </v>
            </v>
        </block>
        <r style="display: contents">
            <v class="tt" v-if="activityInfoLoadError">
                <er></er>
                <bw hintText="页面加载失败，请刷新" type="network">
                    <v @tap.native="handleReloadPage" class="aqf">刷新</v>
                </bw>
            </v>
            <ez :collectionActivityNo="rawActivityNo" v-else-if="isFromFriendCircle"></ez>
            <v :style="style.attachCssVars({ isAcgTheme: subActivityType === 9, kttFontScale: kttFontScale })" v-else>
                <v @transitionend.native="hideSkeletonImg" :class="'bd1 ' + (isFinishLoading ? 't6' : '') + ' ' + (showSkeletonImg ? '' : 'os')">
                    <!-- parse <include src="../b/j/a.wxml"></include> -->
                    <block>
                        <block v-if="skeletonStyle === 1">
                            <v :class="'bd2 ' + (groupHeadBackgroundNewVersion ? 's3' : '')"></v>
                            <v class="bd3">
                                <v class="bd5">
                                    <v class="bd6">
                                        <v class="bd7">
                                            <v class="bd8">
                                                <v class="bd9"></v>
                                                <v class="bd_">
                                                    <v class="alw bd4"></v>
                                                    <v class="bd- bd4"></v>
                                                </v>
                                            </v>
                                            <v class="bea">
                                                <v class="btn"></v>
                                                <v class="btn beb"></v>
                                            </v>
                                        </v>
                                        <v class="gi">
                                            <v class="a02 bd4" v-for="(item, index) in [1, 1, 1, 1]" :key="index"></v>
                                        </v>
                                        <v class="bec">
                                            <v class="bed bd4" v-for="(item, index) in [1, 1]" :key="index"></v>
                                        </v>
                                    </v>
                                </v>
                                <v class="bee">
                                    <v class="ek">
                                        <v class="bd4"></v>
                                        <v class="bef bd4"></v>
                                    </v>
                                    <v class="beg"></v>
                                    <v class="beh bd4"></v>
                                    <v class="bei"></v>
                                </v>
                            </v>
                        </block>
                        <block v-else-if="skeletonStyle === 2">
                            <v class="bek">
                                <v class="bel">
                                    <v class="alu">
                                        <v class="bem">
                                            <v class="bd9 bej"></v>
                                            <v class="alw bej"></v>
                                        </v>
                                        <v class="ben">
                                            <v class="btn"></v>
                                            <v class="btn beb"></v>
                                        </v>
                                    </v>
                                    <v class="ah-">
                                        <v class="beo bej"></v>
                                        <v class="bep">
                                            <v class="beq bej" v-for="(item, index) in [1, 1, 1, 1]" :key="index"></v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                            <v class="bes">
                                <v class="bet ber"></v>
                                <v class="beu ber"></v>
                                <v class="bev"></v>
                                <v class="bew ber"></v>
                                <v class="bei"></v>
                            </v>
                        </block>
                    </block>
                </v>
                <v @touchend.native="$onPageViewTouchEnd" :class="'customer-bg-container ' + (groupHeadBackgroundNewVersion ? 's3' : '')" v-if="isFinishLoading">
                    <er
                        enableScrollTop
                        hiddenBorder
                        showHeaderNavigationCapsule
                        useBottomHomeTip
                        @enlargeFontScale="enlargeFontScale"
                        @goToChat="goToChat"
                        @resetFontScale="resetFontScale"
                        @showHeaderChange="handleHeaderShowChange"
                        customeIndex="120"
                        :headerNavigationCapsuleData="headerNavigation.getData(organizer)"
                        :showHeader="false"
                        :showHomeTip="false"
                    >
                        <v class="bdu bd0" :style="'padding-right: ' + (menuRightRpx + 16) + 'rpx;'">
                            <v @tap.native="jC" :class="isBookmarked ? 'bdw' : 'bdv'"></v>
                            <block v-if="!(showXCMaterialIcon && organizer.isEnterpriseTagUser)">
                                <v @tap.native="abQ" class="bdy" v-if="areaFoodRisk"></v>
                                <v @tap.native="abD" class="bdx" v-else></v>
                            </block>
                            <v @tap.native="abQ" class="bdz" v-if="areaFoodRisk"></v>
                            <v @tap.native="d1" class="b-" v-else-if="needShowGroupGuide"></v>
                            <button @tap="acD" class="b-" data-share-position="topshare" :data-type="chainDetailTopShare" openType="share" v-else></button>
                        </v>
                    </er>
                    <block v-if="(isSelf || isAdmin) && wxOpenGid && hasWxGroupAuth">
                        <v @touchmove.native.stop.prevent="acH" class="bho" v-if="!hasShownGroupChatDataHint">
                            <v @tap.native="acG" class="bht">
                                <g externalClass="bhu" src="https://promotion.pddpic.com/promo/ktt/wx/1135.png.slim.png"></g>
                                <v>
                                    <e useNew log="7812949">查看本群数据</e>
                                </v>
                            </v>
                            <v class="bhp">
                                <g externalClass="bhq" src="https://promotion.pddpic.com/promo/ktt/wx/c399.png.slim.png"></g>
                                <v class="bhr">点击可查看本群数据</v>
                                <v @tap.native="acI" class="bhs">知道了</v>
                            </v>
                        </v>
                        <v v-else>
                            <v @tap.native="acG" class="bht">
                                <g externalClass="bhu" src="https://promotion.pddpic.com/promo/ktt/wx/1135.png.slim.png"></g>
                                <v>
                                    <e useNew log="7812949">查看本群数据</e>
                                </v>
                            </v>
                        </v>
                    </block>
                    <ep
                        :activityTopBgUrl="activityTopBgUrl"
                        :groupHeadBackgroundList="groupHeadBackgroundList"
                        :groupHeadBackgroundNewVersion="groupHeadBackgroundNewVersion"
                        :isBrand="organizer.isEnterpriseTagUser"
                        :isOfficialAccount="organizer.isOfficialShowUser || organizer.isEnterpriseTagUser"
                    ></ep>
                </v>
                <v class="be4" v-if="isFinishLoading">
                    <eo
                        hiddenTopShare
                        isB
                        showMmpMoments
                        @goToXCMaterial="ab8($event, { tagId: 'top-share' })"
                        :collectionActivityNo="collectionActivityNo"
                        :curActBindMoments="curActBindMoments"
                        id="top-share"
                        :shareParams="shareParams"
                        :shareTrackingInfo="topShareBlockShareTrackingInfo"
                    ></eo>
                </v>
                <v @touchend.native="$onPageViewTouchEnd" class="gk" v-if="isFinishLoading">
                    <e8
                        canShare
                        isB
                        showXCMaterialIcon
                        :activityTopBgUrl="activityTopBgUrl"
                        @goToChat="goToChat"
                        @handleShowPoster="topShareCreatePoster"
                        :chatRedPointValue="allUnReadCount"
                        :collectionActivityNo="collectionActivityNo"
                        :isForward="!$isGroupAdmin"
                        :noChat="$isGroupAdmin"
                        :organizer="organizer"
                        v-if="organizer.isOfficialShowUser"
                    ></e8>
                    <block v-else-if="organizer.isEnterpriseTagUser">
                        <ew
                            canShare
                            isAdmin
                            isB
                            showXCMaterialIcon
                            @goToChat="goToChat"
                            @handleGoMyMemberCard="handleGoMyMemberCard"
                            @handleGoToPointMall="handleGoToPointMall"
                            @handleShowPoster="topShareCreatePoster"
                            :chatRedPointValue="allUnReadCount"
                            :collectionActivityNo="collectionActivityNo"
                            :followerCount="followerCount"
                            :hidePositiveInfo="hidePositiveInfo"
                            :isFollow="isFollowing"
                            :isForward="!$isGroupAdmin"
                            :isGroupAdmin="$isGroupAdmin"
                            :isHelpSell="hasRelation"
                            :markExtInfo="organizer.markExtInfo"
                            :organizer="organizer"
                            :ownerFansNum="ownerFansNum"
                            :ownerHisOrderNum="ownerHisOrderNum"
                            :participateCount="participateCount"
                            :pointMallEntryInfo="pointMallEntryInfo"
                            :userNo="organizer.userNo"
                            :vipEntryInfo="vipEntryInfo"
                        ></ew>
                        <v class="bez">
                            <v class="be0">
                                <cs
                                    isBrandHeader
                                    :collectionActivityNo="collectionActivityNo"
                                    externalClass="be3"
                                    guideContainerStyle="padding: 14rpx 0rpx 14rpx 4rpx; border-radius: 8rpx;"
                                    publicBg="be2"
                                    :publicNumber="ACTION_PROP.CHAIN_DETAIL"
                                    :userNo="organizer.userNo"
                                ></cs>
                            </v>
                        </v>
                    </block>
                    <ex
                        canShare
                        isAdmin
                        isB
                        showXCMaterialIcon
                        @goToChat="goToChat"
                        @handleGoMyMemberCard="handleGoMyMemberCard"
                        @handleGoToPointMall="handleGoToPointMall"
                        @handleShowPoster="topShareCreatePoster"
                        :chatRedPointValue="allUnReadCount"
                        :collectionActivityNo="collectionActivityNo"
                        :dualElevenRecord="dualElevenRecord"
                        :followerCount="followerCount"
                        :followerCountText="followerCountText"
                        :hidePositiveInfo="hidePositiveInfo"
                        :isFollow="isFollowing"
                        :isForward="!$isGroupAdmin"
                        :isGroupAdmin="$isGroupAdmin"
                        :isHelpSell="hasRelation"
                        :markExtInfo="organizer.markExtInfo"
                        :organizer="organizer"
                        :ownerFansNum="ownerFansNum"
                        :ownerHisOrderNum="ownerHisOrderNum"
                        :participateCount="participateCount"
                        :pointMallEntryInfo="pointMallEntryInfo"
                        :roomId="roomId"
                        :showHelpSellBtn="helpSellCopyActivity.recommendCommissionRate"
                        :showHelpSellIntroduce="!(hidePositiveInfo || $isGroupAdmin) && isSelf && isHelpSellActivity && showHellpSellIntro"
                        :userNo="organizer.userNo"
                        :vipEntryInfo="vipEntryInfo"
                        v-else
                    ></ex>
                    <v class="bgx" v-if="subActivityType === SUB_ACTIVITY_TYPE.COMMUNITY_PUBLIC">
                        <fa :collectionActivityNo="collectionActivityNo" :collectionSiteList="collectionSiteList" :supportExpress="supportExpress"></fa>
                    </v>
                    <eq
                        isB
                        isFollow
                        :activityType="activityType"
                        :allowCopy="allowCopy"
                        :authGoodsStock="false"
                        @activityStart="abp($event, { tagId: 'activity-detail' })"
                        @activityStop="handleActivityStop($event, { tagId: 'activity-detail' })"
                        @change="onGoodsListChange($event, { tagId: 'activity-detail' })"
                        @handleRecover="recoverActivity($event, { tagId: 'activity-detail' })"
                        @onAssistStart="jE($event, { tagId: 'activity-detail' })"
                        @onGoodsReload="handleGoodsReload($event, { tagId: 'activity-detail' })"
                        @onRedeemReward="jD($event, { tagId: 'activity-detail' })"
                        @onShare="mC($event, { tagId: 'activity-detail' })"
                        @onShowFirstCouponRecord="acy($event, { tagId: 'activity-detail' })"
                        @onShowRedpacketRecord="acz($event, { tagId: 'activity-detail' })"
                        @refreshFormatMomentsInfoList="refreshFormatMomentsInfoList($event, { tagId: 'activity-detail' })"
                        @restartHelpSell="ab3($event, { tagId: 'activity-detail' })"
                        @submit="acb($event, { tagId: 'activity-detail' })"
                        @subscirbeStartNoteSuccess="abo($event, { tagId: 'activity-detail' })"
                        @toggleStorageIcon="toggleStorageIcon($event, { tagId: 'activity-detail' })"
                        :bubbleList="bubbleList"
                        :canComment="canComment"
                        :canCommentRole="canCommentRole"
                        :canMultiSkuLeapToOrder="canMultiSkuLeapToOrder"
                        :commentSettingType="commentSettingType"
                        :commissionAmountForB="commissionAmountForB"
                        :createTime="createTime"
                        :disableDefaultSpec="disableDefaultSpec"
                        :discountInfoList="discountInfoList"
                        :dragonTigerSn="dragonTigerSn"
                        :effectPromiseInfo="effectPromiseInfo"
                        :endTime="endTime"
                        :expressList="expressList"
                        :featuredMaterialList="featuredMaterialList"
                        :firstPageOfTopGoods="firstPageOfTopGoods"
                        :followShowType="followShowType"
                        :goodsLimitBuyNum="goodsLimitBuyNum"
                        :goodsLoadError="goodsLoadError"
                        :goodsLoading="goodsLoading"
                        :groupHelpSellAward="groupHelpSellAward"
                        :hasFooterTip="activityType === allActivityType.SUPPLY_CHAIN && needReplenish"
                        :helpSellCopyActivity="helpSellToB"
                        :helpSellRewardInfo="helpSellRewardInfo"
                        :hidePositiveInfo="hidePositiveInfot"
                        id="activity-detail"
                        :isAdmin="isAdmin"
                        :isCopy="isCopy"
                        :isGroupAdmin="$isGroupAdmin"
                        :isHelpSellActivity="isHelpSellActivity"
                        :isHelpSellGroup="showOperateBefore"
                        :isSelf="isSelf"
                        :isSetMentionCommision="isSetMentionCommision"
                        :isShare="isShare"
                        :isShow="isShow"
                        :isSubscribed="isSubscribed"
                        :mallCouponEventInfo="mallCouponEventInfo"
                        :minPrice="minPrice"
                        :needsCheckMinPrice="needsCheckMinPrice"
                        :newParentMoments="newParentMoments"
                        :orderChainListLoaded="chainListActive"
                        :organizer="organizer"
                        :parentGroupMomentsList="parentGroupMomentsList"
                        :query="query"
                        :quickPayCheckoutInfo="quickPayCheckoutInfo"
                        :redPacketInfo="groupRedPacketNumInfo"
                        :saleShowType="saleShowType"
                        :selfPickCommissionAmountRange="selfPickCommissionAmountRange"
                        :selfPickCommissionType="selfPickCommissionType"
                        :selfRankingInfo="selfRankingInfo"
                        :serverTime="serverTime"
                        :showCommentOrder="showCommentOrder"
                        :showCommissionPrice="viewSupplyCom"
                        :showFixedIconMask="widgetNumber < 0"
                        :startTime="startTime"
                        :status="status"
                        :storeList="storeList"
                        :storeNum="storeNum"
                        :subActivityType="subActivityType"
                        :submitButtonText="submitButtonText"
                        :subscribedNum="subscribedNum"
                        :title="'个人主页'"
                        :totalGoodsCnt="totalGoodsCnt"
                        :viewHelpsellbonus="viewSupplyCom"
                    >
                        <v slot="footer-top">
                            <!-- parse <template is="footerFixed" :data="assistInfo:assistInfo,wheelId:wheelId,collectionActivityNo:collectionActivityNo,$isGroupAdmin:$isGroupAdmin,status:status,ActivityStatus:ActivityStatus,widgetNumber:widgetNumber,fixedIconInfo:fixedIconInfo,managerHasHelpSell:managerHasHelpSell,showManagerHelpSellEntry:showManagerHelpSellEntry,$gray:$gray,liveRoomTitle:liveRoomTitle,shareMarketingSn:shareMarketingSn,userInfo:userInfo,informType:informType,showFixedEntry:showFixedWidgetEntry&&subActivityType!==SUB_ACTIVITY_TYPE.ACG_GOODS"></template> -->
                            <block name="footerFixed">
                                <v
                                    @tap.native.stop.prevent.capture="parseEventDynamicCode($event, widgetNumber < 2 ? '' : 'toggleStorageIcon')"
                                    :class="widgetNumber < 2 ? 'bf_' : 'bgb'"
                                    v-if="showFixedWidgetEntry && subActivityType !== SUB_ACTIVITY_TYPE.ACG_GOODS"
                                >
                                    <v @tap.native="parseEventDynamicCode($event, widgetNumber < 0 ? 'toggleStorageIcon' : '')">
                                        <v :class="'bi6 bi7 ' + (widgetNumber < 0 ? 'bf-' : 'bga')" v-if="fixedIconInfo.highPotentialUser">
                                            <e useNew log="9196816">
                                                <v @tap.native="acV" class="biv biy"></v>
                                            </e>
                                        </v>
                                        <v :class="'bi6 ' + (widgetNumber < 0 ? 'bf-' : 'bga')" v-if="fixedIconInfo.helpSellEntry">
                                            <v @tap.native="acr" :class="'biv ' + (managerHasHelpSell ? 'bix' : 'biw')"></v>
                                        </v>
                                        <v :class="'bi4 ' + (widgetNumber < 0 ? 'bf-' : 'bga')" v-if="!$isGroupAdmin && wheelId">
                                            <fd @fixedIconShow="fixedIconShow" :collectionActivityNo="collectionActivityNo" externalClass="bi0" :wheelId="wheelId"></fd>
                                        </v>
                                        <v
                                            :class="'bi3 ' + (widgetNumber < 0 ? 'bf-' : 'bga') + ' ' + (fixedIconInfo.liveShow ? '' : 'bi2')"
                                            v-if="!$isGroupAdmin && collectionActivityNo && status !== ActivityStatus.PREVIEW"
                                        >
                                            <ff
                                                @fixedIconShow="fixedIconShow($event, { tagId: 'boradCast' })"
                                                :canTransform="canTransform"
                                                :collectionActivityNo="collectionActivityNo"
                                                :cover="goodsInfoWithSkuVoList[0].goodsCover || goodsInfoWithSkuVoList[0].picUrlList[0] || userInfo.avatar"
                                                externalClass="bi1"
                                                id="boradCast"
                                                :informType="informType"
                                                :title="liveRoomTitle"
                                                :userInfo="userInfo"
                                            ></ff>
                                        </v>
                                        <v :class="'bi5 ' + (widgetNumber < 0 ? 'bf-' : 'bga')" v-if="fixedIconInfo.assistFreeOrderEntry">
                                            <v @tap.native="acZ" class="biz"></v>
                                        </v>
                                    </v>
                                </v>
                            </block>
                        </v>
                        <v slot="footer-bottom">
                            <v
                                :class="
                                    'ha ' +
                                    (!$isGroupAdmin && isHelpSellActivity ? 'biq' : '') +
                                    ' ' +
                                    (status === ActivityStatus.PREVIEW ? 'bh1' : '') +
                                    ' ' +
                                    (subActivityType === 9 ? 'gc' : '')
                                "
                            >
                                <v class="bh2" v-if="!$isGroupAdmin && activityType === allActivityType.SUPPLY_CHAIN && needReplenish">
                                    <v class="b2s">您有商品尚未进货</v>
                                    <v @tap.native="acl" class="bh3">去进货</v>
                                </v>
                                <block v-if="status === ActivityStatus.PREVIEW">
                                    <v @tap.native="acm" class="bh5 bim">返回修改</v>
                                    <v @tap.native="acn" class="bh5 bin">发布开团</v>
                                </block>
                                <block v-else>
                                    <v class="bh5 bh6">
                                        <v @tap.native="orderManage" class="bfs">
                                            <g
                                                externalClass="bft"
                                                :src="
                                                    isAcgTheme
                                                        ? 'https://promotion.pddpic.com/promo/ktt/wx/6fdb.png.slim.png'
                                                        : 'https://promotion.pddpic.com/promo/ktt/wx/b870.png.slim.png'
                                                "
                                            ></g>
                                            <v class="bfu">订单管理</v>
                                            <v class="bif" v-if="showToRefundFlag">待退款</v>
                                        </v>
                                    </v>
                                    <v :class="'bh5 ' + (!$isGroupAdmin && isHelpSellActivity ? '' : 'bh7')">
                                        <v @tap.native="showOperatePanel" class="bfs bh7">
                                            <v class="bia">
                                                <g
                                                    externalClass="bib"
                                                    :src="
                                                        isAcgTheme
                                                            ? 'https://promotion.pddpic.com/promo/ktt/wx/8f47.png.slim.png'
                                                            : 'https://promotion.pddpic.com/promo/ktt/wx/0a3d.png.slim.png'
                                                    "
                                                ></g>
                                                <b4 dot externalClass="bic" v-if="activityManageNewFeatureTips"></b4>
                                            </v>
                                            <v class="bfu">团管理</v>
                                        </v>
                                    </v>
                                    <v class="bh5 bh8" v-if="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS">
                                        <v @tap.native="handleAcgSchedule" class="bfs">
                                            <g
                                                externalClass="bh_"
                                                :src="
                                                    isAcgTheme
                                                        ? 'https://promotion.pddpic.com/promo/ktt/wx/d241.png.slim.png'
                                                        : 'https://promotion.pddpic.com/promo/ktt/wx/71fc.png.slim.png'
                                                "
                                            ></g>
                                            <v class="bfu">排表</v>
                                        </v>
                                    </v>
                                    <v @tap.native="incomeStatistic" class="bh5 bh8" v-else>
                                        <v class="bfs">
                                            <v class="bid">
                                                <v :class="'price-list ' + (actualIncomeListAnimation ? 'a8q' : '')">
                                                    <v class="ep" v-for="(item, index) in actualIncomeList" :key="index">
                                                        <block v-if="viewGroupbalance">
                                                            <text class="bfw">¥</text>
                                                            <text class="g5">{{ price.formateNum(item, 10000, 1) }}</text>
                                                            <text class="bfw">{{ item % 1000 > 0 && item - 0 >= 10000 ? '万+' : item - 0 >= 10000 ? '万' : '' }}</text>
                                                        </block>

                                                        <text class="g5" v-else>*</text>
                                                    </v>
                                                </v>
                                            </v>
                                            <v class="big">
                                                <v :class="'uv-list ' + (uvListAnimation ? 'bih' : '')">
                                                    <v class="bfu bfv" v-for="(item, index) in uvList" :key="index">
                                                        {{ item - 0 >= 10000 ? price.formateNum(item, 10000, 1) + '万' : item }}人来过
                                                    </v>
                                                </v>
                                            </v>
                                        </v>
                                        <v class="bio" v-if="!$isGroupAdmin && freqShowStore[FREQUENCY_SHOW_KEY.userDataHint].show">
                                            <text>流量分析</text>
                                            <e @onImpr="acv"></e>
                                        </v>
                                    </v>
                                    <v class="bh5" v-if="!$isGroupAdmin && isHelpSellActivity">
                                        <e useNew @onImpr="acL">
                                            <v @tap.native="ab5" class="bfs ac9">
                                                <v class="bh-"></v>
                                                <v class="bfu">邀请帮卖</v>
                                            </v>
                                        </e>
                                    </v>
                                    <v class="bh5 bje">
                                        <v class="bhj" v-if="showShareTips">
                                            <g externalClass="j-" src="https://promotion.pddpic.com/promo/ktt/wx/a140.png.slim.png"></g>
                                            <text>{{ hotSaleOrderTip }}</text>
                                            <g externalClass="bhk" src="https://promotion.pddpic.com/promo/ktt/wx/d06e.png.slim.png"></g>
                                            <g @tap.native="abO" externalClass="g0" src="https://promotion.pddpic.com/promo/ktt/wx/4cdc.png.slim.png"></g>
                                        </v>
                                        <v
                                            @tap.native="abm($event, { sharePosition: SHARE_POSITION.ACTIVITY_DETAIL_BOTTOM })"
                                            class="bfx bir"
                                            :data-share-position="SHARE_POSITION.ACTIVITY_DETAIL_BOTTOM"
                                        >
                                            <v class="bfy"></v>
                                            <v class="bfu">分享</v>
                                        </v>
                                    </v>
                                </block>
                            </v>
                        </v>
                    </eq>
                    <v class="bhl"></v>
                    <fe
                        @cancel="cancel"
                        @chooseChange="onChooseChange"
                        :disabledMap="groupOptDisabledMap"
                        :haveBefore="showOperateBefore"
                        :options="operateList"
                        :show="chooseMaskVisible"
                    >
                        <v
                            @tap.native="onGotoSupplyTap($event, { type: contactSupplyLeaderText })"
                            class="a_7"
                            :data-type="contactSupplyLeaderText"
                            slot="before"
                            v-if="showOperateBefore"
                        >
                            <text class="a6j">{{ contactSupplyLeaderText }}</text>
                            <v class="a_8">
                                <g externalClass="a_9" :src="supplyInfo.supplyAvatar"></g>
                                <v class="j2">
                                    {{ supplyInfo.supplyUserName }}
                                    <text v-if="supplyInfo.remark">({{ supplyInfo.remark }})</text>
                                </v>
                            </v>
                        </v>
                    </fe>
                    <eu
                        wordPassword
                        useWxShareImageMenu
                        supportPreview
                        showMmpMoments
                        showActivityMaterial
                        canShowShortLink
                        externalLink
                        :acgPosterShare="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS"
                        @addRefreshMaterial="addMaterialShowcallback"
                        @close="cancel"
                        @onCustomMessageShare="acR"
                        @onGo2Material="acP"
                        @onShareMultiCard="acY"
                        @sharePosterbtnAction="sharePosterbtnAction"
                        :collectionActivityNo="collectionActivityNo"
                        :customMessageShare="needShowGroupGuide"
                        :organizer="organizer"
                        :preLoad="false"
                        :relateInfo="shareRelateInfo"
                        :relatedMmpMoments="relatedMmpMoments"
                        :shareParams="shareParams"
                        :shareSaveImgSize="shareSaveImgSize"
                        :shareTrackingInfo="sharePanelShareTrackingInfo"
                        :sharedUserNo="organizer.userNo"
                        :show="chooseShareVisible"
                        :showAddFansPoster="showAddFansPoster || newShowAddFansPoster"
                        :supplyInfo="supplyInfo"
                        type="multiShareTemplate"
                    ></eu>
                    <eu
                        canShowShortLink
                        externalLink
                        showMmpMoments
                        @close="u"
                        @onCustomMessageShare="d1"
                        :customMessageShare="needShowGroupGuide"
                        :noTimeline="$shareConfig.noTimeline"
                        :preLoad="false"
                        :shareParams="$shareInfoPosterMap[$shareConfig.type]"
                        :show="$shareConfig.show"
                        :type="$shareConfig.type"
                    ></eu>
                </v>
                <eu
                    canShowShortLink
                    directWxShareImage
                    externalLink
                    useWxShareImageMenu
                    wordPassword
                    :acgPosterShare="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS"
                    @close="closeSharePanel"
                    @onCustomMessageShare="d1"
                    :customMessageShare="needShowGroupGuide"
                    :shareParams="shareConfig"
                    :shareTrackingInfo="sharePanelGoodsTrackingInfo"
                    :sharedUserNo="organizer.userNo"
                    :show="showShare"
                    v-if="isFinishLoading"
                ></eu>
                <an id="_wxModal"></an>
            </v>
            <fc
                :activityNo="collectionActivityNo"
                @close="ab0"
                @showShareMoments="acC"
                :isExperSuccess="isExperSuccess"
                :isReOpen="isReOpen"
                :maxActivitySubsidyAmount="maxActivitySubsidyAmount"
                :menuShareInfo="menuShareInfo"
                :shareGoodsInfo="shareGoodsInfo"
                :showTransMomentsRemind="showTransMomentsRemind"
                :subActivityType="subActivityType"
                :waitCopyMaterialNum="waitCopyMaterialNum"
                v-if="showShareDialog"
            ></fc>
            <fg @close="acA" @onShare="xj" :collectionActivityNo="collectionActivityNo" :couponType="couponType" :show="showCouponRecordPanel" v-if="isFinishLoading"></fg>
            <x isRestart @close="hideSubsideyStrategyDialog" @create="ab4" :subsidyInfo="subsideyStrategyInfo.info" v-if="showSubsidyStrategyDialog"></x>
            <e7 :activityNo="collectionActivityNo" @go2EditActivity="acT" :pageSn="pageSn" :serverTime="serverTime" v-if="collectionActivityNo"></e7>
            <!-- parse <include src="../../c/bd/a.wxml"></include> -->
            <block><fh @close="d3" @confirm="d2" :groupGuideShareInfo="groupGuideShareInfo" :type="guideType" v-if="showGroupGuideDialog"></fh></block>
            <ey
                isFollow
                :assistInfo="assistInfo"
                @onAssistClose="jF"
                @onAssistHelp="ah2"
                @onAssistHelpClose="ah1"
                @onAssistPopupClick="jJ"
                @onGuideClose="ah3"
                :organizer="organizer"
            ></ey>
            <cs
                notClose
                @closeDialog="closeSubscribeDialog"
                :collectionActivityNo="collectionActivityNo"
                :onShowRefresh="false"
                :publicNumber="operateActivityPublicNumber"
                :refresh="showSubscribeDialog"
                :userNo="organizer.userNo"
                v-if="showSubscribeDialog"
            ></cs>
            <fi @close="acE" :canCreateModifyGroup="canCreateModifyGroup" :supplyInfo="supplyInfo" v-if="!showShareDialog && showRecommendPanel && showRecPanelFromStorage"></fi>
            <c @close="acS" closeType="inner" v-if="!relatedMmpMoments && showAddMomentsDialog">
                <di @close="acS" :collectionActivityNo="collectionActivityNo" :organizer="organizer" :showBottomArea="false" :supplyInfo="supplyInfo" track="7446290"></di>
            </c>
            <c showClose @close="nvBackOrReloadToIndex" v-if="riskErrorMsg">
                <v class="bgs">
                    <v class="bgt">温馨提示</v>
                    <v class="bgv">
                        {{ riskErrorMsg }}，具体请查看
                        <text @tap="handleViewBanRule" class="ll">《快团团禁发商品和信息管理规范》</text>
                    </v>
                    <v @tap.native="forwardToArticle" class="bgw">被封禁的团如何处理退款>></v>
                </v>
            </c>
            <c @close="acO" :showClose="false" v-if="showShareMomentsGuide">
                <v class="fc">
                    <v class="xz">再分享些图片 促进团员下单</v>
                    <v @tap.native="acO" class="bq"></v>
                    <v @tap.native="acP" :class="'bi- __num-' + displayMementsResource.length">
                        <v class="uz" v-for="(item, index) in displayMementsResource" :key="index">
                            <g externalClass="bja" mode="aspectFill" :src="item.url"></g>

                            <v class="bjb"></v>
                        </v>
                    </v>
                    <v @tap.native="acP" class="bjc">
                        <e useNew log="7430461">去选择更多素材分享</e>
                    </v>
                </v>
            </c>
            <e_ @close="ak" @confirm="aj" :pointShareData="pointShareData" v-if="pointShareData.show"></e_>
            <en
                @close="Ck"
                @openRecommendHelpSellSharePanel="openRecommendHelpSellSharePanel"
                :owner="organizer"
                :recommendCommissionRate="recHelpSellRate"
                :show="recommendHelpSellDialogVisible"
                v-if="recommendHelpSellDialogVisible"
            ></en>
            <fj @close="ch" @showSubscribeGuide="showSubscribeGuide" v-if="showSupplyGroupSubscribeDialog"></fj>
            <d8
                @updateLockSubStatus="updateLockSubStatus($event, { tagId: 'subscribeGuide' })"
                :checkTemplate="newGoodsIds"
                :guideSrc="imgUtil.getCDNImgURL('wx/b51b')"
                id="subscribeGuide"
                :triggerSubscribe="triggerSubscribe"
                v-if="isFinishLoading"
            ></d8>
        </r>
    </view>
</template>

<script>
var e = require('../../@babel/runtime/w');
var t = require('../../@babel/runtime/a');
var i = require('../../c');
var a = require('../$/h');
var o = require('../c');
var s = require('../$/e3');
var r = require('../$/fh');
var n = require('../$/fq');
var c = require('../$/h3');
var l = require('../$/jj');
var h = require('../$/ax');
var u = require('../$/kx');
var p = require('../$/ay');
var d = require('../$/lj');
var m = require('../$/ba');
var y = require('../$/b');
var v = require('../$/l');
require('../../n/bh/a');
var _ = require('../$/b3');
var g = require('../$/k6');
var S = require('../$/ll');
var f = require('../$/j');
var T = require('../$/w');
var I = ['activity_card_participate_order', 'activity_card_six_pic', 'activity_card_one_pic'];
var A = I;
var C = ['activity_card_six_pic', 'activity_card_participate_selling'];
var b = (0, i.b$)({
    d: {},
    m: {
        multiScenePrepareShare: (0, i._)(function (e, t) {
            if (void 0 === t) {
                t = {};
            }
            var that = this;
            var o = that.collectionActivityNo || that.$query.collectionActivityNo || that.$query.collection_activity_no || t.activityNo;
            var { subActivityType: s } = that;
            var r = {
                shareScene: s === i.S.ACG_GOODS ? 119 : 57,
                collection_activity_no: o,
                share_position: c.S.ACTIVITY_DETAIL_BOTTOM,
                params: {
                    collection_activity_no: o
                },
                path: t.path || i.L.activity
            };
            if ('poster' === e) {
                var n = (0, i.k)(that, '$currentPage.pageProperties.page_sn') + '_sharepanel_poster';
                r.params._x_ref_share_src = n;
            }
            switch (e) {
                case 'card':
                    r = {
                        cardMsgFromServer: r
                    };
                    break;
                case 'poster':
                    r = {
                        posterMsgFromServer: r
                    };
                    break;
                case 'all':
                    r = {
                        posterMsgFromServer: r,
                        cardMsgFromServer: r
                    };
            }
            return that.$prepareShare(r, i.gn.multiShareTemplate);
        })
    }
});
var k = ['order', 'cancel'];
var w = {
    trackShareRouter: i.L.chainDetail,
    trackShareRouterPosition: 'menu',
    trackShareCardTime: 0
};
var L = {
    ACTIVITY_NOT_EXIST: 3,
    NOT_ADMIN: 35014
};
var P = {
    REQ_PARAM_ERROR: 40003,
    DELETE_BY_OTHER_ADMIN: 41004,
    CAPTAIN_FORBIDEND: 41005,
    B_CAPTAIN_FORBIDEND: 41009
};
var N = t(t(t({}, c.S.CHAIN_DETAIL_TOP_SHARE, I), c.S.CHAIN_DETAIL_MENU, A), c.S.CREATE_ACTIVITY_SUCCESS, I);
(0, i.f_)({
    behaviors: [
        o.f,
        (0, i.bI)({
            mapState: {
                userInfo: i.bL,
                msgboxChatInfo: i.hZ
            }
        }),
        i.k5,
        i.iG,
        o.a,
        y.a,
        i.c1,
        i.iY,
        o.s,
        i.cj,
        o.t,
        o.i,
        i.g8,
        v.h,
        o.b,
        b,
        a.e,
        f.a,
        i.iH,
        T.p,
        i.i$
    ],
    pageProperties: i.f3,
    initProperties: {
        $getBizSn() {
            return this.$query.collection_activity_no || '';
        },
        pageNumber: 1,
        redPageNum: 1,
        timelineQuery: {},
        isPublish: false,
        isRestart: false,
        imageTextVos: [],
        shareSaveImgList: [],
        pageNo: 1,
        params: {},
        goodsInfoWithSkuVoList: [],
        cancelOnSocketPush: null,
        activityComponent: null,
        latestTimer: null,
        scene: null,
        hasOpenShare: false,
        hasSavePreviewToastShown: false,
        shareGoodsImgs: {},
        query: {},
        isSyncSupplyGoods: false,
        topShareComponent: null,
        activityTabObserver: null,
        staticData: {
            timelineMaterialIdList: []
        },
        onLoadTime: 0
    },
    data: {
        ACTION_PROP: i.bJ,
        SHARE_POSITION: c.S,
        riskManagementArticle: '',
        menuShareInfo: {},
        videoEle: i.a1.videoEle,
        topShareBlockShareTrackingInfo: {
            subscribeGuide: i.a1.subscribeGuide,
            chat: i.a1.callServiceBtnEle,
            poster: i.a1.createPosterEle,
            share: i.a1.shareBtnEle,
            activityNo: ''
        },
        riskErrorMsg: '',
        SUB_ACTIVITY_TYPE: i.S,
        chainDetailTopShare: i.gn.chainDetailTopShare,
        wxActivityId: '',
        sharePanelShareTrackingInfo: {
            poster: i.a1.actionPosterBtnEle,
            share: i.a1.actionShareBtnEle,
            activityNo: ''
        },
        sharePanelGoodsTrackingInfo: {
            poster: i.a1.chainShareGoodPosterBtnEle,
            share: i.a1.chainShareGoodAppBtnEle,
            activityNo: ''
        },
        recommendHelpSellDialogVisible: false,
        ActivityStatus: i.M,
        organizer: {},
        originUserNo: '',
        isSelf: true,
        isAdmin: false,
        goods: {},
        guideType: i.gn.chainDetailTopShare,
        logisticsListVisible: false,
        orderList: [],
        allUnReadCount: 0,
        shareText: '',
        imageUrl: '',
        trackShareStatus: 'failure',
        isFinishLoading: false,
        query: {},
        supplyGoodsConfig: {
            commissionRateMin: 0,
            commissionRateMax: 0
        },
        showSendExpressNoteDialog: false,
        tapIndex: k[0],
        tapBar: k,
        orderOrCancel: {
            order: {
                list: [],
                hasMore: true
            },
            cancel: {
                list: [],
                hasMore: true
            }
        },
        submitButtonText: '跟团购买',
        showRefundDialog: false,
        followerCountText: '',
        followerCount: 0,
        informType: i.gU.INFORM_ALL,
        popUps: false,
        canReceiveCoupon: false,
        hasValidCoupon: false,
        couponInfo: {},
        maxCouponAmount: '',
        notifyOrderSnList: [],
        pickupTime: {
            isCustomTime: false,
            title: '随时提货',
            value: '随时提货'
        },
        isFromFriendCircle: false,
        orderUserList: [],
        hasMore: true,
        remarkOrderId: null,
        rawActivityNo: '',
        showShareDialog: false,
        shareGoodsInfo: {},
        allActivityType: i.cm,
        pageViewCount: 0,
        participateCount: 0,
        endTime: 0,
        startTime: 0,
        isSubscribed: false,
        serverTime: 0,
        collectionActivityNo: '',
        showShare: false,
        shareConfig: {
            shareScene: 8,
            shareType: i.ef.TIMELINE,
            collectionActivityNo: ''
        },
        effectPromiseInfo: {},
        goodsLoading: false,
        goodsLoadError: false,
        bgUrl: '',
        themeBgUrl: '',
        groupHeadBgUrl: '',
        groupHeadBackgroundList: [],
        isBookmarked: false,
        showToRefundFlag: false,
        visitCount: 0,
        subscribedNum: 0,
        shouldRefresh: false,
        needsCheckMinPrice: true,
        isSetMentionCommision: false,
        uv: 0,
        liveRoomTitle: '快团团直播',
        pageSn: parseInt(i.f3.page_sn, 10),
        canComment: o.C.CAN,
        showCommentOrder: o.c.TIME,
        canCommentRole: o.d.ALL,
        commentSettingType: o.e.NORMAL,
        bubbleList: [],
        showGoodsStockType: n.S.LIMIT_20_SHOW,
        groupHeadBackgroundNewVersion: false,
        isSupplyChainActivity: false,
        actualIncomeList: [],
        uvList: [],
        redHasMore: true,
        couponReceiveVolist: [],
        groupRedPacketNumber: {},
        ownerFansNum: '',
        ownerHisOrderNum: '',
        allowCopy: false,
        widgetNumber: 0,
        fixedIconInfo: {
            liveShow: false,
            lwWidget: false,
            helpSellEntry: false,
            highPotentialUser: false,
            assistFreeOrderEntry: false
        },
        actualIncomeListAnimation: false,
        uvListAnimation: false,
        showSubsidyStrategyDialog: false,
        subsideyStrategyInfo: {
            info: {},
            popUps: false
        },
        expressList: [],
        viewGroupbalance: false,
        vipEntryInfo: {
            hasVipRule: false,
            isVip: false,
            discount: 0,
            vipLevel: 0,
            maxDiscount: 0,
            vipRuleStatus: null
        },
        pointMallEntryInfo: {
            visible: false,
            status: null
        },
        viewHelpSellGroupOwnerInAct: false,
        viewSupplyCom: false,
        viewSupplyInfo: false,
        viewDataToday: false,
        watermark: {},
        isSetCustomText: false,
        guideImgList: [
            {
                url: (0, i.u)('wx/3b9f'),
                top: 1104,
                height: 456
            }
        ],
        showSubscribeDialog: false,
        operateActivityPublicNumber: e(
            e({}, i.bJ.OPERATE_ACTIVITY),
            {},
            {
                id: 4383461
            }
        ),
        mallEntranceSetting: {},
        contactSupplyLeaderText: '前往供货团长的团购',
        newCaptainRedPacketInfo: {},
        showCouponRecordPanel: false,
        couponType: null,
        chainListActive: false,
        isHelpSellActivity: false,
        showHellpSellIntro: false,
        canLeapToOrder: false,
        firstPageOfTopGoods: [],
        FREQUENCY_SHOW_KEY: {
            helpSellInviteMaskStepShowed: 9,
            userDataHint: 17
        },
        disableDefaultSpec: false,
        freqShowStore: {
            9: false,
            17: {
                show: false,
                showCount: 3
            }
        },
        shopCartBarEmptyText: '暂无选购商品',
        subActivityTypeTag: '',
        goodsLimitBuyNum: d.L,
        showRecPanelFromStorage: false,
        hidePositiveInfo: false,
        showTransMomentsRemind: false,
        activityManageNewFeatureTips: false,
        curActBindMoments: false,
        wxOpenGid: '',
        hasShownGroupChatDataHint: true,
        activityTopBgUrl: i.hy,
        showSkeletonImg: false,
        supplyInfo: {},
        showManagerHelpSellEntry: null,
        title: '',
        canGuideToCommunity: false,
        status: i.M.DOING,
        isShow: true,
        activityType: i.cm.NORMAL,
        canMultiLevelHelpSell: false,
        canMultiCopyHs: false,
        multiCopyHs: null,
        helpSellRelationType: null,
        $shareInfoMessageMap: {},
        subActivityType: null,
        $shareInfoPosterMap: {},
        shareParams: {},
        goodsId: null,
        groupOptDisabledMap: {},
        totalAmount: '0',
        supplyActivityNo: '',
        commissionAmountForB: '',
        customDisplayText: {},
        operateActivityInfo: {},
        minPrice: null,
        minPriceType: null,
        minPiece: null,
        showOrderChainList: false,
        isShare: null,
        goodsShareImage: '',
        goodsShareTitle: '',
        shareGoodsId: null,
        orderGroupSn: '',
        isGroupBuy: false,
        showOtherSaleList: null,
        managerHelpSellActivityNo: '',
        dragonTigerSn: '',
        isB: true,
        skeletonStyle: 1,
        displayMementsResource: [],
        showShareMomentsGuide: false,
        relatedMmpMoments: false,
        showAddMomentsDialog: false,
        pointShareData: {},
        canMultiSkuLeapToOrder: false,
        newGoodsIds: i.h6,
        showFixedWidgetEntry: false,
        shareSaveImgSize: 0,
        roomId: '',
        assistOrderFreeSn: '',
        showShareTips: false,
        waitCopyMaterialNum: 0,
        areaFoodRisk: false
    },
    methods: {
        abR: (0, i._)(function (e) {
            if (void 0 === e) {
                e = {};
            }
            var that = this;
            var { collection_activity_no: a, showSuccessDialog: o, isInit: s } = e;
            return (0, i.G)(
                (0, i.o)(function () {
                    return (0, i.a8)(that.loadActivityData(a, o, false, s || false));
                }, i.q)
            );
        }),
        abS() {
            var e = this.$getCurrentProxyUserNo() || (0, i.ae)();
            (0, i.i7)(e).then((e) => {
                var t = e.visitorUnreadCount + e.csUnreadCount + e.innerNoticeUnreadCount;
                isNaN(t) ||
                    this.s({
                        allUnReadCount: t
                    });
            });
        },
        onSign: (0, i._)(function (t) {
            var that = this;
            var { collection_activity_no: s, is_re_open: r, from: n, is_share_authorize: c, skeleton_style: l } = t;
            that.onLoadTime = Date.now();
            if (s) {
                that.s({
                    groupHeadBackgroundNewVersion: (0, i.j$)(s)
                });
            }
            if (!that.isFromFriendCircle && '1' !== that.timelineQuery.is_to_activity) {
                if (n !== o.h.COPY_URL && n !== o.h.FAVOR) {
                    that.jz();
                    that.s({
                        query: that.$query,
                        viewGroupbalance: !that.$getCurrentProxyUserNo() && !that.$scene_activity_no,
                        isAdmin: !!that.$getCurrentProxyUserNo(),
                        skeletonStyle: l ? +l : 1,
                        showSkeletonImg: true,
                        isReOpen: r,
                        collectionActivityNo: s,
                        shareParams: {
                            shareScene: 1,
                            collectionActivityNo: s,
                            path: i.L.activity,
                            params: {
                                collectionActivityNo: s || ''
                            }
                        }
                    });
                    that.goodsInfoWithSkuVoList = [];
                    that.pageNo = 1;
                    that.params = t;
                    return (0, i.f)(
                        that
                            .abR({
                                collection_activity_no: s,
                                isInit: true
                            })
                            .then(() => {
                                if (that.$query.first_jump_from) {
                                    i.J.triggerOnce(303, {
                                        type: 'b',
                                        referPageID: that.$query.first_jump_from
                                    });
                                }
                            }),
                        function () {
                            that.multiScenePrepareShare('card').then(() => {
                                that.ab1();
                            });
                            that.getActivityLevelGray();
                            that.loadFeaturedMaterial({
                                needParent: true,
                                loadFinishCb: that.acN.bind(that)
                            });
                            that.act(s);
                            that.acd(s);
                            that.abs();
                            that.queryVipAndPointInfo();
                            that.abS();
                            if (that.showShareDialog) {
                                that.addTask('facePopup');
                            }
                            return (0, i.f)(that.checkAddSupplyGroupSubscribeDialog(), function () {
                                that.aC('facePopup');
                                that.loadBubble(s);
                                i.J.cancel('editChainDetail');
                                i.J.listen('editChainDetail', (e) => {
                                    that.loadActivityData(s, e.showSuccessDialog, e.showSuccessDialog, false, e.showModifyDialog);
                                    that.act(s);
                                    that.loadFeaturedMaterial({
                                        needParent: true
                                    });
                                    that.multiScenePrepareShare('card').then(() => {
                                        that.ab1();
                                    });
                                    that.multiScenePrepareShare('poster');
                                });
                                i.J.listen(262, () => {
                                    that.s({
                                        showRecommendPanel: true
                                    });
                                });
                                i.J.cancel(156);
                                i.J.listen(156, (e) => {
                                    if (e) {
                                        uni.startPullDownRefresh();
                                    }
                                });
                                var { topShareBlockShareTrackingInfo: t, sharePanelShareTrackingInfo: o, sharePanelGoodsTrackingInfo: r, organizer: n } = that;
                                that.s({
                                    topShareBlockShareTrackingInfo: e(
                                        e({}, t),
                                        {},
                                        {
                                            activityNo: s
                                        }
                                    ),
                                    sharePanelShareTrackingInfo: e(
                                        e({}, o),
                                        {},
                                        {
                                            activityNo: s
                                        }
                                    ),
                                    sharePanelGoodsTrackingInfo: e(
                                        e({}, r),
                                        {},
                                        {
                                            activityNo: s
                                        }
                                    )
                                });
                                that.queryMyAdminPerm(false, that.checkMyAdminPerm.bind(that));
                                that.acB();
                                that.checkShow();
                                that.acx();
                                that.sZ();
                                that.initEnterpriseWeChat();
                                that.acJ();
                                that.abU();
                                that.abT();
                                that.ai();
                                that.acX();
                                var { userNo: c, liveStatus: l } = n;
                                if (c && 1 === Number(l)) {
                                    that.C1(c);
                                }
                            });
                        }
                    );
                }
                (0, i.dz)({
                    url: i.L.activity,
                    params: {
                        collection_activity_no: s,
                        is_share_authorize: c,
                        is_from_chain: true
                    }
                });
            }
        }),
        abT() {
            var { event_no: e } = this.$query;
            if (e && (0, i.k)(this.$query, 'refer_page_name') === i.f1.page_name) {
                this.$showToast({
                    title: '团长本人不可领取此优惠券'
                });
            }
        },
        initEnterpriseWeChat() {
            var { supplyInfo: { supplyUserNo: e = '' } = {} } = this;
            this.initContactUrl(e);
        },
        abU() {
            var { supplyInfo: { supplyUserNo: e = '' } = {} } = this;
            var { show_remind_material_dialog: t } = this.$query;
            if (!e && t) {
                this.s({
                    showAddMomentsDialog: true
                });
            }
        },
        initPayResultListener() {
            i.J.cancel('checkoutDestroy');
            i.J.listen('checkoutDestroy', () => {
                this.abZ();
            });
            if (this.activityComponent) {
                this.activityComponent.listenPayResult();
            }
        },
        sZ() {
            var { $isGroupAdmin: e } = this;
            var { topShareBlockShareTrackingInfo: t } = this;
            e ||
                (this.$impr({
                    page_el_sn: t.chat
                }),
                this.$impr({
                    page_el_sn: t.poster
                }),
                this.$impr({
                    page_el_sn: t.share
                }));
            if (this.params.is_create && void 0 !== this.params.hs_type) {
                (0, i.K)({
                    type: 'create_hs_activity',
                    tags: {
                        type: (0, i.k)(this.$currentPage, '$query._x_rec_chain_src') || 'unknown',
                        from: this.params.hs_type || 'unknown'
                    }
                });
            }
        },
        checkMyAdminPerm() {
            this.s({
                viewGroupbalance: this.checkPerm('view_groupbalance', false) && !this.$scene_activity_no,
                viewHelpSellGroupOwnerInAct: this.checkPerm('helpsellgroupwoner_in_act', false, true),
                viewSupplyCom: this.checkPerm('view_supply_com', false),
                viewSupplyInfo: this.checkPerm('jump_supply_act_in_act', false),
                viewDataToday: this.checkPerm('view_data_today', false)
            });
            this.an();
            if (this.checkPerm('ktt_redpacket', false)) {
                this.queryPlatFormSubsidy();
            }
        },
        abV(e) {
            var { actualIncome: t = '', uv: i = 0 } = e;
            var { actualIncomeList: a, uvList: o, actualIncomeListAnimation: s, uvListAnimation: r } = this;
            if (t && t !== a[a.length - 1] && !s) {
                a.push(t);
                this.s(
                    {
                        actualIncomeListAnimation: true,
                        actualIncomeList: a
                    },
                    () => {
                        this.abW();
                    }
                );
            }
            if (i && i !== o[o.length - 1] && !r) {
                o.push(i);
                this.s(
                    {
                        uvList: o,
                        uvListAnimation: true
                    },
                    () => {
                        this.abX();
                    }
                );
            }
        },
        formateNum: (e, t, i) => (+e >= t ? (+e / t).toFixed(i) : e),
        abW() {
            var { actualIncomeList: e } = this;
            setTimeout(() => {
                e.shift();
                this.s({
                    actualIncomeListAnimation: false,
                    actualIncomeList: e
                });
            }, 1000);
        },
        abX() {
            var { uvList: e } = this;
            setTimeout(() => {
                e.shift();
                this.s({
                    uvListAnimation: false,
                    uvList: e
                });
            }, 1000);
        },
        onUnload() {
            var e;
            i.J.cancel('selectCustomPickupTime');
            i.J.cancel('editChainDetail');
            i.J.cancel('orderRemarkSuccess');
            i.J.cancel('payResult');
            i.J.cancel('checkoutDestroy');
            i.J.cancel(156);
            if (this.latestTimer) {
                clearInterval(this.latestTimer);
                this.latestTimer = null;
            }
            if (this.cancelOnSocketPush) {
                this.cancelOnSocketPush();
            }
            i.J.cancel(262);
            if (i.w.offCopyUrl) {
                i.w.offCopyUrl();
            }
            null === (e = this.activityTabObserver) || void 0 === e || e.disconnect();
        },
        onShow() {
            (0, i.g3)(false);
            this.isFromFriendCircle || '1' === this.timelineQuery.is_to_activity || (this.__(), this._V(), this.hasShow && (this.abS(), this.checkSettingBackCaptainSubscribe()));
        },
        _V() {
            this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-detail'));
            if (this.activityComponent) {
                this.activityComponent.loadGroupBuyData();
            }
        },
        onReady() {
            this.abY();
        },
        abY() {
            this.createIntersectionObserver({
                initialRatio: 1
            })
                .relativeToViewport({
                    top: 0,
                    bottom: 0
                })
                .observe('.customer-bg-container', (e) => {
                    var { intersectionRatio: t } = e || {};
                    var i = 0 === t;
                    this.s({
                        canTransform: i
                    });
                });
        },
        onPullDownRefresh: (0, i._)(function () {
            var that = this;
            if (!that.isFromFriendCircle) {
                var { collection_activity_no: t } = that.params || that.$query;
                return (0, i.f)(that.abZ(), function () {
                    setTimeout(() => {
                        uni.stopPullDownRefresh();
                    });
                    that._V();
                    that.act(t);
                    that.activityComponent || (that.activityComponent = that.zpSelectComponent('#activity-detail'));
                    if (that.activityComponent) {
                        that.activityComponent.refreshSecKillNum();
                    }
                });
            }
        }),
        onPageScroll(e) {
            var { scrollTop: t } = e;
            this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-detail'));
            if (this.activityComponent) {
                this.activityComponent.handleScrollTop(t);
            }
        },
        handleReloadPage() {
            uni.startPullDownRefresh();
        },
        abZ(e) {
            var { collection_activity_no: t } = this.params || this.$query;
            this.pageNumber = 1;
            this.abR({
                collection_activity_no: t,
                showSuccessDialog: e
            });
            this.acd(t);
            this.abs();
            this.loadBubble(t);
            this.queryVipAndPointInfo();
            this.loadFeaturedMaterial({
                needParent: true
            });
        },
        handleGoodsReload() {
            var { collection_activity_no: e } = this.params;
            return this.loadActivityData(e, false);
        },
        formatGoodsInfo(t) {
            var a = 100;
            var o = 0;
            return {
                goodsInfoWithSkuVoList: t.map((t) => {
                    var { soldCount: s, cancelCount: r, soldQuantity: n, skuList: c } = t;
                    var l = 0;
                    var h = 0;
                    if (t.supplyGoodsConfig) {
                        a = Math.min(a, t.supplyGoodsConfig.commissionRate / 1000);
                        o = Math.max(o, t.supplyGoodsConfig.commissionRate / 1000);
                    }
                    return e(
                        e({}, t),
                        {},
                        {
                            skuList: c.map((t) => {
                                var { quantity: i, quantityType: a } = t;
                                t.skuLimitQuantity = t.skuLimitQuantity || {};
                                var { skuLimitQuantity: { quantity: o, limitQuantity: s } = {} } = t;
                                var r = i;
                                -1 === s ? (h = h || a) : void 0 !== o ? (r = Math.min(i, o)) : (h = h || a);
                                l += r;
                                return e(
                                    e({}, t),
                                    {},
                                    {
                                        quantity: r
                                    }
                                );
                            }),
                            soldQuantity: n || 0,
                            quantity: l,
                            quantityType: h,
                            soldCount: (s && i.N.sales(s)) || 0,
                            cancelCount: (r && i.N.sales(r)) || 0
                        }
                    );
                }),
                supplyGoodsConfig: {
                    commissionRateMin: a,
                    commissionRateMax: o
                }
            };
        },
        _W(t) {
            if (void 0 === t) {
                t = {};
            }
            var { expressList: a = [], uv: o = 0, collectionActivityNo: s, actualIncome: r = '', organizer: n = {} } = t;
            var c = a.find((e) => e.expressType === i.bE.mention);
            var l = a.find((e) => [i.bE.express, i.bE.logistics].includes(e.expressType));
            var u = 0;
            var p = [];
            if (c && c.expressType === i.bE.mention) {
                u = c.selfPickCommissionStatus;
                p = c.collectionSiteList;
            }
            if (n.mallEntranceSetting) {
                n.mallEntranceSetting.collectionActivityNo = s;
            }
            return e(
                e({}, t),
                {},
                {
                    expressNames: a.map((e) => e.expressName).filter((e) => !!e),
                    selfPickCommissionStatus: u,
                    collectionSiteList: p,
                    uvList: [o],
                    actualIncomeList: [r],
                    supportExpress: l,
                    mallEntranceSetting: (0, h.f)(n.mallEntranceSetting)
                }
            );
        },
        loadActivityData: (0, i._)(function (t, a, r, n, c) {
            if (void 0 === a) {
                a = true;
            }
            if (void 0 === r) {
                r = false;
            }
            if (void 0 === n) {
                n = false;
            }
            if (void 0 === c) {
                c = false;
            }
            var p;
            var d = false;
            var that = this;
            that.s({
                goodsLoading: true,
                goodsLoadError: false,
                activityInfoLoadError: false
            });
            var { shopCartBarEmptyText: v, subActivityTypeTag: _ } = that;
            return (0, i.n)(
                (0, i.o)(
                    function () {
                        that.$showLoading({
                            title: '加载中',
                            delay: 500
                        });
                        var f = Date.now();
                        return (0, i.f)(
                            that.$baseRequest(
                                e(
                                    e({}, l.g),
                                    {},
                                    {
                                        data: {
                                            collectionActivityNo: t
                                        }
                                    }
                                )
                            ),
                            function (l) {
                                var T = Date.now() - f;
                                var {
                                    organizer: I = {},
                                    participateCount: A,
                                    pageViewCount: C,
                                    cancelCount: b,
                                    serverTime: k,
                                    endTime: w,
                                    startTime: L,
                                    status: P,
                                    title: N,
                                    createTime: M,
                                    imageTextVos: E,
                                    goodsId: O,
                                    totalAmount: R = 0,
                                    isShow: D,
                                    isCopy: x,
                                    isShare: $,
                                    minCommissionPrice: G,
                                    maxCommissionPrice: U,
                                    minPrice: H,
                                    minPriceType: q,
                                    minPiece: F,
                                    needsCheckMinPrice: B,
                                    goodsInfoWithSkuVoList: V,
                                    expressNames: j,
                                    activityType: W,
                                    subActivityType: Y,
                                    supplyTips: J = '',
                                    supplyActivityNo: z = '',
                                    supplyInfo: Q = {},
                                    needReplenish: K = false,
                                    groupHeadBackgroundList: Z = [],
                                    groupHeadBackgroundNewVersion: X = false,
                                    themeBgUrl: ee = '',
                                    isSubscribed: te,
                                    subscribedNum: ie = 0,
                                    saleShowType: ae = 0,
                                    displayType: oe = i.bG.normal,
                                    helpSellCopyActivity: se,
                                    selfPickCommissionVo: re,
                                    selfPickCommissionStatus: ne = 0,
                                    collectionSiteList: ce = [],
                                    uvList: le = [],
                                    actualIncomeList: he = [],
                                    canComment: ue,
                                    showCommentOrder: pe,
                                    canCommentRole: de,
                                    commentSettingType: me,
                                    allowPartGoodsHelpSell: ye,
                                    showGoodsStockType: ve,
                                    ownerFansNum: _e = '',
                                    ownerHisOrderNum: ge = '',
                                    isSupplyChainActivity: Se,
                                    selfPickCommissionType: fe,
                                    originUserNo: Te,
                                    canMultiLevelHelpSell: Ie,
                                    wheelId: Ae,
                                    assistOrderFreeSn: Ce,
                                    storeList: be,
                                    storeNum: ke,
                                    notDispatchCommissionFee: we = '',
                                    minCommissionRate: Le,
                                    maxCommissionRate: Pe,
                                    minExtraSupplyRate: Ne,
                                    maxExtraSupplyRate: Me,
                                    expressList: Ee = [],
                                    aggregateInfoList: Oe,
                                    pointMallEntryInfo: Re,
                                    vipEntryInfo: De,
                                    followShowType: xe,
                                    mallEntranceSetting: $e = {},
                                    canLeapToOrder: Ge = false,
                                    informType: Ue = i.gU.INFORM_ALL,
                                    canMultiCopyHs: He,
                                    multiCopyHs: qe,
                                    canOneCreateHelpSell: Fe,
                                    dragonTigerSn: Be,
                                    groupHelpSellAward: Ve,
                                    tagIdList: je,
                                    relatedMmpMoments: We,
                                    activityTagVO: Ye,
                                    isBookmarked: Je,
                                    scInfoForEdit: ze,
                                    servicePromiseInfo: Qe,
                                    helpSellRelationType: Ke,
                                    relatedSupplyActivityNo: Ze,
                                    isCoronaGroup: Xe = false,
                                    hasValidSubscribeRedPacket: et = false,
                                    supportExpress: tt = false,
                                    dualElevenRecord: it,
                                    canHalfScreenToOrder: at,
                                    isInDoubleEleven: ot,
                                    hasDoubleElevenActivity: st,
                                    isPreSell: rt,
                                    canCancelAcgOrder: nt,
                                    voucherTimeConfig: ct,
                                    hotSaleOrderTip: lt,
                                    areaFoodRisk: ht
                                } = that._W(l.result || {});
                                var ut = (null == Qe ? void 0 : Qe.effectPromiseInfo) || {};
                                if ((null == ut ? void 0 : ut.deliveryTimeType) && (null == ut ? void 0 : ut.deliveryTimeType) > 100103) {
                                    ut.deliveryTimeTypeDis = o.P[ut.deliveryTimeType];
                                    Qe.effectPromiseInfo = ut;
                                }
                                if (oe !== i.bG.normal) {
                                    (0, i.bK)(t, {
                                        displayType: oe,
                                        isReload: true
                                    });
                                    return void (d = true);
                                }
                                if (Xe) {
                                    (0, i.dz)({
                                        url: i.L.signUpCheckout,
                                        params: {
                                            collection_activity_no: t
                                        }
                                    });
                                    return void (d = true);
                                }
                                if (We) {
                                    that.queryMomentsWithKtt();
                                }
                                that.jN({
                                    from: o.h.COPY_URL,
                                    isShare: $,
                                    collectionActivityNo: t
                                });
                                var { selfPickCommissionMaxPrice: pt, selfPickCommissionMinPrice: dt } = re || {};
                                var mt = pt ? (0, i.gY)(dt, pt, 100, '-') : '';
                                var yt = U ? (0, i.gY)(G, U, 100, '-') : '';
                                var { waterMarkSetting: vt = {}, supplyIntroStatus: _t } = I || {};
                                var gt = W === i.cm.DISTRIBUTION || W === i.cm.SHRAE_HELP_SELL || (W === i.cm.DISTRIBUTION_HELPER && Ie) || (He && qe === i.co.SECOND);
                                if (!that.isSetCustomText && Y === i.S.SIGN_UP) {
                                    var St = o.w[Y];
                                    if (St) {
                                        v = St.shopCartBarEmptyText;
                                        _ = St.subActivityTypeText;
                                    }
                                }
                                if (se && !that.$isGroupAdmin) {
                                    that.acq(se);
                                }
                                var ft = ne === o.S.IS_SELLING || ne === o.S.HAS_ORDER;
                                var Tt = V;
                                if (W === i.cm.DISTRIBUTION_HELPER && ye) {
                                    Tt = (V || []).filter((e) => e.isSelectedHelpSell);
                                }
                                var It = that.formatGoodsInfo(Tt);
                                that.goodsInfoWithSkuVoList = It.goodsInfoWithSkuVoList;
                                var At = {};
                                if (that.$query.order_group_sn) {
                                    At = {
                                        orderGroupSn: that.$query.order_group_sn
                                    };
                                }
                                var Ct = null === (p = null == Z ? void 0 : Z[0]) || void 0 === p ? void 0 : p.imageUrl;
                                that.$hideLoading();
                                if (lt) {
                                    try {
                                        var bt = JSON.parse(i.w.getStorageSync('activity_share_tips'));
                                        (bt && 1 === Number(bt[t])) ||
                                            that.s({
                                                showShareTips: true
                                            });
                                    } catch (e) {
                                        console.log('CatchClause', e);
                                        console.log('CatchClause', e);
                                        that.s({
                                            showShareTips: true
                                        });
                                    }
                                }
                                that.abP(Y);
                                return (0, i.f)(
                                    that.$setDataAsync(
                                        e(
                                            e(
                                                {
                                                    areaFoodRisk: !!ht,
                                                    isFinishLoading: true,
                                                    groupHeadBackgroundList: Z,
                                                    groupHeadBackgroundNewVersion: X,
                                                    activityTopBgUrl: Ct,
                                                    activityType: W,
                                                    subActivityType: Y,
                                                    isPreSell: rt,
                                                    canCancelAcgOrder: nt,
                                                    collectionActivityNo: t,
                                                    organizer: I,
                                                    originUserNo: Te,
                                                    isSelf: Te === (0, i.k)(I || {}, 'userNo'),
                                                    cancelCount: i.N.sales(b),
                                                    status: P,
                                                    participateCount: i.N.sales(A),
                                                    title: N,
                                                    createTime: (0, m.f)(M, k),
                                                    totalAmount: i.N.price(R, 100),
                                                    isShow: D,
                                                    isCopy: x,
                                                    isShare: $,
                                                    serverTime: k,
                                                    endTime: w,
                                                    startTime: L,
                                                    isSubscribed: te,
                                                    subscribedNum: ie,
                                                    themeBgUrl: ee,
                                                    selfPickCommissionStatus: ne,
                                                    isSetMentionCommision: ft,
                                                    collectionSiteList: ce,
                                                    ownerFansNum: _e,
                                                    effectPromiseInfo: ut,
                                                    ownerHisOrderNum: ge,
                                                    isSupplyChainActivity: Se,
                                                    selfPickCommissionType: fe,
                                                    canMultiLevelHelpSell: Ie,
                                                    helpSellToB: {
                                                        toB: true,
                                                        notDispatchCommissionFee: parseFloat(we) || 0,
                                                        minCommissionRate: Le,
                                                        maxCommissionRate: Pe,
                                                        minExtraSupplyRate: Ne,
                                                        maxExtraSupplyRate: Me
                                                    },
                                                    expressList: Ee,
                                                    selfPickCommissionVo: re,
                                                    selfPickCommissionAmountRange: mt,
                                                    commissionAmountForB: yt,
                                                    isHelpSellActivity: gt,
                                                    showHellpSellIntro: 0 === _t || 1 === _t,
                                                    canMultiCopyHs: He,
                                                    multiCopyHs: qe,
                                                    dragonTigerSn: Be,
                                                    canOneCreateHelpSell: Fe,
                                                    hotSaleOrderTip: lt,
                                                    totalGoodsCnt: V.length,
                                                    firstPageOfTopGoods: that.jL((V || []).slice(0, 6))
                                                },
                                                (0, i.k6)(Oe)
                                            ),
                                            (0, S.f)({
                                                pointMallEntryInfo: Re,
                                                vipEntryInfo: De
                                            })
                                        )
                                    ),
                                    function () {
                                        (0, i.k0)(t, !X);
                                        (0, i.K)({
                                            type: 'chain_detail_perf',
                                            tags: {
                                                chainDetailLoadDuration: 'firstLoad'
                                            },
                                            longFields: {
                                                chainDetailFirstPageLoad: Date.now() - that.onLoadTime,
                                                chainDetailReqDuration: T
                                            }
                                        });
                                        var { fmtImageTextVos: p, captainQrcodeList: d } = that.jM(E, Y);
                                        that.imageTextVos = p;
                                        var { useRecycle: m, minRecycleCnt: S } = (0, u.i)(that.goodsInfoWithSkuVoList.length);
                                        var b = (0, g.f)({
                                            goodsList: that.goodsInfoWithSkuVoList,
                                            serverTime: k,
                                            useRecycle: m,
                                            subActivityType: Y
                                        });
                                        var w = b.foreignGoodsId ? b.foreignGoodsId : '';
                                        that.activityComponent || (that.activityComponent = that.zpSelectComponent('#activity-detail'));
                                        if (that.activityComponent) {
                                            that.activityComponent.setInitActivityInfo({
                                                imageTextVos: p,
                                                pageViewCount: i.N.sales(C),
                                                participateCount: i.N.sales(A),
                                                showGoodsStockType: ve,
                                                collectionActivityNo: t,
                                                groupHeadBackgroundList: Z,
                                                relatedSupplyActivityNo: Ze,
                                                foreignGoodsId: w,
                                                watermark: (0, h.g)(vt),
                                                shopCartBarEmptyText: v,
                                                supplyTips: (J || '').replace(/[\r\n]/g, '。'),
                                                captainData: I,
                                                servicePromiseInfo: Qe,
                                                captainQrcodeList: d,
                                                isInDoubleEleven: ot,
                                                hasDoubleElevenActivity: st,
                                                goodsInfoWithSkuVoList: V,
                                                tagIdList: je,
                                                isPreSell: rt,
                                                canCancelAcgOrder: nt,
                                                voucherTimeConfig: ct
                                            });
                                        }
                                        if (that.activityComponent) {
                                            that.activityComponent
                                                .setInitGoodsInfo(
                                                    b,
                                                    e(
                                                        e(
                                                            {
                                                                searchGoodsId: n && (that.$query.searchGoodsId || that.$query.search_goods_id)
                                                            },
                                                            At
                                                        ),
                                                        {},
                                                        {
                                                            serverTime: k,
                                                            query: that.$query,
                                                            collectionActivityNo: t,
                                                            reqStartTs: f,
                                                            renderImageTextEndTs: Date.now(),
                                                            useRecycle: m,
                                                            minRecycleCnt: S
                                                        }
                                                    )
                                                )
                                                .catch((e) => {
                                                    that.$error({
                                                        msg: 'chainDetail setInitGoodsInfo error',
                                                        e: e
                                                    });
                                                });
                                        }
                                        var L = (0, o.u)(that.goodsInfoWithSkuVoList);
                                        var P = (p || []).findIndex((e) => e.type === s.M.FANS_CARD) > -1;
                                        var N = {
                                            needReplenish: K,
                                            goodsId: O,
                                            maxActivitySubsidyAmount: b.maxActivitySubsidyAmount,
                                            minPrice: H ? i.N.price(H, 100) : '',
                                            minPiece: F || 0,
                                            needsCheckMinPrice: B,
                                            minPriceType: q,
                                            storeList: be,
                                            storeNum: ke,
                                            supplyActivityNo: z,
                                            supplyInfo: Q,
                                            supplyGoodsConfig: It.supplyGoodsConfig,
                                            saleShowType: ae,
                                            showOtherSaleList: ae,
                                            uvList: le,
                                            actualIncomeList: he,
                                            uvListAnimation: false,
                                            actualIncomeListAnimation: false,
                                            canComment: ue,
                                            showCommentOrder: pe,
                                            canCommentRole: de,
                                            commentSettingType: me,
                                            allowCopy: !that.$scene_activity_no && !Se && W !== i.cm.SUPPLY_CHAIN && W !== i.cm.DISTRIBUTION_HELPER,
                                            wheelId: Ae,
                                            assistOrderFreeSn: Ce,
                                            followShowType: xe,
                                            mallEntranceSetting: $e,
                                            canLeapToOrder: Ge,
                                            informType: Ue,
                                            relatedMmpMoments: We,
                                            isBookmarked: Je,
                                            helpSellRelationType: Ke,
                                            showSubscribeRedPacketGuide: Y === i.S.COMMUNITY_PUBLIC && !et,
                                            dualElevenRecord: it,
                                            hasAssistGoods: L,
                                            expressNames: j,
                                            subActivityTypeTag: _,
                                            supportExpress: tt,
                                            canMultiSkuLeapToOrder: at,
                                            isInDoubleEleven: ot,
                                            hasDoubleElevenActivity: st,
                                            showAddFansPoster: P && -1 === Ee.findIndex((e) => e.expressType !== i.bE.mention && e.expressType !== i.bE.local),
                                            newShowAddFansPoster: P
                                        };
                                        var M = that.$getCurrentProxyUserNo() || (0, i.ae)() || Te || '';
                                        that.i({
                                            _x_group_user_no: M
                                        });
                                        if (Ve) {
                                            Object.assign(N, {
                                                groupHelpSellAward: e(
                                                    e({}, Ve),
                                                    {},
                                                    {
                                                        diffGmv: i.N.price((Ve.targetGmv || 0) - (Ve.curGmv || 0), 100)
                                                    }
                                                )
                                            });
                                        }
                                        if (W === i.cm.SHRAE_HELP_SELL) {
                                            N.shareParams = {
                                                shareScene: 13,
                                                shareType: i.ef.TIMELINE,
                                                collectionActivityNo: t,
                                                transparentParams: e(
                                                    e({}, that.k()),
                                                    {},
                                                    {
                                                        skeleton_style: I.isOfficialShowUser ? 2 : 1
                                                    }
                                                )
                                            };
                                            that.scene = 13;
                                        }
                                        that.s(N, () => {
                                            (0, i.K)({
                                                type: 'chain_detail_perf',
                                                tags: {
                                                    chainDetailLoadDuration: 'load'
                                                },
                                                longFields: {
                                                    chainDetailFirstLoad: Date.now() - that.onLoadTime
                                                }
                                            });
                                            setTimeout(() => {
                                                that.s({
                                                    showSkeletonImg: false
                                                });
                                            }, 2000);
                                        });
                                        if (L && that.getAssistInfo) {
                                            that.getAssistInfo();
                                        }
                                        var { showManagerHelpSellEntry: R } = that;
                                        if (Ce || R) {
                                            that.fixedIconShow({
                                                detail: {
                                                    helpSellEntry: !!R,
                                                    assistFreeOrderEntry: !!Ce
                                                }
                                            });
                                        }
                                        var { is_create: D, is_re_open: x, is_preview: $ } = that.params;
                                        return (0, i.d)(
                                            function () {
                                                if ((D || x || r) && l.result && a) {
                                                    if ((W === i.cm.DISTRIBUTION_HELPER || (He && qe === i.co.SECOND)) && We) {
                                                        that.acF();
                                                    }
                                                    var e = 1 === Number(that.params.is_need_crime_reminder);
                                                    return (0, i.d)(
                                                        function () {
                                                            if (e) {
                                                                return (0, i.a8)(
                                                                    that
                                                                        .$showModal({
                                                                            title: '温馨提醒',
                                                                            content:
                                                                                '快团团官方不会向您收取任何【保证金】或【违约金】，切勿相信以【收卡】为由引导【扫二维码】的话术！请勿相信在其他聊天软件（如浏览器）联系您的人。',
                                                                            confirmText: '知道了',
                                                                            showCancel: false
                                                                        })
                                                                        .catch(i.e)
                                                                );
                                                            }
                                                        },
                                                        function () {
                                                            that.openShareDialog();
                                                        }
                                                    );
                                                }
                                                c
                                                    ? ((that.hasOpenShare = false), that.openShareDialog(true))
                                                    : $ &&
                                                      !that.hasSavePreviewToastShown &&
                                                      ((that.hasSavePreviewToastShown = true),
                                                      (0, i.h)({
                                                          title: '保存成功',
                                                          icon: 'none'
                                                      }));
                                            },
                                            function () {
                                                var e = (0, i.k)(Ye, 'awardTagVoForB.isAward');
                                                if (Q.supplyUserNo && e) {
                                                    that.bq({
                                                        userNo: Q.supplyUserNo,
                                                        activityNo: Q.supplyActivityNo
                                                    });
                                                }
                                                that.acU(ze);
                                            }
                                        );
                                    }
                                );
                            }
                        );
                    },
                    function (e) {
                        (0, i.j)(true);
                        that.s({
                            goodsLoading: false,
                            goodsLoadError: true
                        });
                        return (0, i.D)(function () {
                            if (void 0 !== e.errorCode) {
                                return (0, i.D)(function () {
                                    if (!Object.values(L).includes(e.errorCode) || (0, i.k)(that.$query, 'refer_page_name') === i.f1.page_name) {
                                        return (0, i.D)(function () {
                                            if (P.B_CAPTAIN_FORBIDEND !== e.errorCode) {
                                                return (0, i.D)(function () {
                                                    if (Object.values(P).includes(e.errorCode)) {
                                                        var t = (e && e.errorMsg) || '网络请求异常';
                                                        return (0, i.f)(
                                                            (0, i.aj)({
                                                                title: t
                                                            }),
                                                            function () {
                                                                (0, i.an)();
                                                            }
                                                        );
                                                    }
                                                });
                                            }
                                            that.s({
                                                riskErrorMsg: e.errorMsg || '账户异常'
                                            });
                                            that.$impr({
                                                page_el_sn: i.a1.banActivityModal,
                                                extParams: {
                                                    activity_no: t
                                                }
                                            });
                                        });
                                    }
                                    (0, i.dz)({
                                        url: i.L.activity,
                                        params: that.$query
                                    });
                                });
                            }
                            that.s({
                                activityInfoLoadError: true
                            });
                            that.activityComponent = null;
                        });
                    }
                ),
                function (e) {
                    if (d) {
                        return e;
                    }
                    that.jA();
                }
            );
        }),
        openShareDialog: (0, i._)(function (e) {
            var that = this;
            if (!that.hasOpenShare) {
                var { endTime: a, title: o, activityType: s, collectionActivityNo: r } = that;
                var { goodsInfoWithSkuVoList: n = [] } = that;
                var c = n[0] || {};
                var l = (a - Date.now()) / 1000;
                var h = Math.floor(l / 86400);
                var u = Math.floor((l % 86400) / 3600);
                var p = (0, g.g)(c);
                var d = i.N.price(c.price, 100);
                var m = c.goodsName;
                var y = [];
                var v = (n.filter((e) => e.goodsCover) || []).map((e) => e.goodsCover) || [];
                that.imageTextVos.forEach((e) => {
                    1 === e.type ? y.push(e.content) : 2 === e.type && y.push(...e.content);
                });
                var _ = that.activityComponent.goodsMap;
                var S = 0;
                var f = 0;
                Object.values(_).forEach((e) => {
                    S = (S < Number(e.originMinPriceYuan) && S) || Number(e.originMinPriceYuan);
                    f = (f > Number(e.originMaxPriceYuan) && f) || Number(e.originMaxPriceYuan);
                });
                var T = {
                    shareGoodsInfo: {
                        url: p,
                        goodsPrice: d,
                        goodsName: m,
                        endTime: h + '天' + u + '小时后结束',
                        goodsList: v,
                        imageList: y,
                        title: o,
                        isModify: e,
                        minYuan: S,
                        maxYuan: f
                    },
                    showShareDialog: true
                };
                return (0, i.d)(
                    function () {
                        if (!e && s === i.cm.DISTRIBUTION_HELPER) {
                            return (0, i.f)(
                                that
                                    .$baseRequest({
                                        url: '/api/order_comments/user/comments_entry',
                                        $s: true,
                                        $c: true,
                                        $e: true,
                                        logFilter: i.a2,
                                        data: {
                                            activityNo: r,
                                            showType: i.a3.MULTIPLE
                                        }
                                    })
                                    .catch(i.e),
                                function (e) {
                                    var { result: { waitCopyMaterialNum: t = 0 } = {} } = e || {};
                                    Object.assign(T, {
                                        waitCopyMaterialNum: t
                                    });
                                }
                            );
                        }
                    },
                    function () {
                        if (that.$query.is_need_new_guide) {
                            Object.assign(T, {
                                isExperSuccess: true
                            });
                        }
                        that.s(T, () => {
                            that.hasOpenShare = true;
                        });
                    }
                );
            }
        }),
        ab0() {
            this.s({
                showShareDialog: false,
                showSubscribeDialog: true
            });
        },
        toggleStorageIcon() {
            var { widgetNumber: e } = this;
            if (e >= 2) {
                this.$click({
                    page_el_sn: 9196826
                });
            }
            this.s({
                widgetNumber: -e
            });
        },
        fixedIconShow(t) {
            var { widgetNumber: i, fixedIconInfo: a } = this;
            var o = e(e({}, a), t.detail);
            var s = Object.values(o).filter((e) => e);
            var r = i < 0 ? i : s.length;
            this.s({
                widgetNumber: i < 0 ? i : s.length,
                fixedIconInfo: o
            });
            if (r >= 2 && i < 2) {
                this.$impr({
                    page_el_sn: 9196826
                });
            }
        },
        showOperatePanel() {
            (0, i.y)({
                page_el_sn: i.a1.chainManageBtnEle
            });
            (0, i.ce)();
            var {
                status: e,
                isShow: t,
                activityType: a,
                activityManageNewFeatureTips: o,
                allowCopy: s,
                canMultiLevelHelpSell: r,
                viewSupplyInfo: n,
                canMultiCopyHs: c,
                multiCopyHs: l,
                helpSellRelationType: h,
                dragonTigerSn: u,
                subActivityType: p
            } = this;
            var d = this.getBaseOperateList({
                status: e,
                isShow: t,
                activityType: a,
                allowCopy: s && !this.$scene_activity_no
            });
            var m = false;
            this.$scene_activity_no ||
                e === i.M.DELETE ||
                e === i.M.PREVIEW ||
                ((a === i.cm.DISTRIBUTION || a === i.cm.SHRAE_HELP_SELL || (a === i.cm.DISTRIBUTION_HELPER && r) || (c && l === i.co.SECOND)) &&
                    (d.unshift('帮卖团长管理/邀请团长帮卖'), d.push(u ? '查看团购龙虎榜' : '设置团购龙虎榜')));
            if (a === i.cm.DISTRIBUTION_HELPER && n && h !== i.cu.NEW_GROUP && h !== i.cu.NEW_GUIDE_GROUP) {
                m = true;
            }
            if (p === i.S.ACG_GOODS) {
                d.unshift('通知收款');
            }
            d.push('查看操作记录');
            this.s({
                activityManageNewFeatureTips: false,
                chooseMaskVisible: true,
                operateList: d,
                showOperateBefore: m,
                contactSupplyLeaderText: e === i.M.DELETE ? '联系供货团长' : '前往供货团长的团购'
            });
            if (true === o) {
                uni.setStorage({
                    key: '92',
                    data: 'false'
                });
            }
            this.$impr({
                page_el_sn: i.j5.xcAddByActivity
            });
        },
        preLoadMenuDirectShareImg() {
            var that = this;
            try {
                var a;
                var { $shareInfoMessageMap: o } = this;
                var s = (0, i.k)(o, i.gn.multiShareTemplate) || {};
                var { shareImages: r = [], imageUrls: n = [] } = s;
                var c = function (a) {
                    var o = r.findIndex((e) => e.name === a);
                    if (o > -1) {
                        var { url: s } = r[o];
                        return s.indexOf('http://tmp') > -1 || !s
                            ? {
                                  v: void 0
                              }
                            : {
                                  v: void (0, i.eF)(s)
                                      .then((a) => {
                                          if (a) {
                                              r[o].url = a.tempFilePath;
                                              n[o] = a.tempFilePath;
                                              that.s(
                                                  t(
                                                      t({}, '$shareInfoMessageMap.' + i.gn.multiShareTemplate + '.shareImages', r),
                                                      '$shareInfoMessageMap.' + i.gn.multiShareTemplate + '.imageUrls',
                                                      n
                                                  )
                                              );
                                          }
                                      })
                                      .catch(i.e)
                              };
                    }
                };
                for (var l of A) {
                    if ((a = c(l))) {
                        return a.v;
                    }
                }
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                this.$error({
                    msg: 'preLoadMenuDirectShareImg error',
                    e: e
                });
            }
        },
        ab1() {
            var { collectionActivityNo: e = '', collection_activity_no: t = '' } = this.$query || {};
            var a = e || t || this.collectionActivityNo;
            var o = this.$shareInfoMessageMap[i.gn.multiShareTemplate] || {};
            var { shareText: s, imageUrl: r, wxActivityId: n } = o;
            this.preLoadMenuDirectShareImg();
            var { url: l = '' } = this.acj(c.S.CHAIN_DETAIL_MENU) || {};
            this.timelineQuery.timeline_image = l;
            var { url: h = '' } = this.acj(c.S.CREATE_ACTIVITY_SUCCESS) || {};
            var { subActivityType: u } = this;
            this.s({
                shareParams: {
                    shareScene: u === i.S.ACG_GOODS ? 119 : 1,
                    collectionActivityNo: a,
                    path: i.L.activity,
                    params: {
                        collectionActivityNo: a || ''
                    },
                    multiShareParams: {
                        shareCard: this.$shareInfoMessageMap[i.gn.multiShareTemplate]
                    },
                    subActivityType: u
                },
                wxActivityId: n,
                shareText: s,
                imageUrl: h || r,
                trackShareStatus: 'success'
            });
        },
        abm: (0, i._)(function (t) {
            var that = this;
            var { collectionActivityNo: o, activityType: r, organizer: n, subActivityType: c, shareSaveImgSize: l } = that;
            var { sharePosition: h } = (0, i.g)(t);
            (0, i.y)({
                page_el_sn: i.a1.chainShareBtnEle,
                extParams: {
                    redpacket_id: 0
                }
            });
            (0, i.cr)();
            (0, i.K)({
                type: 'share_multi_card',
                tags: {
                    multiShare: 'multiShareClick'
                }
            });
            var u = {
                shareScene: 1,
                collectionActivityNo: o
            };
            r === i.cm.SHRAE_HELP_SELL
                ? (u = e(
                      e({}, u),
                      {},
                      {
                          shareScene: 13
                      }
                  ))
                : c === i.S.ACG_GOODS &&
                  (u = e(
                      e({}, u),
                      {},
                      {
                          shareScene: 119,
                          dataOnly: 0
                      }
                  ));
            var p = {
                showEntry: true,
                activityNo: o,
                userNo: (n || {}).userNo
            };
            if (!l) {
                var d = (that.imageTextVos || [])
                    .reduce((e, t) => {
                        var { type: i, content: a, contentList: o } = t;
                        return i === s.M.POSTER ? e.concat([a]) : i === s.M.THUMBNAIL ? e.concat(o) : e;
                    }, [])
                    .slice(0, 6);
                that.shareSaveImgList = d;
            }
            that.s({
                chooseShareVisible: true,
                shareParams: e(
                    e({}, u),
                    {},
                    {
                        shareScene: u.shareScene,
                        collectionActivityNo: o,
                        path: i.L.activity,
                        params: {
                            collectionActivityNo: o || ''
                        },
                        subActivityType: c
                    }
                ),
                shareRelateInfo: p,
                shareSaveImgSize: (that.shareSaveImgList || []).length
            });
            that.scene = u.shareScene || that.scene;
            var m = that.$shareInfoMessageMap[i.gn.multiShareTemplate];
            return (0, i.d)(
                function () {
                    if (!m) {
                        return (0, i.a8)(that.multiScenePrepareShare('card'));
                    }
                },
                function () {
                    (0, i.aE)(m) || (m.sharePosition = h);
                    that.s({
                        'shareParams.multiShareParams': {
                            shareCard: that.$shareInfoMessageMap[i.gn.multiShareTemplate]
                        }
                    });
                }
            );
        }),
        sharePosterbtnAction: (0, i._)(function () {
            var that = this;
            var t = that.$shareInfoPosterMap[i.gn.multiShareTemplate] || {};
            return (0, i.d)(
                function () {
                    if (!t.imageUrl) {
                        that.$showLoading({
                            title: '图片生成中...'
                        });
                        return (0, i.f)(that.multiScenePrepareShare('poster'), function () {
                            that.$hideLoading();
                        });
                    }
                },
                function () {
                    (0, i.k)(that.shareParams, 'multiShareParams.sharePoster') ||
                        that.s({
                            'shareParams.multiShareParams.sharePoster': that.$shareInfoPosterMap[i.gn.multiShareTemplate]
                        });
                }
            );
        }),
        deleteActivity: (0, i._)(function () {
            var { collectionActivityNo: e } = this;
            return (0, i.f)(this.doDeleteActivity(e), function (t) {
                if (t) {
                    i.J.trigger('deleteActivity', e);
                    (0, i.dy)();
                }
            });
        }),
        forwardCreateChain: (0, i._)(function (e) {
            if (void 0 === e) {
                e = '';
            }
            var that = this;
            var { goodsId: a, collectionActivityNo: o, subActivityType: s, activityType: r } = that;
            var n = {
                goods_id: a,
                collection_activity_no: o,
                is_create_new: e,
                copy_my_chain: e ? 1 : 0
            };
            if (that.isSyncSupplyGoods) {
                n.supply_scene = 'source_sync';
                that.isSyncSupplyGoods = false;
            }
            return (0, i.d)(
                function () {
                    if (e && s === i.S.NORMAL && r === i.cm.NORMAL) {
                        return (0, i.f)(that.getHomeOpenType().catch(i.e), function (e) {
                            var { hasCommunityPublicPlus: a } = e || {};
                            return (0, i.D)(function () {
                                if (a) {
                                    return (0, i.f)(
                                        that
                                            .$showModal({
                                                content: '是否复制为小区团？支持按小区凑单，还可以批量退款、免费发短信',
                                                cancelText: '仍然复制为普通团',
                                                confirmText: '复制为小区团'
                                            })
                                            .catch(i.e),
                                        function (e) {
                                            if (e && e.confirm) {
                                                Object.assign(n, {
                                                    sub_activity_type: i.S.COMMUNITY_PUBLIC
                                                });
                                            }
                                        }
                                    );
                                }
                            });
                        });
                    }
                },
                function () {
                    (0, i.O)({
                        url: i.L.createChain,
                        params: n
                    });
                }
            );
        }),
        __: (0, i._)(function () {
            var that = this;
            if (that.goodsInfoWithSkuVoList && !(that.goodsInfoWithSkuVoList && that.goodsInfoWithSkuVoList.length <= 0) && 0 !== Object.keys(that.shareGoodsImgs || {}).length) {
                var { collectionActivityNo: a } = that;
                var s = {
                    collectionActivityNo: a,
                    shareType: i.ef.SESSION
                };
                var r = that.k || that.$getNextPageQuery;
                var n = {};
                that.goodsInfoWithSkuVoList.forEach((t, i) => {
                    if (i < 30) {
                        n[t.goodsId] = e(
                            e({}, s),
                            {},
                            {
                                shareScene: t.goodsGroupPurchase ? 27 : 1 === t.goodsActivityType ? 14 : 8,
                                goodsId: t.goodsId,
                                transparentParams: e(e({}, r()), s)
                            }
                        );
                    }
                });
                return (0, i.f)(
                    (0, i.b)(
                        e(
                            e({}, o.l),
                            {},
                            {
                                data: {
                                    requestMap: n
                                }
                            }
                        )
                    ),
                    function (e) {
                        that.shareGoodsImgs = (0, i.k)(e || {}, 'result.resultMap');
                    }
                );
            }
        }),
        stopActivity: (0, i._)(function () {
            var that = this;
            var { collectionActivityNo: a } = that;
            return (0, i.f)(
                (0, i.b)(
                    e(
                        e({}, o.B),
                        {},
                        {
                            data: {
                                collectionActivityNo: a
                            }
                        }
                    )
                ),
                function () {
                    var e = that.getOpenerEventChannel() || {};
                    if (e.emit) {
                        e.emit('acceptDataFromChainDetail', {
                            collectionActivityNo: a,
                            status: i.M.STOPPED
                        });
                    }
                    that.s({
                        status: i.M.STOPPED
                    });
                    that.fixedIconShow({
                        detail: {
                            assistHelp: false
                        }
                    });
                }
            );
        }),
        isStepPriceActivity() {
            var e = this.activityComponent.goodsMap || {};
            return Object.values(e).some((e) => (0, i.k)(e, 'goodsStepPrice'));
        },
        hideSubsideyStrategyDialog() {
            this.$click({
                page_el_sn: i.a1.closeSubscribeDialog
            });
            this.s(
                {
                    showSubsidyStrategyDialog: false
                },
                () => {
                    this.ab2();
                }
            );
        },
        ab2: (0, i._)(function () {
            var that = this;
            if (that.isRestart) {
                that.navToRestartActivity(that.collectionActivityNo);
                that.isRestart = false;
            }
            return (0, i.D)(function () {
                if (that.isPublish) {
                    return (0, i.f)(that.aco(), function () {
                        that.isPublish = false;
                    });
                }
            });
        }),
        ab3() {
            var { subsideyStrategyInfo: e } = this;
            e.popUps
                ? (this.$impr({
                      page_el_sn: i.a1.showSubsidyStrategyDialog
                  }),
                  this.s({
                      showSubsidyStrategyDialog: true
                  }),
                  (this.isRestart = true))
                : this.navToRestartActivity(this.collectionActivityNo);
        },
        ab4() {
            var that = this;
            var { collectionActivityNo: t, subsideyStrategyInfo: a } = this;
            this.$click({
                page_el_sn: i.a1.useRedpacketToStartActivity
            });
            this.s(
                {
                    showSubsidyStrategyDialog: false
                },
                (0, i._)(function () {
                    return (0, i.f)(that.ab2(), function () {
                        return (0, i.f)(
                            (0, o.D)({
                                data: {
                                    activity_no: t,
                                    event_no: a.info.eventNo,
                                    total_amount: a.info.spendAmount,
                                    packet_num: a.info.packetNum
                                }
                            }).catch(i.e),
                            function () {
                                that.act(t);
                            }
                        );
                    });
                })
            );
        },
        ab5(e) {
            this.$click({
                page_el_sn: i.a1.helpSellInviteEle
            });
            var { helpsell: t = '' } = (0, i.g)(e);
            var a = false;
            if ('maskHelpSell' === t) {
                a = true;
            }
            this.aca(a, true);
        },
        onChooseChange(e) {
            var { type: t } = e.detail;
            switch ((this.cancel(), t)) {
                case '修改团信息':
                    if (this._checkOperatePerm(t)) {
                        this.modifyCurActivity();
                    }
                    break;
                case '结束团':
                    if (this._checkOperatePerm(t)) {
                        this.showEndConfirmModal();
                    }
                    break;
                case '开启团购':
                    if (this._checkOperatePerm(t)) {
                        this.ab3();
                    }
                    break;
                case '复制团':
                    if (this._checkOperatePerm(t)) {
                        this.copyActivity();
                    }
                    break;
                case '删除团':
                    if (this._checkOperatePerm(t)) {
                        this.showDeleteConfirmModal();
                    }
                    break;
                case '展示团':
                    this.showOrHideActivityConfirmModal(true);
                    break;
                case '隐藏团':
                    this.showOrHideActivityConfirmModal(false);
                    break;
                case '帮卖团长管理/邀请团长帮卖':
                    this.aca();
                    break;
                case '前往供货团长的团购':
                    this.ab_();
                    break;
                case '联系供货团长':
                    this.acw();
                    break;
                case '查看操作记录':
                    this.ab9();
                    break;
                case '恢复团':
                    this.recoverActivity();
                    break;
                case '生成素材':
                    this.goToXCAddByActivity();
                    break;
                case '查看团购龙虎榜':
                    this.ab7();
                    break;
                case '设置团购龙虎榜':
                    this.handleSetGroupLhb();
                    break;
                case '通知收款':
                    this.ab6();
            }
        },
        ab6: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                that.$showModal({
                    title: '确定发送收款通知吗?',
                    content: '将对本团全部未支付的订单发送收款通知，团员会收到短信提醒和快团团公众号通知。',
                    cancelText: '取消',
                    confirmText: '确定'
                }),
                function (t) {
                    if (null == t ? void 0 : t.confirm) {
                        var { collectionActivityNo: a } = that;
                        that.$baseRequest({
                            url: '/api/ktt_order/business/send_message/acg_ask_pay',
                            $c: true,
                            data: {
                                activity_no: a
                            }
                        })
                            .then(() => {
                                that.$showToast({
                                    title: '通知成功'
                                });
                            })
                            .catch(i.e);
                    }
                }
            );
        }),
        ab7() {
            var { dragonTigerSn: e } = this;
            (0, i.O)({
                url: i.L.helpSellRewardDetail,
                params: {
                    award_act_id: e,
                    is_group_lhb: 1
                }
            });
        },
        handleSetGroupLhb() {
            this.$eventChannel.cancel(318);
            this.$eventChannel.once(318, (e) => {
                var { dragonTigerSn: t } = e;
                this.s({
                    dragonTigerSn: t
                });
            });
            var { title: e, collectionActivityNo: t } = this;
            (0, i.O)({
                url: i.L.setHelpSellReward,
                params: {
                    collection_activity_no: t,
                    is_group_lhb: 1,
                    group_title: e || ''
                }
            });
        },
        _checkOperatePerm(e) {
            var t = (this.groupOptDisabledMap || {})[e];
            if (t) {
                this.$showToast({
                    title: '无权限，请联系团长开通'
                });
            }
            return !t;
        },
        onGotoSupplyTap(e) {
            var { type: t } = (0, i.g)(e);
            e.detail.type = t;
            this.onChooseChange(e);
        },
        recoverActivity: (0, i._)(function () {
            var that = this;
            var { collectionActivityNo: a } = that;
            return (0, i.f)(
                (0, i.b)(
                    e(
                        e({}, i.ha),
                        {},
                        {
                            data: {
                                collection_activity_no: a
                            }
                        }
                    )
                ).catch(i.e),
                function (e) {
                    if (e && e.result) {
                        (0, i.h)({
                            title: '恢复团成功',
                            icon: 'none'
                        });
                        var { collection_activity_no: o } = that.params;
                        setTimeout(() => {
                            that.$unLoad ||
                                that.loadActivityData(o).then(() => {
                                    var e = that.getOpenerEventChannel() || {};
                                    if (e.emit) {
                                        e.emit('acceptDataFromChainDetail', {
                                            collectionActivityNo: a,
                                            status: that.status
                                        });
                                    }
                                });
                        }, 200);
                    }
                }
            );
        }),
        goToXCAddByActivity() {
            this.$click({
                page_el_sn: i.j5.xcAddByActivity
            });
            var { collectionActivityNo: e } = this;
            (0, i.O)({
                url: i.L.xcAddByActivity,
                params: {
                    collection_activity_no: e
                }
            });
        },
        ab8() {
            var { collectionActivityNo: e } = this;
            var { timelineMaterialIdList: t = [] } = this.staticData;
            this.$addNextShowCallback(() => {
                this.refreshFormatMomentsInfoList();
            });
            t.length
                ? (0, i.O)({
                      url: i.L.activityFeaturedMaterial,
                      params: {
                          collection_activity_no: e
                      }
                  })
                : i.J.triggerOnce(287);
        },
        queryMomentsWithKtt: (0, i._)(function () {
            var that = this;
            var { collection_activity_no: t } = that.$query;
            return (0, i.G)(
                (0, i.o)(function () {
                    return (0, i.f)(
                        that.$baseRequest({
                            url: '/api/ktt_gateway/moments/query_moments_with_ktt',
                            $c: true,
                            $s: true,
                            data: {
                                activity_no: t,
                                recursive: false
                            }
                        }),
                        function (t) {
                            if (t.result) {
                                var { momentsIdList: i = [] } = t.result || {};
                                that.staticData.timelineMaterialIdList = i;
                                that.s({
                                    curActBindMoments: !!i.length
                                });
                            }
                        }
                    );
                }, i.q)
            );
        }),
        ab9() {
            this.$click({
                page_el_sn: i.j5.opLog
            });
            var { collectionActivityNo: e, totalAmount: t } = this;
            (0, i.O)({
                url: i.L.operationLog,
                params: {
                    collection_activity_no: e,
                    total_amount: t
                }
            });
        },
        ab_() {
            this.$click({
                page_el_sn: i.j5.gotoSupplyActivity
            });
            var { supplyActivityNo: e, viewSupplyInfo: t } = this;
            t
                ? e
                    ? (0, i.bK)(e)
                    : (0, i.h)({
                          title: '团下架啦~'
                      })
                : (0, i.h)({
                      title: '无权限，请联系团长开通'
                  });
        },
        aca(e, t) {
            if (void 0 === e) {
                e = false;
            }
            if (void 0 === t) {
                t = false;
            }
            t ||
                this.$click({
                    page_el_sn: i.j5.helpSellMgr
                });
            var {
                supplyGoodsConfig: { commissionRateMax: a, commissionRateMin: o },
                activityType: s,
                viewHelpSellGroupOwnerInAct: r
            } = this;
            if (r) {
                var n = +a == +o ? a + '%' : o + '%-' + a + '%';
                var c = this.commissionAmountForB;
                (0, i.O)({
                    url: i.L.mangeHelpseller,
                    params: {
                        collection_activity_no: this.$query.collection_activity_no,
                        commission_rate_range: a >= o ? n : '',
                        activity_type: s,
                        commission_count_range: c,
                        need_guide: e ? '1' : ''
                    }
                });
            } else {
                (0, i.h)({
                    title: '无权限，请联系团长开通',
                    icon: 'none'
                });
            }
        },
        showOrHideActivity(e) {
            var { collectionActivityNo: t } = this;
            this.d4(o.y, t, e).then(() => {
                i.J.trigger('showOrHideActivity', {
                    activityNo: t,
                    isShow: e
                });
                this.s({
                    isShow: e
                });
            });
        },
        cancel() {
            this.s({
                chooseMaskVisible: false,
                logisticsListVisible: false,
                shipOrderVisible: false,
                chooseShareVisible: false,
                shareRelateInfo: {}
            });
        },
        acb(e) {
            var { selectGoods: t } = (0, i.g)(e);
            (0, i.y)({
                page_el_sn: 1341868
            });
            var { minPrice: a, minPriceType: o, minPiece: s, status: r, needsCheckMinPrice: n } = this;
            var c = 1 === o && !n;
            if (r !== i.M.DOING) {
                var l = this.ah(r);
                (0, i.h)({
                    title: l,
                    icon: 'none'
                });
            } else if (t && t.length) {
                if (a && !c) {
                    var h = Math.round(100 * parseFloat(a));
                    var u = t.reduce((e, t) => e + Math.round(100 * parseFloat(t.fmtPrice)) * t.goodsNum, 0);
                    if (u < h) {
                        var p = i.N.price(h - u, 100);
                        return void (0, i.h)({
                            title: '距离起购价还差' + p + '元',
                            icon: 'none'
                        });
                    }
                } else if (s) {
                    var d = t.reduce((e, t) => e + t.goodsNum, 0);
                    if (d < s) {
                        return void (0, i.h)({
                            title: '距离起购件数还差' + (s - d) + '件',
                            icon: 'none'
                        });
                    }
                }
                this.acc(t);
            } else {
                (0, i.h)({
                    title: '请选择商品',
                    icon: 'none'
                });
            }
        },
        acc(e) {
            var { collectionActivityNo: t, canLeapToOrder: a, subActivityType: o } = this;
            a
                ? this.sQ(e)
                : (0, i.O)({
                      url: i.L.orderCheckout,
                      params: {
                          collection_activity_no: t,
                          scene_activity_no: '',
                          sub_activity_type: o
                      },
                      success: () => {
                          this.triggerCheckoutSkus(e);
                      }
                  });
        },
        sQ(e) {
            i.J.cancel(215);
            i.J.listenOnce(215, () => {
                this.s({
                    quickPayCheckoutInfo: {
                        show: false
                    }
                });
            });
            this.triggerCheckoutSkus(e);
            this.s({
                quickPayCheckoutInfo: {
                    show: true
                }
            });
        },
        triggerCheckoutSkus(e) {
            var t;
            var { expressList: a = [], customDisplayText: o = {} } = this;
            this.initPayResultListener();
            var s = e.find((e) => e.hasGift);
            var r = this.activityComponent.goodsMap;
            i.J.trigger('acceptSkus', e, {
                hasGift: !!s,
                preRender: true,
                expressList: a,
                customDisplayText: o,
                goodsInfo: (0, i.k)(r, '' + (null === (t = e[0]) || void 0 === t ? void 0 : t.goodsId)) || {}
            });
        },
        acd: (0, i._)(function (e) {
            var that = this;
            if (!that.$scene_activity_no) {
                return (0, i.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_order/business/statistics/activity_order_refund_number',
                            $c: true,
                            data: {
                                activity_no: e
                            },
                            $e: true
                        })
                        .catch(i.e),
                    function (e) {
                        var { result: i } = e || {};
                        var { orderNumberToRefund: a = 0 } = i || {};
                        that.s({
                            showToRefundFlag: a > 0
                        });
                    }
                );
            }
        }),
        ace: (0, i._)(function (e) {
            var that = this;
            return (0, i.f)(
                (0, i.b)({
                    url: '/api/ktt/statistics/activity/v2',
                    method: 'GET',
                    $c: true,
                    data: {
                        activity_no: e,
                        help_sell_type: 1
                    }
                }).catch(i.e),
                function (e) {
                    if (e && e.participationAnalysis) {
                        that.s({
                            visitCount: e.participationAnalysis.visitCount || 0
                        });
                    }
                }
            );
        }),
        acf() {
            var { organizer: e = {} } = this;
            var { userName: t } = e;
            return t + '发布了一个超划算的团购，快来跟团吧～';
        },
        acg() {
            (0, i.y)({
                page_el_sn: 1481234
            });
        },
        mC(t) {
            var { value: a } = (0, i.g)(t);
            var { collectionActivityNo: o } = this;
            var { goodsName: s, picUrlList: r, goodsCover: n, goodsActivityType: c, goodsId: l, orderGroupSn: h, goodsGroupPurchase: u } = a;
            this.s({
                shareGoodsId: l,
                orderGroupSn: h,
                isGroupBuy: !!u,
                goodsShareImage: n || (r || [])[0] || i.et,
                goodsShareTitle: s || i.eu,
                'shareConfig.collectionActivityNo': o,
                'shareConfig.goodsId': l,
                'shareConfig.orderGroupSn': h,
                'shareConfig.shareScene': a.goodsGroupPurchase ? 27 : 1 === c ? 14 : 8,
                'shareConfig.transparentParams': e(
                    e({}, this.k()),
                    {},
                    {
                        order_group_sn: h,
                        group_avatar: (0, i.c7)().avatar,
                        is_group_buy: !!u
                    }
                ),
                showShare: true
            });
            this.scene = (1 === c ? 14 : 8) || this.scene;
        },
        onLoadNoLogin(e) {
            this.timelineQuery = (0, i.dB)(e) || {};
            if (1154 === getApp().globalData.$scene) {
                (0, i.K)({
                    type: 'share_to_friend_circle',
                    tags: {
                        shareToFriendCircle: 'openSimpleChainDetail'
                    }
                });
                this.s({
                    rawActivityNo: e.collection_activity_no
                });
                this.s({
                    isFromFriendCircle: true
                });
            }
            if ('1' === this.timelineQuery.is_to_activity && !this.isFromFriendCircle) {
                (0, i.K)({
                    type: 'share_to_friend_circle',
                    tags: {
                        shareToFriendCircle: 'openChainDetail'
                    }
                });
                var { _x_ref_share_src: t, timeline_avatar: a, timeline_title: o, timeline_user_name: s } = this.timelineQuery;
                (0, i.bK)(e.collection_activity_no, {
                    activityParams: {
                        timeline_avatar: a,
                        timeline_title: o,
                        timeline_user_name: s,
                        _x_ref_share_src: t
                    },
                    isReload: true
                });
            }
        },
        onAddToFavorites() {
            var { isShare: e, collectionActivityNo: t } = this;
            return this.settleShareQuery({
                from: o.h.FAVOR,
                isShare: e,
                collectionActivityNo: t
            });
        },
        onShareTimeline() {
            (0, i.K)({
                type: 'share_multi_card',
                tags: {
                    shareToFriendCircle: 'chainDetail'
                }
            });
            var { title: e, organizer: t, userInfo: a } = this;
            var { collection_activity_no: o, timeline_user_name: r, timeline_title: n } = this.timelineQuery;
            var c = '';
            var l = (this.imageTextVos || []).find((e) => e.type === s.M.POSTER || e.type === s.M.THUMBNAIL);
            if (l) {
                var { type: h, content: u, contentList: p } = l;
                c = h === s.M.POSTER ? u : p[0];
            }
            if (!c) {
                var d = (this.goodsInfoWithSkuVoList || []).find((e) => {
                    var t;
                    return null === (t = null == e ? void 0 : e.picUrlList) || void 0 === t ? void 0 : t.length;
                });
                c = (0, i.k)(d, 'picUrlList.0');
            }
            var m = {
                scene_user_no: '',
                collection_activity_no: o,
                is_to_activity: 1,
                timeline_user_name: r || a.nickName || '',
                timeline_avatar: c || t.avatar || '',
                timeline_title: n || e || '',
                _x_ref_share_src: (0, i.k)(this, '$currentPage.pageProperties.page_sn') + '_menu_shareTimeline'
            };
            return {
                title: m.timeline_user_name + '邀请你参团:' + m.timeline_title,
                query: (0, i.j_)(m),
                imageUrl: m.timeline_avatar
            };
        },
        preOnshareAppMessage(t) {
            var a = this.zpSelectComponent('#activity-detail');
            var s = a && a.getPaySuccessShareInfo(t);
            if (s) {
                return s;
            }
            var {
                imageUrl: r = '',
                shareText: n = '',
                goodsShareImage: l,
                goodsShareTitle: h,
                shareGoodsId: u,
                title: p = '',
                trackShareStatus: d = {},
                orderGroupSn: m,
                isGroupBuy: y,
                isShare: v,
                wxActivityId: _,
                organizer: g
            } = this;
            var { collectionActivityNo: S, subActivityType: f } = this;
            var T = g.isOfficialShowUser ? 2 : 1;
            var I = this.getRefShareSrc(t);
            S = S || this.$query.collectionActivityNo || this.$query.collection_activity_no;
            var { shareType: A, type: C, currentIndex: b = 0, sharePosition: k } = (0, i.g)(t);
            var L = (0, i.g)(t, 'info') || {};
            var { goodsInfoWithSkuVoList: P = [] } = this;
            var N = P[0] || {};
            var { goodsCover: M, picUrlList: E } = N || {};
            var O = this.imageTextVos.find((e) => 1 === e.type || 2 === e.type) || {
                content: ''
            };
            var R = 'string' == typeof O.content ? O.content : O.content[0];
            var D = e(
                e({}, w),
                {},
                {
                    trackShareRouterPosition: A ? 'bottomSharePanel' : 'topShare',
                    trackShareStatus: d,
                    imageUrl: r || R || M || (E && E[0]) || i.et,
                    title: L.title || n || p || N.goodsName || i.eu,
                    path: i.L.activity,
                    params: e(
                        e({}, this.k()),
                        {},
                        {
                            collection_activity_no: S,
                            _x_ref_share_src: I,
                            skeleton_style: T
                        }
                    ),
                    subActivityType: f
                }
            );
            (0, i.g3)(v === o.I.SELF, _);
            if (u) {
                D = e(
                    e({}, L),
                    {},
                    {
                        trackShareRouter: i.L.chainDetail,
                        imageUrl: (0, i.k)(this.shareGoodsImgs || {}, u + '.imageUrl') || L.imageUrl || l || i.et,
                        title: (0, i.k)(this.shareGoodsImgs || {}, u + '.shareText') || L.title || h || i.eu,
                        path: i.L.activity,
                        params: e(
                            e({}, this.k()),
                            {},
                            {
                                collection_activity_no: S,
                                goods_id: u,
                                is_group_buy: y,
                                order_group_sn: m || '',
                                group_avatar: (0, i.c7)().avatar,
                                _x_ref_share_src: I,
                                skeleton_style: T
                            }
                        ),
                        subActivityType: f
                    }
                );
            }
            if ('menu' === t.from) {
                return this.aci(t, c.S.CHAIN_DETAIL_MENU);
            }
            if (C) {
                var x = {};
                switch (C) {
                    case i.gn.helpLottery:
                        this.$prepareShare(
                            {
                                card: {
                                    subActivityType: f
                                }
                            },
                            i.gn.helpLottery
                        );
                        x = this.$share({
                            type: i.gn.helpLottery,
                            extUrlParams: {
                                _x_ref_share_src: I,
                                skeleton_style: T
                            }
                        });
                        break;
                    case i.gn.multiShareTemplate:
                        x = this.ack(C, b, {
                            extUrlParams: {
                                _x_ref_share_src: I,
                                skeleton_style: T
                            }
                        });
                        this.acQ();
                        break;
                    case i.gn.chainDetailTopShare:
                        x = this.aci(t, c.S.CHAIN_DETAIL_TOP_SHARE);
                        break;
                    case 'recFeeds':
                        var { imageUrl: $, path: G, shareResult: U, params: H } = L;
                        this.$prepareShare(
                            {
                                card: {
                                    imageUrl: $ || i.et,
                                    title: (null == U ? void 0 : U.shareText) || i.gj,
                                    path: G || i.L.activity,
                                    params: e(
                                        e({}, H),
                                        {},
                                        {
                                            origin_activity_no: S
                                        }
                                    )
                                }
                            },
                            C
                        );
                        x = this.$share({
                            type: C,
                            extUrlParams: {
                                _x_ref_share_src: I,
                                _x_rec_universal_src: '90'
                            }
                        });
                        break;
                    default:
                        this.$prepareShare(
                            {
                                card: {
                                    subActivityType: f
                                }
                            },
                            i.gn[C]
                        );
                        x = this.$share({
                            type: i.gn[C],
                            extUrlParams: {
                                _x_ref_share_src: I,
                                skeleton_style: T
                            }
                        });
                }
                if (!(0, i.aE)(x)) {
                    return x;
                }
            } else if ([c.S.CREATE_ACTIVITY_SUCCESS].includes(k)) {
                this.shareExtParams = {
                    share_position: k,
                    _x_ref_share_src: I
                };
                var q = this.ach({
                    extUrlParams: {
                        _x_ref_share_src: I,
                        skeleton_style: T
                    }
                });
                if (!(0, i.aE)(q)) {
                    return q;
                }
            }
            return i.gk.call(
                this,
                {},
                {
                    scene: this.scene,
                    shareinfo: D
                }
            );
        },
        ach(e) {
            if (void 0 === e) {
                e = {};
            }
            var { shareGoodsInfo: t } = this;
            var a = this.$shareInfoMessageMap[i.gn.multiShareTemplate] || {};
            var o = (0, i.k)(a, 'shareImages') || [];
            var s = o.findIndex((e) => 'activity_card_marketing_sense' === e.name);
            var r = 'activity_card_one_pic';
            var { goodsList: n = [], imageList: c = [] } = t || {};
            if (n.length >= 6 || c.length >= 6) {
                r = 'activity_card_six_pic';
            }
            s = Math.max(
                o.findIndex((e) => e.name === r),
                0
            );
            return this.ack(i.gn.multiShareTemplate, s, e);
        },
        aci(e, t) {
            var { $shareInfoMessageMap: a = {}, subActivityType: o, organizer: s } = this;
            var r = s.isOfficialShowUser ? 2 : 1;
            var n = a[i.gn.multiShareTemplate] || {};
            var { url: l = '', name: h = '' } = this.acj(t) || {};
            (0, i.c5)(n, 'params' + ['ktt_share_style'], h);
            n.subActivityType = o;
            var u = this.getRefShareSrc(e);
            var p = this.$share({
                type: i.gn.multiShareTemplate,
                extUrlParams: {
                    _x_ref_share_src: u,
                    skeleton_style: r
                },
                position: t === c.S.CHAIN_DETAIL_MENU ? 'menu' : t,
                logExtParams: {
                    share_text: n.title,
                    ktt_share_style: h,
                    share_position: t
                }
            });
            p.imageUrl = l || p.imageUrl;
            return p;
        },
        acj(e) {
            var { $shareInfoMessageMap: t = {} } = this;
            var a = (0, i.k)(t, i.gn.multiShareTemplate + '.shareImages') || [];
            var o = N[e] || [];
            if (e === c.S.CHAIN_DETAIL_TOP_SHARE) {
                o = C;
            }
            var s;
            var r = function (e) {
                var t = a.find((t) => t.name === e);
                if (t) {
                    return {
                        v: t
                    };
                }
            };
            for (var n of o) {
                if ((s = r(n))) {
                    return s.v;
                }
            }
            return {};
        },
        getActivityNo() {
            var { collectionActivityNo: e = '', collection_activity_no: t = '' } = this.$query || {};
            return e || t || this.collectionActivityNo;
        },
        ack(e, t, a) {
            if (void 0 === t) {
                t = 0;
            }
            if (void 0 === a) {
                a = {};
            }
            var o = this.$shareInfoMessageMap[i.gn[e]] || {};
            var { url: s, name: r } = (0, i.k)(o, 'shareImages[' + t + ']') || {};
            (0, i.c5)(o, 'params.' + ['ktt_share_style'], r);
            o.subActivityType = this.subActivityType;
            var n = {
                share_text: o.title,
                ktt_share_style: r,
                share_position: (0, i.k)(o, 'sharePosition') || c.S.ACTIVITY_DETAIL_BOTTOM
            };
            var l = this.$share({
                type: e,
                logExtParams: n,
                extUrlParams: a.extUrlParams || {}
            });
            l.imageUrl = s || l.imageUrl || i.et;
            l.title = l.title || this.title || i.gj;
            l.path ||
                (l.path = (0, i.eG)(i.L.index, {
                    collection_activity_no: this.getActivityNo()
                }));
            (0, i.K)({
                type: 'share_multi_card',
                tags: {
                    multiShare: t
                }
            });
            return l;
        },
        onShareAppMessage(e) {
            var { collectionActivityNo: t = '', collection_activity_no: a = '' } = this.$query || {};
            var o = t || a || this.collectionActivityNo;
            var s = {
                imageUrl: i.et,
                title: i.eu,
                path: i.L.activity + '?collection_activity_no=' + o
            };
            var r = {};
            try {
                return !(r = this.preOnshareAppMessage(e)).path ||
                    (-1 === r.path.indexOf(i.L.activity) && -1 === r.path.indexOf(i.L.index)) ||
                    -1 === r.path.indexOf('collection_activity_no') ||
                    -1 === r.path.indexOf(o)
                    ? (this.$errorV2({
                          name: 'chainDetail_shareInfo_error',
                          data: {
                              shareResult: r
                          },
                          errorCode: 17723200
                      }),
                      s)
                    : r;
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                this.$error({
                    msg: 'chainDetail preOnshareAppMessage error',
                    e: e
                });
                return s;
            }
        },
        orderManage() {
            var { collectionActivityNo: e, isSetMentionCommision: t } = this;
            if (this.checkPerm('order_management')) {
                (0, i.ce)();
                (0, i.y)({
                    page_el_sn: i.a1.chainOrderBtnEle
                });
                (0, i.O)({
                    url: i.L.orderManage,
                    params: {
                        collection_activity_no: e,
                        is_set_mention_commission: t ? 1 : ''
                    }
                });
            }
        },
        incomeStatistic() {
            this.hideFrequencyShow(17, {
                count: 3
            });
            this.viewGroupbalance
                ? ((0, i.y)({
                      page_el_sn: i.a1.chainStatisticBtnEle
                  }),
                  this.acW())
                : (0, i.h)({
                      title: '无权限，请联系团长开通',
                      icon: 'none'
                  });
        },
        closeSkuSelector() {
            this.s({
                showSkuSelector: false
            });
        },
        closeSharePanel() {
            this.s({
                showShare: false,
                goodsShareImage: '',
                goodsShareTitle: ''
            });
        },
        acl() {
            (0, i.O)({
                url: i.L.stockManageV3
            });
        },
        acm() {
            if (!this.canCreateModifyGroup) {
                return this.$showToast({
                    title: '无权限，请联系团长开通'
                });
            }
            this.forwardCreateChain();
        },
        acn() {
            if (!this.canCreateModifyGroup) {
                return this.$showToast({
                    title: '无权限，请联系团长开通'
                });
            }
            var { subsideyStrategyInfo: e } = this;
            e.popUps
                ? (this.s({
                      showSubsidyStrategyDialog: true
                  }),
                  (this.isPublish = true))
                : this.aco();
        },
        aco: (0, i._)(function () {
            var that = this;
            return (0, i.G)(
                (0, i.o)(
                    function () {
                        that.$showLoading({
                            title: '发布中',
                            mask: true
                        });
                        return (0, i.f)(
                            (0, i.b)(
                                e(
                                    e({}, o.F),
                                    {},
                                    {
                                        data: {
                                            activity_no: that.params.collection_activity_no
                                        }
                                    }
                                )
                            ),
                            function () {
                                that.$hideLoading();
                                that.abZ();
                                that.openShareDialog();
                            }
                        );
                    },
                    function () {
                        return (0, i.f)((0, i.cP)(1500), function () {
                            that.$hideLoading();
                        });
                    }
                )
            );
        }),
        abo() {
            this.s({
                isSubscribed: true
            });
            this.acp();
        },
        abp() {
            this.s({
                status: i.M.DOING
            });
        },
        handleActivityStop(e) {
            var t = (0, i.g)(e, 'endTime');
            setTimeout(() => {
                uni.startPullDownRefresh();
            }, 200);
            if (t === this.endTime) {
                this.s({
                    status: i.M.STOPPED
                });
            }
        },
        acp: (0, i._)(function () {
            var that = this;
            var { collection_activity_no: a } = that.params;
            return (0, i.G)(
                (0, i.o)(function () {
                    return (0, i.f)(
                        (0, i.b)(
                            e(
                                e({}, l.g),
                                {},
                                {
                                    data: {
                                        collectionActivityNo: a
                                    }
                                }
                            )
                        ),
                        function (e) {
                            var {
                                result: { subscribedNum: i = 0 }
                            } = e;
                            that.s({
                                subscribedNum: i
                            });
                        }
                    );
                }, i.q)
            );
        }),
        acq(e) {
            var { status: t, helpSellActivityNo: a } = e;
            if ([i.cn.CAN_SELL, i.cn.HAS_SELL, i.cn.CAN_SHARE_SELL, i.cn.HAS_SHARE_SELL].includes(t)) {
                this.s({
                    helpSellCopyActivity: e,
                    showManagerHelpSellEntry: true,
                    managerHasHelpSell: t === i.cn.HAS_SELL || t === i.cn.HAS_SHARE_SELL,
                    managerHelpSellActivityNo: a
                });
            }
        },
        acr() {
            var { collectionActivityNo: e, managerHelpSellActivityNo: t } = this;
            if (t) {
                return (0, i.bK)(t, {
                    isSelf: true,
                    activityParams: {
                        scene_user_no: (0, i.ae)()
                    }
                });
            }
            (0, i.bK)(e, {
                activityParams: {
                    can_manager_help_sell: 1,
                    scene_user_no: (0, i.ae)()
                }
            });
        },
        abs() {
            i.J.trigger(165);
        },
        loadBubble(e) {
            _.l.call(this, e, {
                needCutName: true
            });
        },
        goToChat() {
            var { topShareBlockShareTrackingInfo: e, userInfo: t } = this;
            var { userNo: a } = this.organizer;
            p.g.call(this, a, t.userNo);
            (0, i.y)({
                page_el_sn: e.chat
            });
        },
        queryPlatFormSubsidy() {
            (0, i.c4)({
                data: {
                    source: r.S.RESTART
                }
            })
                .then((e) => {
                    var { popUps: t, packetPopUpsVo: i } = e.result || {};
                    if (t) {
                        this.s({
                            subsideyStrategyInfo: {
                                popUps: t,
                                info: i || {}
                            }
                        });
                    }
                })
                .catch(i.e);
        },
        acs() {
            this.s({
                showRedPacketDetail: false
            });
        },
        act: (0, i._)(function (e) {
            var that = this;
            if (e) {
                return (0, i.G)(
                    (0, i.o)(function () {
                        return (0, i.f)(
                            (0, o.G)({
                                data: {
                                    activity_no: e
                                }
                            }),
                            function (e) {
                                var { aggregateInfoList: a = [] } = e.result || {};
                                var o = (0, i.k6)(a);
                                that.s(o);
                            }
                        );
                    }, i.q)
                );
            }
        }),
        queryVipAndPointInfo: (0, i._)(function () {
            var that = this;
            var { isSelf: t, organizer: a } = that;
            return (0, i.f)((0, S.q)(t, a.userNo), function (t) {
                that.ag(t);
            });
        }),
        checkShow: (0, i._)(function () {
            var that = this;
            var { activityType: t } = that;
            var a = [];
            if (that.$query.order_group_sn || that.$scene_activity_no || ![i.cm.DISTRIBUTION, i.cm.SHRAE_HELP_SELL, i.cm.SUPPLY_CHAIN].includes(t)) {
                a.push(9);
            }
            if (that.$isGroupAdmin) {
                a.push(17);
            }
            return (0, i.a8)(
                that.checkFrequencyShow({
                    excludes: a
                })
            );
        }),
        acu: (0, i._)(function () {
            var that = this;
            return (0, i.f)(that.hideFrequencyShow(9), function () {
                that.aca(true);
            });
        }),
        acv() {
            this.hideFrequencyShow(17, {
                immediate: false
            });
        },
        closeSubscribeDialog() {
            this.s({
                showSubscribeDialog: false
            });
        },
        getActivityLevelGray: (0, i._)(function () {
            var that = this;
            var a = that.$query.collection_activity_no || '';
            var o = ['custom_display_text', 'goods_limit_buy_num', 'risk_management_article'];
            if (a && o.length) {
                return (0, i.G)(
                    (0, i.o)(
                        function () {
                            return (0, i.f)(
                                that.n({
                                    collectionActivityNo: a,
                                    keyList: o
                                }),
                                function (i) {
                                    i = i || {};
                                    var { riskManagementArticle: a, customDisplayText: o, goodsLimitBuyNum: s } = i || {};
                                    var r = {
                                        goodsLimitBuyNum: s || d.L,
                                        hidePositiveInfo: false,
                                        riskManagementArticle: a
                                    };
                                    if (o) {
                                        r = e(
                                            e({}, r),
                                            {},
                                            {
                                                disableDefaultSpec: o.disable_default_spec,
                                                isSetCustomText: true,
                                                submitButtonText: o.pay_btn_text,
                                                customDisplayText: o
                                            }
                                        );
                                    }
                                    that.s(r);
                                }
                            );
                        },
                        function (e) {
                            that.$error({
                                e: e,
                                msg: 'fail: get activity level gray'
                            });
                        }
                    )
                );
            }
        }),
        acw() {
            this.$click({
                page_el_sn: i.j5.contactSupply
            });
            var { viewSupplyInfo: e } = this;
            e
                ? i.gr.call(this, {
                      toUserNo: this.supplyInfo.supplyUserNo,
                      contactUrl: this.enterpriseWeChatContactUrl
                  })
                : (0, i.h)({
                      title: '无权限，请联系团长开通'
                  });
        },
        acx() {
            if ('false' !== uni.getStorageSync('92')) {
                this.s({
                    activityManageNewFeatureTips: true
                });
            }
        },
        acy() {
            this.s({
                showCouponRecordPanel: true,
                couponType: i.ak.NEW_COMMER
            });
        },
        acz() {
            this.s({
                showCouponRecordPanel: true,
                couponType: i.ak.SUPERISE_COUPON
            });
        },
        acA() {
            this.s({
                showCouponRecordPanel: false
            });
        },
        xj() {
            this.s(
                {
                    showCouponRecordPanel: false
                },
                () => {
                    this.abm();
                }
            );
        },
        handleGoMyMemberCard() {
            var { userNo: e } = this.organizer || {};
            if (e) {
                (0, i.O)({
                    url: i.L.myMembershipCards,
                    params: {
                        group_owner_user_no: e
                    }
                });
            }
        },
        handleGoToPointMall() {
            var { userNo: e } = this.organizer || {};
            if (e) {
                (0, i.T)({
                    pageName: 'ktt_point_mall',
                    params: {
                        owner_user_no: e
                    }
                });
            }
        },
        acB() {
            var e = i.w.getStorageSync('84');
            var t = !e;
            if (e) {
                var { skipIn7Day: a = false, count: o = 0, lastShowTime: s = Date.now() } = e || {};
                t = a ? Date.now() - s > 604800000 : !(s > (0, i.fE)()) || o < 2;
            }
            this.s({
                showRecPanelFromStorage: t
            });
        },
        acC() {
            this.ab0();
            var e = this.getActivityNo();
            (0, i.O)({
                url: i.L.activityFeaturedMaterial,
                params: {
                    collection_activity_no: e
                }
            });
        },
        topShareCreatePoster() {
            this.topShareComponent || (this.topShareComponent = this.zpSelectComponent('#top-share'));
            if (this.topShareComponent) {
                this.topShareComponent.createPoster();
            }
        },
        abD() {
            var { SDKVersion: t } = (0, i.b4)();
            var a = (0, i.aK)(t, '2.14.3') >= 0;
            var { topShareBlockShareTrackingInfo: o, subActivityType: s, shareParams: r } = this;
            if (s === i.S.ACG_GOODS) {
                this.s({
                    shareParams: e(
                        e({}, r),
                        {},
                        {
                            shareScene: 120
                        }
                    )
                });
            }
            if (a) {
                this.$click({
                    page_el_sn: o.poster,
                    extParams: {
                        activity_no: o.activityNo
                    }
                });
                var n = this.$share({
                    type: i.gn.multiShareTemplate,
                    extUrlParams: {
                        _x_ref_share_src: 'poster'
                    }
                });
                var { path: c = '' } = n || {};
                c = c.replace('ref_share_channel=message', 'ref_share_channel=poster');
                this.bV(this.shareParams, c);
            } else {
                this.topShareCreatePoster();
            }
        },
        acD() {
            var { topShareBlockShareTrackingInfo: e } = this;
            this.$click({
                page_el_sn: e.share,
                extParams: {
                    activity_no: e.activityNo
                }
            });
        },
        acE(e) {
            var { select: t, hasAction: a } = (0, i.g)(e);
            this.s({
                showRecommendPanel: false
            });
            var { count: o = 0 } = i.w.getStorageSync('84') || {};
            var s = {
                lastShowTime: Date.now()
            };
            t ? (s.skipIn7Day = true) : a || (s.count = o + 1);
            uni.setStorage({
                key: '84',
                data: s
            });
        },
        acF() {
            (0, o.z)()
                .then((e) => {
                    if (e) {
                        this.s({
                            showTransMomentsRemind: (0, i.k)(e, 'result')
                        });
                    }
                })
                .catch(i.e);
        },
        refreshFormatMomentsInfoList() {
            this.loadFeaturedMaterial({
                needParent: true
            });
            this.queryMomentsWithKtt();
        },
        acG() {
            this.$click({
                page_el_sn: i.a1.wxGroupStatistic
            });
            this.viewDataToday
                ? (0, i.O)({
                      url: i.L.groupChatData,
                      params: {
                          wx_open_gid: this.wxOpenGid
                      }
                  })
                : (0, i.h)({
                      title: '无权限，请联系团长开通',
                      icon: 'none'
                  });
        },
        acH() {},
        acI() {
            uni.setStorage({
                key: '99',
                data: 1
            });
            this.s({
                hasShownGroupChatDataHint: true
            });
        },
        acJ() {
            var e = uni.getStorageSync('99');
            this.s({
                hasShownGroupChatDataHint: !!e
            });
        },
        acK() {
            (0, i.O)({
                url: i.L.subscribeRedPacket,
                params: {
                    red_account_type: 2,
                    is_from_community_chain_detail: '1'
                }
            });
            i.J.listenOnce(295, () => {
                this.s({
                    showSubscribeRedPacketGuide: false
                });
            });
        },
        hideSkeletonImg() {
            this.s({
                showSkeletonImg: false
            });
        },
        nvBackOrReloadToIndex() {
            (0, i.an)();
        },
        acL() {
            this.$impr({
                page_el_sn: i.a1.helpSellInviteEle
            });
        },
        acM() {
            this.$impr({
                page_el_sn: 9134288
            });
        },
        acN() {
            var { parentGroupMomentsList: e, featuredMaterialList: t } = this;
            var i = t.concat(e).reduce((e, t) => {
                var { momentsResourceList: i } = t;
                if (i) {
                    e = e.concat(i);
                }
                return e;
            }, []);
            var a = i.length;
            this.s({
                displayMementsResource: i.slice(0, a > 9 ? 9 : a > 4 ? 4 : 1)
            });
        },
        acO() {
            var e = this.showShareMomentsGuide;
            this.s({
                showShareMomentsGuide: !e
            });
        },
        addMaterialShowcallback() {
            this.$addNextShowCallback(() => {
                this.refreshFormatMomentsInfoList();
            });
        },
        acP() {
            this.addMaterialShowcallback();
            this.$click({
                page_el_sn: i.a1.shareMomentsGuide
            });
            if (this.showShareMomentsGuide) {
                this.acO();
            }
            (0, i.O)({
                url: i.L.activityFeaturedMaterial,
                params: {
                    collection_activity_no: this.collectionActivityNo,
                    only_share_btn: 1
                }
            });
        },
        acQ() {
            var { relatedMmpMoments: e, displayMementsResource: t } = this;
            if (e && (null == t ? void 0 : t.length)) {
                this.$addNextShowCallback(() => {
                    this.acO();
                });
            }
        },
        acR(e) {
            this.acQ();
            this.d1(e);
        },
        acS() {
            var { showAddMomentsDialog: e } = this;
            this.s({
                showAddMomentsDialog: !e
            });
        },
        acT() {
            this.isSyncSupplyGoods = true;
            this.modifyCurActivity();
        },
        acU: (0, i._)(function (e) {
            var t;
            var that = this;
            var { needUpdate: o, skuSpecStatus: s } = e || {};
            var r = null;
            o && s
                ? (r = {
                      title: '部分商品存在新增规格，是否同步',
                      content: '同步后可丰富团购商品，顾客更容易下单',
                      confirmText: '去同步'
                  })
                : (null === (t = that.goodsInfoWithSkuVoList) || void 0 === t ? void 0 : t.some((e) => e.isFixCostIllegal)) &&
                  (r = {
                      title: '部分商品上次未保存成功，请重新编辑再次提交',
                      confirmText: '去编辑'
                  });
            return (0, i.D)(function () {
                if (r) {
                    return (0, i.f)(that.$showModal(r), function (e) {
                        if (e.confirm) {
                            that.modifyCurActivity();
                        }
                    });
                }
            });
        }),
        acV() {
            this.$click({
                page_el_sn: i.a1.highPotentialUserBtn
            });
            this.acW(true);
        },
        acW(e) {
            if (void 0 === e) {
                e = false;
            }
            var { collectionActivityNo: t, activityType: a, isSetMentionCommision: o } = this;
            if (e) {
                (0, i.O)({
                    url: i.L.potentialUser,
                    params: {
                        collection_activity_no: t
                    }
                });
            } else {
                var s = a === i.cm.SHRAE_HELP_SELL;
                (0, i.O)({
                    url: i.L.newIncomeStatistic,
                    params: {
                        collection_activity_no: t,
                        activity_type: a,
                        is_set_mention_commission: o ? '1' : '',
                        is_share_help_captain: s ? '1' : ''
                    }
                });
            }
        },
        acX: (0, i._)(function () {
            var that = this;
            var { collection_activity_no: t } = that.params || that.$query;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt/papeete/activity/query_activity_potential_tag',
                        data: {
                            activity_no: t
                        }
                    })
                    .catch(i.e),
                function (t) {
                    var { result: i } = t || {};
                    that.s({
                        showFixedWidgetEntry: true
                    });
                    if (i && i.potential_tag_v2) {
                        that.fixedIconShow({
                            detail: {
                                highPotentialUser: true
                            }
                        });
                    }
                }
            );
        }),
        acY(e) {
            var { saveImgSelect: t } = (0, i.g)(e);
            if (t && this.shareSaveImgList) {
                this.$click({
                    page_el_sn: 9302886
                });
                return (0, i.eH)({
                    list: (this.shareSaveImgList || []).map((e) => ({
                        url: e,
                        isVideo: false,
                        needDownload: true
                    })),
                    successToast: '图片已保存至相册，可在微信直接分享'
                });
            }
        },
        C1: (0, i._)(function (e) {
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/live_show/query_user_live_show',
                        $c: true,
                        $s: true,
                        $e: true,
                        data: {
                            userNo: e
                        }
                    })
                    .catch(i.e),
                function (e) {
                    var a = (0, i.k)(e, 'result.liveInfoV2Vo.roomId');
                    if (a) {
                        that.s({
                            roomId: a
                        });
                    }
                }
            );
        }),
        acZ() {
            (0, i.O)({
                url: i.L.luckyOrderDetail,
                params: {
                    assist_order_free_sn: this.assistOrderFreeSn
                }
            });
        },
        handleAcgSchedule() {
            this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-detail'));
            if (this.activityComponent) {
                this.activityComponent.handleShowActivityGoodsPanel();
            }
        },
        abO() {
            var { collectionActivityNo: e } = this;
            this.s({
                showShareTips: false
            });
            i.w.setStorageSync('activity_share_tips', JSON.stringify(t({}, e, 1)));
        },
        abP(e) {
            var t = 9 === e;
            this.isAcgTheme = t;
            (0, i.b5)((0, i.eN)(t));
        },
        abQ() {
            this.$showToast({
                title: '暂不支持分享'
            });
        }
    }
});
</script>
<style>
.bdu {
    align-items: center;
    display: flex;
    justify-content: flex-end;
    position: absolute;
    width: 100%;
}
.bdu .bdv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/03c8.png.slim.png');
}
.bdu .bdv,
.bdu .bdw {
    background-repeat: no-repeat;
    background-size: contain;
    height: 64rpx;
    width: 64rpx;
}
.bdu .bdw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3451.png');
}
.bdu .bdx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/dcfb.png.slim.png');
}
.bdu .bdx,
.bdu .bdy {
    background-color: initial;
    background-repeat: no-repeat;
    background-size: contain;
    height: 64rpx;
    margin-left: 16rpx;
    width: 64rpx;
}
.bdu .bdy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/hx/5e472d.png.slim.png');
}
.bdu .b- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/474e.png.slim.png');
}
.bdu .b-,
.bdu .bdz {
    background-color: initial;
    background-repeat: no-repeat;
    background-size: contain;
    height: 64rpx;
    margin: 0 0 0 16rpx;
    width: 64rpx;
}
.bdu .bdz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/hx/783b55.png.slim.png');
}
.bdu.bd0 .bdv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b9ea.png.slim.png');
}
.bdu.bd0 .bdv,
.bdu.bd0 .bdw {
    backdrop-filter: blur(2px);
    border-radius: 32rpx;
}
.bdu.bd0 .bdw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d58b.png');
}
.bdu.bd0 .bdx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/38ee.png.slim.png');
}
.bdu.bd0 .bdx,
.bdu.bd0 .bdy {
    backdrop-filter: blur(2px);
    border-radius: 32rpx;
}
.bdu.bd0 .bdy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/hx/5e472d.png.slim.png');
}
.bdu.bd0 .b- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c7f3.png.slim.png');
}
.bdu.bd0 .b-,
.bdu.bd0 .bdz {
    backdrop-filter: blur(2px);
    border-radius: 32rpx;
}
.bdu.bd0 .bdz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/hx/783b55.png.slim.png');
}
.bd1 {
    background-color: #fff;
    height: 100vh;
    opacity: 1;
    overflow: hidden;
    pointer-events: none;
    position: absolute;
    transition: opacity 0.35s ease-in-out;
    width: 750rpx;
    will-change: opacity;
    z-index: 9999;
}
.bd1.t6 {
    opacity: 0;
}
.bd1.os {
    display: none;
}
.bd1 .bd2 {
    height: 400rpx;
    width: 750rpx;
}
.bd1 .bd2.s3 {
    height: 600rpx;
}
.bd1 .bd2 {
    background: #ededed;
}
.bd1 .bd3 .bd4 {
    background: #f5f5f5;
    border-radius: 10rpx;
    height: 20rpx;
}
.bd1 .bd3 .bd5 {
    background-image: linear-gradient(180deg, hsla(0, 0%, 100%, 0), #f8f8f8 40rpx, #fff 98%);
    margin-top: -40rpx;
    padding: 0 24rpx;
}
.bd1 .bd3 .bd6 {
    background-image: linear-gradient(1deg, hsla(0, 0%, 96%, 0.38), #fff 60%, hsla(0, 0%, 100%, 0.84));
    border-radius: 16rpx;
    height: 274rpx;
    padding: 24rpx;
}
.bd1 .bd3 .bd6 .bd7 {
    justify-content: space-between;
}
.bd1 .bd3 .bd6 .bd7,
.bd1 .bd3 .bd6 .bd8 {
    align-items: center;
    display: flex;
}
.bd1 .bd3 .bd6 .bd8 .bd9 {
    background: #f5f5f5;
    border-radius: 8rpx;
    height: 72rpx;
    width: 72rpx;
}
.bd1 .bd3 .bd6 .bd8 .bd_ {
    margin-left: 18rpx;
}
.bd1 .bd3 .bd6 .bd8 .bd_ .alw {
    width: 340rpx;
}
.bd1 .bd3 .bd6 .bd8 .bd_ .bd- {
    margin-top: 16rpx;
    width: 238rpx;
}
.bd1 .bd3 .bd6 .bea .btn {
    background: #f5f5f5;
    border-radius: 8rpx;
    height: 44rpx;
    width: 108rpx;
}
.bd1 .bd3 .bd6 .bea .beb {
    margin-top: 12rpx;
}
.bd1 .bd3 .bd6 .gi {
    align-items: center;
    display: flex;
    margin-top: 14rpx;
}
.bd1 .bd3 .bd6 .gi .a02 {
    margin-right: 8rpx;
    width: 96rpx;
}
.bd1 .bd3 .bd6 .bec {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 48rpx;
}
.bd1 .bd3 .bd6 .bec .bed {
    width: 312rpx;
}
.bd1 .bd3 .bee {
    background-color: #fff;
    padding: 40rpx 24rpx 0;
}
.bd1 .bd3 .ek .bef {
    margin-top: 24rpx;
    width: 238rpx;
}
.bd1 .bd3 .beg {
    background: #f7f7f7;
    border-radius: 8rpx;
    height: 128rpx;
    margin-top: 24rpx;
}
.bd1 .bd3 .beh {
    margin-top: 24rpx;
    width: 238rpx;
}
.bd1 .bd3 .bei {
    background: #f7f7f7;
    border-radius: 8rpx;
    height: 610rpx;
    margin-top: 40rpx;
}
.bd1 .bej {
    background: #fff;
    border-radius: 10rpx;
    height: 20rpx;
}
.bd1 .bek {
    background-color: #efefef;
    height: 612rpx;
    padding-top: 426rpx;
}
.bd1 .bek .bel {
    padding: 0 32rpx 42rpx;
}
.bd1 .bek .alu {
    justify-content: space-between;
}
.bd1 .bek .alu,
.bd1 .bek .bem {
    align-items: center;
    display: flex;
}
.bd1 .bek .bem .bd9 {
    background: #fff;
    border-radius: 8rpx;
    height: 72rpx;
    width: 72rpx;
}
.bd1 .bek .bem .alw {
    margin-left: 16rpx;
    width: 194rpx;
}
.bd1 .bek .ben {
    align-items: center;
    display: flex;
}
.bd1 .bek .ben .btn {
    background: #fff;
    border-radius: 8rpx;
    height: 44rpx;
    width: 96rpx;
}
.bd1 .bek .ben .beb {
    margin-left: 12rpx;
}
.bd1 .bek .ah- {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 48rpx;
}
.bd1 .bek .ah- .beo {
    width: 282rpx;
}
.bd1 .bek .ah- .bep {
    align-items: center;
    display: flex;
}
.bd1 .bek .ah- .bep .beq {
    margin-left: 16rpx;
    width: 64rpx;
}
.bd1 .ber {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 14rpx;
    height: 20rpx;
}
.bd1 .bes {
    background: #fff;
    border-radius: 16rpx 16rpx 0 0;
    padding: 40rpx 32rpx 72rpx;
    position: relative;
    top: -12rpx;
}
.bd1 .bes .bet {
    width: 638rpx;
}
.bd1 .bes .beu {
    margin-top: 24rpx;
    width: 282rpx;
}
.bd1 .bes .bev {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 128rpx;
    margin-top: 24rpx;
}
.bd1 .bes .bew {
    margin-top: 24rpx;
    width: 282rpx;
}
.bd1 .bes .bei {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 644rpx;
    margin-top: 24rpx;
}
@keyframes price-list-ani {
    from {
        transform: translateY(0);
    }
    to {
        transform: translateY(-36rpx);
    }
}
@keyframes uv-list-ani {
    from {
        transform: translateY(0);
    }
    to {
        transform: translateY(-24rpx);
    }
}
page {
    background: #f5f5f5;
    min-height: 100vh;
}
.tt {
    height: 100vh;
    position: relative;
    width: 100vw;
}
.tt .aqf {
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    margin-top: 48rpx;
    text-align: center;
    width: 176rpx;
}
.bhl {
    height: 24rpx;
}
v,
view {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
.customer-bg-container {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    height: 400rpx;
    position: relative;
}
.customer-bg-container.s3 {
    height: 600rpx;
}
.bho {
    background-color: rgba(0, 0, 0, 0.7);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
    z-index: 1000;
}
.bho .bhp {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    position: absolute;
    right: 32rpx;
    top: 312rpx;
}
.bho .bhq {
    display: block;
    height: 118rpx;
    width: 26rpx;
}
.bho .bhr {
    color: #fff;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 44rpx;
    margin-top: 30rpx;
}
.bho .bhs {
    background: #07c160;
    border-radius: 8rpx;
    color: #ededed;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 32rpx;
    text-align: center;
    width: 246rpx;
}
.bho .bhs,
.bht {
    align-items: center;
    display: flex;
}
.bht {
    background: rgba(0, 0, 0, 0.32);
    border: 1px solid #fff;
    border-radius: 200rpx 0 0 200rpx;
    border-right: none;
    box-shadow: 0 4rpx 22rpx 0 hsla(0, 0%, 100%, 0.4);
    color: #fff;
    font-size: 24rpx;
    height: 60rpx;
    line-height: 1;
    padding: 0 18rpx;
    position: absolute;
    right: 0;
    top: 230rpx;
    z-index: 1;
}
.bht .bhu {
    height: 32rpx;
    margin-right: 2rpx;
    width: 32rpx;
}
.be4,
.gk {
    position: relative;
}
.be4 {
    height: 0;
    width: 0;
}
.bez {
    border-radius: 16rpx 16rpx 0 0;
    overflow: hidden;
    padding-top: 16rpx;
    position: relative;
}
.be0,
.be0 .be3,
.bez {
    background: #fff;
}
.be0 .be3 {
    padding-bottom: 8rpx;
    padding-top: 8rpx;
}
.be0 .be2 {
    background: rgba(0, 0, 0, 0.03) !important;
    margin: 0 32rpx !important;
}
.observer-line {
    background: transparent;
    height: 32rpx;
    width: 100%;
}
.ha {
    background-color: #fff;
    display: flex;
    font-size: 34rpx;
    padding: 14rpx 32rpx 20rpx 28rpx;
    position: relative;
    z-index: 199;
}
.ha.bh1 {
    padding: 24rpx;
}
.ha .bh2 {
    align-items: center;
    background-color: rgba(255, 243, 206, 0.98);
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 72rpx;
    justify-content: space-between;
    left: 0;
    padding: 0 40rpx 0 32rpx;
    position: absolute;
    top: -72rpx;
    width: 100%;
}
.ha .bh2 .bh3 {
    border: 1px solid #ff6722;
    border-radius: 8rpx;
    font-size: 24rpx;
    height: 40rpx;
    line-height: 40rpx;
    text-align: center;
    width: 88rpx;
}
.ha::before {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    display: inline-block;
    height: 1rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 750rpx;
}
.ha .bh5 {
    align-items: center;
    display: flex;
    justify-content: center;
    position: relative;
}
.ha .bh6 {
    margin-right: 66rpx;
}
.ha .bh7 {
    flex-grow: 1;
}
.ha .bh8 {
    margin: 0 6rpx 0 16rpx;
    text-align: center;
    width: 200rpx;
}
.ha .bfs {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 80rpx;
    justify-content: flex-end;
    position: relative;
}
.ha .bfs .bft {
    height: 52rpx;
    width: 60rpx;
}
.ha .bfs .bh_ {
    height: 54rpx;
    width: 54rpx;
}
.ha .bfs .bh- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8c1a.png.slim.png');
    width: 60rpx;
}
.ha .bfs .bfy,
.ha .bfs .bh- {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 52rpx;
}
.ha .bfs .bfy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7e94.png.slim.png');
    width: 52rpx;
}
.ha .bfs .bia {
    position: relative;
}
.ha .bfs .bia .bib {
    height: 52rpx;
    width: 52rpx;
}
.ha .bfs .bia .bic {
    position: absolute;
    right: 0;
    top: 0;
}
.ha .bfs .bfu {
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 4rpx;
}
.ha .bfs .bid {
    height: 36rpx;
    overflow: hidden;
    width: 198rpx;
}
.ha .bfs .ep {
    align-items: baseline;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-family: ktt-number;
    justify-content: center;
    line-height: 1;
}
.ha .bfs .ep .bfw {
    font-size: 24rpx;
}
.ha .bfs .ep .g5 {
    font-size: 36rpx;
}
.ha .bfs .a8q {
    animation: price-list-ani 0.5s linear 1;
    animation-fill-mode: forwards;
}
.ha .bfs .bif {
    align-items: center;
    background-color: #ff6722;
    border: 1px #fff;
    border-bottom-right-radius: 14rpx;
    border-top-left-radius: 14rpx;
    border-top-right-radius: 14rpx;
    color: #fff;
    display: flex;
    font-size: 20rpx;
    height: 28rpx;
    justify-content: center;
    position: absolute;
    right: -40%;
    top: -16rpx;
    width: 70rpx;
}
.ha .bfs .bfv {
    margin-top: 0;
}
.ha .bfs .big {
    height: 24rpx;
    margin-top: 12rpx;
    overflow: hidden;
    width: 198rpx;
}
.ha .bfs .bih {
    animation: uv-list-ani 0.5s linear 1;
    animation-fill-mode: forwards;
}
.ha .bfx {
    align-items: center;
    border: 1px solid #07c160;
    border-radius: 8rpx;
    display: flex;
    height: 72rpx;
    justify-content: center;
    width: 172rpx;
}
.ha .bfx .bfy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7e94.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 8rpx;
    width: 44rpx;
}
.ha .bfx .bfu {
    color: #07c160;
    font-size: 32rpx;
    font-weight: 400;
    line-height: 32rpx;
}
.ha .bim {
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 4px;
    color: var(--theme-color-green, #07c160);
    margin-right: 22rpx;
}
.ha .bim,
.ha .bin {
    flex: 1;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.ha .bin {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 4px;
    color: #fff;
}
.ha .bio {
    background: #ff6722;
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 150rpx 200rpx 200rpx 0;
    color: #fff;
    font-size: 20rpx;
    left: 50%;
    line-height: 20rpx;
    padding: 2rpx;
    position: absolute;
    top: 0;
    transform: translate(25%, -35%);
}
.biq .bh7 {
    margin-right: 24rpx;
}
.biq .bh8 {
    flex-basis: 88rpx;
    flex-grow: 1;
    margin: 0;
    width: 0;
}
.biq .ac9 {
    margin: 0 40rpx 0 24rpx;
}
.biq .bir {
    height: 64rpx;
    width: 154rpx;
}
.biq .bir .bfy {
    height: 36rpx;
    width: 36rpx;
}
.biq .bh6 {
    margin-right: 32rpx;
}
.a_7 {
    display: flex;
    flex-flow: column nowrap;
    justify-content: center;
    padding: 34rpx 0;
}
.a_7 .a6j {
    color: #151516;
    font-size: 32rpx;
    font-weight: 400;
    height: 32rpx;
    line-height: 32rpx;
    text-align: center;
}
.a_7 .a_8 {
    display: flex;
    flex-flow: row nowrap;
    justify-content: center;
    margin-top: 16rpx;
}
.a_7 .a_8 .a_9 {
    border-radius: 4rpx;
    height: 40rpx;
    margin-right: 12rpx;
    width: 40rpx;
}
.a_7 .a_8 .j2 {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    height: 40rpx;
    line-height: 40rpx;
    max-width: 580rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.biv {
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    width: 108rpx;
}
.biv.biw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b648.png.slim.png');
}
.biv.bix {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0ce0.png.slim.png');
}
.biv.biy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2f4b.png.slim.png');
}
.biz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5cb7.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    width: 108rpx;
}
.bf_ .bf- {
    align-items: center;
    background: hsla(0, 0%, 100%, 0.95);
    border: 1px solid #f2f2f2;
    border-radius: 200rpx 0rpx 0rpx 200rpx;
    border-right: 0;
    display: flex;
    height: 114rpx;
    margin-top: 24rpx;
    padding-left: 16rpx;
    padding-right: 16rpx;
    width: 140rpx;
}
.bf_ .bf- .bi0,
.bf_ .bf- .bi1,
.bf_ .bf- .biv,
.bf_ .bf- .biz {
    height: 94rpx;
    width: 94rpx;
}
.bf_ .bga {
    height: 108rpx;
    margin-right: 16rpx;
    width: 108rpx;
}
.bf_ .bi2 {
    display: none;
}
.bgb {
    align-items: center;
    background: #fff;
    border: 1px solid #f2f2f2;
    border-radius: 200rpx 0rpx 0rpx 200rpx;
    box-shadow: 0rpx 4rpx 16rpx 0rpx rgba(0, 0, 0, 0.05);
    display: flex;
    height: 114rpx;
    overflow: hidden;
    padding: 16rpx;
    position: relative;
    width: 154rpx;
}
.bgb .bi3,
.bgb .bi4,
.bgb .bi5,
.bgb .bi6 {
    align-items: center;
    background-color: #fff;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8daa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
    height: 98rpx;
    left: 16rpx;
    padding-left: 6rpx;
    position: absolute;
    top: 6rpx;
    width: 122rpx;
}
.bgb .bi3 .bi0,
.bgb .bi3 .bi1,
.bgb .bi3 .biv,
.bgb .bi3 .biz,
.bgb .bi4 .bi0,
.bgb .bi4 .bi1,
.bgb .bi4 .biv,
.bgb .bi4 .biz,
.bgb .bi5 .bi0,
.bgb .bi5 .bi1,
.bgb .bi5 .biv,
.bgb .bi5 .biz,
.bgb .bi6 .bi0,
.bgb .bi6 .bi1,
.bgb .bi6 .biv,
.bgb .bi6 .biz {
    height: 84rpx;
    width: 84rpx;
}
.bgb .bi3 {
    z-index: 1;
}
.bgb .bi4 {
    z-index: 2;
}
.bgb .bi6 {
    z-index: 5;
}
.bgb .bi7 {
    z-index: 6;
}
.bgb .bi5 {
    z-index: 7;
}
.bgs {
    background-color: #fff;
    border-radius: 20rpx;
    line-height: 1;
    text-align: center;
    width: 580rpx;
}
.bgs .bgt {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    padding-top: 48rpx;
}
.bgs .bgv {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 24rpx 32rpx 48rpx;
    word-break: break-all;
}
.bgs .bgw,
.bgs .ll {
    color: var(--theme-color-green, #07c160);
}
.bgs .bgw {
    background: transparent;
    border-radius: 0;
    box-shadow: 0-1px 0 0 rgba(0, 0, 0, 0.03);
    font-size: 34rpx;
    line-height: 1;
    padding: 40rpx 0 38rpx;
}
.bgs .bgw::after {
    content: unset;
}
.fc {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 48rpx 32rpx;
    position: relative;
    width: 580rpx;
}
.fc .xz {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    text-align: center;
}
.fc .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2725.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx 48rpx;
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.fc .bi- {
    font-size: 0;
    margin-top: 48rpx;
}
.fc .bi- .bja {
    height: 100%;
    width: 100%;
}
.fc .bi- .uz {
    border-radius: 8rpx;
    display: inline-block;
    overflow: hidden;
    position: relative;
}
.fc .bi- .bjb {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.fc .bi-.__num-1 .uz {
    height: 516rpx;
    width: 516rpx;
}
.fc .bi-.__num-4 .uz {
    height: 252rpx;
    margin: 0 12rpx 12rpx 0;
    width: 252rpx;
}
.fc .bi-.__num-4 .uz:nth-child(2n) {
    margin-right: 0;
}
.fc .bi-.__num-9 .uz {
    height: 168rpx;
    margin: 0 6rpx 6rpx 0;
    width: 168rpx;
}
.fc .bi-.__num-9 .uz:nth-child(3n) {
    margin-right: 0;
}
.fc .bjc {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    margin-top: 48rpx;
}
.bgx {
    background-color: #fff;
    padding: 40rpx 32rpx 0;
}
.bje {
    position: relative;
}
.bje .bhj {
    align-items: center;
    background: rgba(0, 0, 0, 0.8);
    border-radius: 4px;
    display: flex;
    height: 40rpx;
    padding-left: 10rpx;
    padding-right: 10rpx;
    position: absolute;
    right: 0;
    top: -50rpx;
    width: -webkit-max-content;
    width: max-content;
}
.bje .bhj .j- {
    height: 24rpx;
    margin-right: 4rpx;
    width: 24rpx;
}
.bje .bhj .g0 {
    height: 24rpx;
    margin-left: 10rpx;
    width: 24rpx;
}
.bje .bhj .bhk {
    bottom: -6rpx;
    height: 6rpx;
    position: absolute;
    right: 86rpx;
    width: 16rpx;
}
.bje .bhj text {
    color: #fff;
    font-size: 24rpx;
}
@import '@/pages/chainDetail/chainDetail.css';
</style>
