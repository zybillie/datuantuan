<template>
    <view>
        <r style="display: contents">
            <v
                @transitionend.native="hideSkeletonImg"
                :class="'czl ' + (loadCaptainInfoFinish || cacheLoadCaptainFinish ? 't6' : '') + ' ' + (skeletonStyle === 2 ? 'czm' : '')"
                v-if="showSkeletonImg"
            ></v>
            <v :style="(captainData.isEnterpriseTagUser ? 'margin-top:0;' : '') + ' ' + style.attachCssVars({ isAcgTheme: $isAcgTheme })">
                <el
                    enableScrollTop
                    @showHeaderChange="handleHeaderShowChange"
                    :hideBack="showNvHomeButton"
                    :isFixedTop="false"
                    :showHeader="false"
                    :showHomeTip="false"
                    :showNvHomeButton="showNvHomeButton"
                >
                    <v class="czs" :style="'padding-right: ' + stickyPaddingRight + 'rpx'" v-if="loadCaptainInfoFinish || cacheLoadCaptainFinish">
                        <v @tap.native.stop.prevent="Ch" class="t7">
                            <v :class="'czu ' + (captainData.isOfficialShowUser ? 'czv' : '') + ' ' + (!headerShown ? 'apx' : '')">
                                <block v-if="ifShowText">
                                    <swiper
                                        circular
                                        vertical
                                        :autoplay="searchScrollWord.length > 1"
                                        @animationfinish="changeIndex"
                                        @touchmove.stop.prevent="ignoreTap"
                                        class="kr"
                                        :current="current"
                                        interval="3000"
                                        v-if="showScroll && searchScrollWord.length"
                                    >
                                        <swiper-item skipHiddenItemLayout class="l0" v-for="(item, index) in searchScrollWord" :key="item.value">
                                            <v class="bu3">{{ item.value }}</v>
                                        </swiper-item>
                                    </swiper>
                                </block>
                                <v class="czw" v-else>搜索团购名称</v>
                            </v>
                        </v>
                        <block v-if="!captainData.isEnterpriseTagUser">
                            <v @tap.native.stop.prevent="createPoster" class="bdx"></v>
                            <button class="b-" data-share-position="topshare" openType="share"></button>
                        </block>
                    </v>
                </el>
                <view class="czn" v-if="captainData.isOfficialShowUser">
                    <v class="czo"></v>
                </view>
                <view class="czg" v-if="loadCaptainInfoFinish || cacheLoadCaptainFinish" v-else>
                    <v :class="'czh ' + (thumbBgUrl && !captainData.isEnterpriseTagUser ? 'czj' : '')" :style="'background-image: url(' + thumbBgUrl + ');height:440rpx'"></v>
                    <v
                        @tap.native="showBg"
                        :class="'czh ' + (bgUrl && !captainData.isEnterpriseTagUser ? 'czj' : '')"
                        :style="'background-image: url(' + tools.getDouble11BgUrl(showPageDouble11, bgUrl) + ');height:440rpx'"
                    >
                        <v class="czp" v-if="captainData.isEnterpriseTagUser"></v>
                        <v
                            @tap.native.stop.prevent="Cm"
                            :class="'nk ' + (homepageSetting ? '' : 'czi')"
                            v-if="(isSelf || isAdmin) && !captainData.isEnterpriseTagUser && !captainData.isOfficialShowUser"
                        >
                            编辑主页
                        </v>
                    </v>
                </view>
            </v>
            <view
                class="be5"
                v-if="loadCaptainInfoFinish || cacheLoadCaptainFinish"
                :style="(captainData.isEnterpriseTagUser ? 'margin-top:0;' : '') + ' ' + style.attachCssVars({ isAcgTheme: $isAcgTheme })"
            >
                <block v-if="captainData.isOfficialShowUser">
                    <e8
                        :autoFollow="autoFollow"
                        @cacheCompData="CQ"
                        @go2Chat="goToChat"
                        @go2Edit="Cm"
                        @onHelpSell="CD"
                        @onSetRedPacketInfo="updateSubscribeRedpacketInfo"
                        @onSubscribeChange="handleSubscribeChange"
                        :canApplyHelpSell="!showApplyHelpSell || isAdmin"
                        :captainData="captainData"
                        :chatRedPointValue="!enterpriseWeChatContactUrl && allUnReadCount"
                        :followToastCenterKey="followToastCenterKey"
                        :followTrackingEle="trackingInfo.headFollowEle"
                        :hasFollow="hasFollow"
                        :helpSellApplyIsUnderReview="helpSellApplyIsUnderReview"
                        :isAdmin="isAdmin"
                        :isHelpSell="isHelpSell && !isAdmin"
                        :isSelf="isSelf"
                        :loadCaptainInfoFinish="loadCaptainInfoFinish"
                        :refSubCodeNo="refSubCodeNo"
                        :total="cacheCompData.officialAccountHeader.total"
                    ></e8>
                    <v class="be4">
                        <eo :commanderUserNo="userNo" id="top-share" :shareParams="topShareParams" :shareTrackingInfo="topShareTrackingInfo"></eo>
                    </v>
                </block>
                <block v-else-if="captainData.isEnterpriseTagUser">
                    <jx
                        :autoFollow="autoFollow"
                        @Cw="Cw"
                        @cacheCompData="CQ"
                        @createPoster="createPoster"
                        @go2Chat="goToChat"
                        @go2Edit="Cm"
                        @goToMyMemberCard="handleGoMyMemberCard"
                        @goToPointMall="goToPointMall"
                        @handleToMall="goToCaptainShop"
                        @onHelpSell="CD"
                        @onSetRedPacketInfo="updateSubscribeRedpacketInfo"
                        @onSubscribeChange="handleSubscribeChange"
                        @showRecommendDialog="showRecommendHelpSellDialog"
                        @submitApplyHelpSellDialog="submitApplyHelpSellDialog"
                        :canApplyHelpSell="!showApplyHelpSell || isAdmin"
                        :captainData="captainData"
                        :chatRedPointValue="!enterpriseWeChatContactUrl && allUnReadCount"
                        :commentsList="cacheCompData.brandHeader.commentsList"
                        :followToastCenterKey="followToastCenterKey"
                        :followTrackingEle="trackingInfo.headFollowEle"
                        :hasFollow="hasFollow"
                        :hasMallEntrance="mallInfo.shopId && mallInfo.visible"
                        :helpSellApplyIsUnderReview="helpSellApplyIsUnderReview"
                        :hidePositiveInfo="hidePositiveInfo"
                        :isAdmin="isAdmin"
                        :isB="isAdmin || isSelf"
                        :isHelpSell="isHelpSell && !isAdmin"
                        :isSelf="isSelf"
                        :loadCaptainInfoFinish="loadCaptainInfoFinish"
                        :pointMallEntryInfo="pointMallEntryInfo"
                        :refSubCodeNo="refSubCodeNo"
                        :showHelpSellBtn="helpSellRate > 0 && isHelpSell && !isAdmin && !isSelf"
                        :showXcMaterialEntry="cacheCompData.brandHeader.showXcMaterialEntry"
                        :total="cacheCompData.brandHeader.total"
                        :vipEntryInfo="vipEntryInfo"
                        :wordMouthInfo="captainData.wordMouthInfo"
                    ></jx>
                    <v class="be4">
                        <eo :commanderUserNo="userNo" id="top-share" :shareParams="topShareParams" :shareTrackingInfo="topShareTrackingInfo"></eo>
                    </v>
                </block>
                <block v-else>
                    <v class="dy">
                        <v class="c00">
                            <v
                                @tap.native="CF($event, { src: captainData.avatar })"
                                :class="'ur ' + (captainData.avatarFrame ? 'c01' : '') + ' ' + (captainData.ownerLiveInfo && captainData.ownerLiveInfo.status === 1 ? 'b2e' : '')"
                                :data-src="captainData.avatar"
                            >
                                <a mode="aspectFill" :src="captainData.avatar" vClass="g3"></a>
                                <a :src="captainData.avatarFrame" vClass="qo" v-if="captainData.avatarFrame"></a>
                                <bs
                                    size="120"
                                    statusStyle="font-size: 22rpx; height: 28rpx;border-radius: 0 0 10rpx 10rpx; line-height: 28rpx;"
                                    style="position: absolute; pointer-events: none; left: 0; top: 0"
                                    v-if="captainData.ownerLiveInfo && captainData.ownerLiveInfo.status === 1"
                                ></bs>
                            </v>
                            <v class="c02">
                                <v class="c03">
                                    <v :class="'alw ' + (isSelf || isAdmin ? 'c04' : '')">
                                        <v class="amt">
                                            {{ captainData.nickName }}
                                            <text v-if="captainData.remark">({{ captainData.remark }})</text>
                                        </v>
                                        <a src="/static/packageCenter/pages/captain/wx/2eab.png" vClass="c05" v-if="isRealNameCapt"></a>
                                    </v>
                                    <v class="c06" v-if="captainData.followerCount || captainData.orderCount">
                                        <v class="hkb" v-if="captainData.followerCount">成员 {{ captainData.followerCount }}</v>
                                        <block v-if="captainData.orderCount">
                                            <v class="_w"></v>
                                            <v class="hka">跟团 {{ captainData.orderCount }}</v>
                                        </block>
                                        <block v-if="subscribeCountText && (isSelf || isAdmin)">
                                            <v class="_w"></v>
                                            <v class="hka">关注 {{ subscribeCountText }}</v>
                                        </block>
                                    </v>
                                </v>
                                <block v-if="!isSelf && !isAdmin">
                                    <v @tap.native="goToChat" :class="'beb ' + ($isAcgTheme ? 'gc' : '')">
                                        <block v-if="!enterpriseWeChatContactUrl && allUnReadCount">
                                            <b4 dot externalClass="nl" v-if="isUndisturbed"></b4>
                                            <v class="c07" v-else>{{ allUnReadCount > 99 ? '99+' : allUnReadCount }}</v>
                                        </block>
                                        <v class="e5"></v>
                                        客服
                                    </v>
                                    <v class="ob">
                                        <e @onImpr="CN">
                                            <bp
                                                needPendingAfterFollow
                                                showModalToast
                                                :autoFollow="autoFollow"
                                                @onSubscribeChange="handleSubscribeChange($event, { tagId: 'follow' })"
                                                @updateLockSubStatus="updateLockSubStatus($event, { tagId: 'follow' })"
                                                :followTrackingEle="trackingInfo.headFollowEle"
                                                id="follow"
                                                :isFollow="hasFollow"
                                                :loadCaptainInfoFinish="loadCaptainInfoFinish"
                                                :locationSubscribeMessage="$gray.locationSubscribeMessage"
                                                :refSubCodeNo="refSubCodeNo"
                                                useExternal="0"
                                                :userNo="captainData.userNo"
                                            >
                                                <v
                                                    :class="
                                                        'fn ' +
                                                        (hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? 'co2' : 'ee') +
                                                        ' ' +
                                                        (isAcgTheme ? 'gc' : '')
                                                    "
                                                >
                                                    <v
                                                        class="co1"
                                                        v-if="!(hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true))"
                                                    ></v>
                                                    {{ hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? '已订阅' : '订阅' }}
                                                </v>
                                            </bp>
                                        </e>
                                        <i8
                                            showModalToast
                                            useIsSubscribe
                                            :bgImgUrl="followToastBgImgUrl"
                                            @onShowSubscribeToast="CA"
                                            @onSubscribeChange="handleSubscribeChange"
                                            @triggerSubscribe="triggerSubscribe"
                                            @updateSubscribeRedpacketInfo="updateSubscribeRedpacketInfo"
                                            :followTrackingEle="trackingInfo.headFollowEle"
                                            :isFollow="hasFollow"
                                            :loadDataFinish="loadCaptainInfoFinish"
                                            :storageKey="followToastCenterKey"
                                            :subscribeChange="subscribeChange"
                                            :tagList="tagList"
                                            :userNo="captainData.userNo"
                                            v-if="captainData.userNo && loadCaptainInfoFinish"
                                        ></i8>
                                    </v>
                                </block>
                                <v :class="'top-share-right ' + (isSelf || isAdmin ? '' : 'be4')">
                                    <eo
                                        showIconText
                                        @goToChat="goToChat($event, { tagId: 'top-share' })"
                                        @showRecommendDialog="showRecommendHelpSellDialog($event, { tagId: 'top-share' })"
                                        :canShare="false"
                                        :chatRedPointValue="!enterpriseWeChatContactUrl && allUnReadCount"
                                        :commanderUserNo="userNo"
                                        :hidePositiveInfo="hidePositiveInfo"
                                        id="top-share"
                                        :isUndisturbed="isUndisturbed"
                                        :shareParams="topShareParams"
                                        :shareTrackingInfo="topShareTrackingInfo"
                                        :showSubscribeInvite="isSelf || isAdmin"
                                        styles="right:20rpx;top:18rpx"
                                    ></eo>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="cz9">
                        <v class="bo7" v-if="!hidePositiveInfo">
                            <v @tap.native.stop.prevent="BZ" class="c0b" v-if="tagList.length > 0">
                                <v class="coz" v-if="tagList.length > 0">
                                    <iy :tagList="tagList"></iy>
                                </v>
                                <v class="c0c" v-if="!isExpandBaseInfo && userInfo.isStrictCaptain && !isAdmin && !isSelf"></v>
                            </v>
                            <block v-if="isExpandBaseInfo || !userInfo.isStrictCaptain || isAdmin || isSelf">
                                <v
                                    @tap.native="Cw"
                                    class="dl"
                                    v-if="
                                        isSelf ||
                                        isAdmin ||
                                        (specialShowType === SPECIAL_SHOW_TYPE.NORMAL && captainData.introduction) ||
                                        (specialShowType === SPECIAL_SHOW_TYPE.HIDE_PERSONAL_DES && captainData.publicCaptainTextPreview)
                                    "
                                >
                                    <a src="/static/packageCenter/pages/captain/wx/6da3.png" vClass="cz-"></a>
                                    <v class="cz_">
                                        {{
                                            specialShowType === SPECIAL_SHOW_TYPE.HIDE_PERSONAL_DES
                                                ? captainData.publicCaptainTextPreview || '我是团长' + captainData.userName + '，欢迎您来到我的团购'
                                                : captainData.introduction || '介绍自己的店铺更容易获得关注哦'
                                        }}
                                    </v>
                                    <v
                                        class="c0a"
                                        v-if="captainData.showCaptainIntro || (specialShowType === SPECIAL_SHOW_TYPE.HIDE_PERSONAL_DES && captainData.publicCaptainTextPreview)"
                                    ></v>
                                </v>
                                <v class="c0i">
                                    <block v-if="isSelf || isAdmin">
                                        <v @tap.native="vx" class="c0j">
                                            <v class="c0k"></v>
                                            <v class="d4">{{ captainData.position || '添加位置，让更多的人购买' }}</v>
                                        </v>
                                        <v class="fl"></v>
                                    </block>
                                    <v @tap.native="C2" class="c0l">
                                        更多信息
                                        <v class="ev"></v>
                                    </v>
                                </v>
                                <v class="c0d" v-if="globalFirstDiscountInfo.hasValidGlobalDiscount || shareMarketingSn">
                                    <v v-if="globalFirstDiscountInfo.hasValidGlobalDiscount">
                                        <v @tap.native="toggleReceiveRecordPanel" class="c0h" v-if="isAdmin || isSelf">新人立减{{ globalFirstDiscountInfo.couponAmountStr }}元</v>
                                        <v
                                            @tap.native="handleReceiveGlobalDiscountCoupon"
                                            :class="
                                                'c0e ' +
                                                (globalFirstDiscountInfo.hasReceivedCoupon || globalFirstDiscountInfo.canSendCoupon
                                                    ? globalFirstDiscountInfo.canSendCoupon
                                                        ? ''
                                                        : 'c0f'
                                                    : 'c0g') +
                                                ' '
                                            "
                                            v-else
                                        >
                                            <v class="akf">新人立减{{ globalFirstDiscountInfo.couponAmountStr }}元</v>
                                            <v class="akm" v-if="globalFirstDiscountInfo.hasReceivedCoupon || globalFirstDiscountInfo.canSendCoupon">
                                                <e useNew @onImpr="CG">{{ globalFirstDiscountInfo.canSendCoupon ? '领取' : '已领' }}</e>
                                            </v>
                                        </v>
                                    </v>
                                    <v @tap.native="CY" class="c17" style="margin-left: 10rpx" v-if="shareMarketingSn">
                                        <v class="c18">{{ fissionCouponDiscountAmount }}元券</v>
                                        <v class="c19">领取</v>
                                    </v>
                                </v>
                            </block>
                            <v @tap.native="C2" class="c0l c0m" v-else>
                                更多信息
                                <v class="ev"></v>
                            </v>
                        </v>
                        <v class="be0" v-if="userNo && isSelf">
                            <cs refresh guideContainerStyle="margin-top: 20rpx" :publicNumber="ACTION_PROP.CAPTAIN" :userNo="userNo"></cs>
                        </v>
                        <v class="c0o" v-if="!isSelf && !isAdmin && pointMallEntryInfo.visible && !captainData.showHelpSellSection">
                            <jn
                                isFromCaptain
                                @goToMyMemberCard="handleGoMyMemberCard"
                                @goToPointMall="goToPointMall"
                                :hidePositiveInfo="hidePositiveInfo"
                                :isB="isAdmin || isSelf"
                                :isHelpSell="isHelpSell && !isAdmin"
                                :isSelf="isSelf"
                                :markExtInfo="captainData.markExtInfo"
                                :pointMallEntryInfo="pointMallEntryInfo"
                                :userNo="captainData.userNo"
                                :vipEntryInfo="vipEntryInfo"
                            ></jn>
                        </v>
                        <v class="c0n" v-if="mallLogoutTip">
                            <v class="gp"></v>
                            <v>{{ mallLogoutTip }}</v>
                        </v>
                        <jt
                            @cacheCompData="CQ"
                            @goToCaptainShop="goToCaptainShop"
                            @onHelpSell="CD"
                            @showRecommendDialog="showRecommendHelpSellDialog"
                            :bubbleList="cacheCompData.captainMessageBlock.bubbleList"
                            :captainData="captainData"
                            :hasMallEntrance="mallInfo.shopId && mallInfo.visible && captainData.shopInfo.mallPhpEntLayout == 0"
                            :helpSellApplyIsUnderReview="helpSellApplyIsUnderReview"
                            :isAdmin="isAdmin"
                            :isB="isAdmin || isSelf"
                            :isHelpSell="isHelpSell && !isAdmin"
                            :isSelf="isSelf"
                            :loadCaptainInfoFinish="loadCaptainInfoFinish"
                            :noBtn="!showApplyHelpSell || isAdmin"
                            :ownerUserNo="captainData.userNo"
                            :posEvalRto="cacheCompData.captainMessageBlock.posEvalRto"
                            :postOrderItemCacheData="cacheCompData.postOrderItem"
                            :showHelpSellBtn="canRec && !userInfo.inRecBlackList"
                            :shpRto="cacheCompData.captainMessageBlock.shpRto"
                            :statAndRepoStatOption="statAndRepoStatOption"
                            :tabs="cacheCompData.captainMessageBlock.tabs"
                            :userInfo="userInfo"
                            :userNo="captainData.userNo"
                            :weightedCrtAfsRto="cacheCompData.captainMessageBlock.weightedCrtAfsRto"
                            :wordMouthInfo="captainData.wordMouthInfo"
                        ></jt>
                        <v @tap.native="goToCaptainShop" class="c1r" v-if="captainData.shopInfo.mallPhpEntLayout == 1">
                            <e useNew log="7688735">
                                <v class="c1s">
                                    <v class="a27">
                                        <v class="a2_"></v>
                                        <v class="t">店铺好物</v>
                                    </v>
                                    <v class="a3d">
                                        <v class="d4">进店</v>
                                        <v class="ev"></v>
                                    </v>
                                </v>
                            </e>
                            <v class="c1t">
                                <v class="a61" :style="index !== 3 ? 'margin-right:16rpx;' : ''" v-for="(item, index) in captainData.shopInfo.goodsInfoWithSkuList" :key="index">
                                    <j>
                                        <a
                                            mode="aspectFill"
                                            resizeWidth="152"
                                            :src="
                                                item.goodsCover ||
                                                'https://testimg.yangkeduo.com/monica/2021-02-03/ba44b891-b6b9-4344-ac4f-d0cdec1f7db3_suffix.jpeg?imageMogr2/strip%7CimageView2/1/w/318/q/80'
                                            "
                                            vClass="c1u"
                                        ></a>
                                    </j>

                                    <v class="j2">{{ item.goodsName }}</v>

                                    <v class="abf">
                                        <text>￥</text>
                                        {{ item.priceDisplay }}
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                </block>
                <v class="czq"></v>
                <v :class="'czr ' + (captainData.isOfficialShowUser ? 'cz7' : '')">
                    <v class="filter-bar-observer"></v>
                    <v :class="'czz ' + (filterBarStickied ? 'cz0' : '')" id="filter-tab" :style="'top: ' + $appData.headerInfo.navBarHeight + 'px;'">
                        <v :class="filterBarStickied ? 'cz1' : ''">
                            <js
                                :activityCategory="activityCategory"
                                :activityCategoryStatList="activityCategoryStatList"
                                @handleChangeHelpSellTab="handleChangeHelpSellTab"
                                @handleSelectCate="f8"
                                @showGroupCatePanel="b3"
                                @switchSort="f_"
                                :helpSellTabType="helpSellTabType"
                                :isAdmin="isAdmin"
                                :isHelpSell="isHelpSell"
                                :showPageDouble11="showPageDouble11"
                                :showTopic="showTopicActTab"
                                :showVideo="showVideo"
                            ></js>
                        </v>
                        <v class="cz4" v-if="filterBarStickied && ((vipEntryInfo.visible && vipEntryInfo.isVip) || showCouponInfo.couponAmount)">
                            <block v-if="showCouponInfo.couponAmount">
                                <a src="wx/5372" vClass="azm"></a>
                                <v class="cz5" v-if="showCouponInfo.showTime">
                                    你有1张{{ showCouponInfo.couponAmount }}元优惠券将在
                                    <q afterText="后过期" :endTime="showCouponInfo.effectiveTimeEnd" :startTime="showCouponInfo.effectiveTimeStart"></q>
                                </v>
                                <v class="cz5" v-else>
                                    你有1张
                                    <text>{{ showCouponInfo.couponAmount }}元优惠券</text>
                                    待使用
                                </v>
                            </block>
                            <block v-else-if="vipEntryInfo.visible && vipEntryInfo.isVip">
                                <a src="wx/9ac1" vClass="azm"></a>
                                <v class="cz5">
                                    你是VIP{{ vipEntryInfo.vipLevel }}，可享受
                                    <text>{{ vipEntryInfo.discount }}折权益</text>
                                </v>
                            </block>
                        </v>
                        <v
                            :class="'cz2 ' + (filterBarStickied ? 'cz3' : '')"
                            :style="'top: ' + ($appData.headerInfo.navBarHeight + 8) + 'px;'"
                            v-if="showCaptainBubble && captainBubbleList.length"
                        >
                            <j2 :bubbleList="captainBubbleList"></j2>
                        </v>
                    </v>
                    <v @tap.native="CE" class="adf" v-if="helpSellRewardInfo.show && helpSellTabType === 'helpSell' && !captainData.isOfficialShowUser">
                        <v class="bg4">
                            <v class="c0q"></v>
                            <v class="c0r">
                                周期龙虎榜:
                                <block v-if="helpSellRewardInfo.missionCompleted">销售额已达标 可得{{ helpSellRewardInfo.awardDesc }}</block>
                                <block v-else>还差{{ helpSellRewardInfo.gapAmount }}可得{{ helpSellRewardInfo.awardDesc }}</block>
                            </v>
                            <v class="c0p">
                                <v class="c0t"></v>
                            </v>
                        </v>
                    </v>
                    <v class="c1p" id="feeds-wrap-container">
                        <v
                            class="user-detail"
                            v-if="tools.judgeHelpSellTabType(helpSellTabType, userActivityList.length, helpSellActivityList.length, topicActivityList.length, videoList.length)"
                        >
                            <jr checkElementHeight="100" elementName="captainFeeds">
                                <v class="personal" :style="helpSellTabType === 'topic' ? 'padding-bottom:100rpx' : ''">
                                    <v class="c0u" v-if="tools.showTopFeeds(showTopTopicFeeds, helpSellTabType, sortType)">
                                        <j0 :isB="isSelf || isAdmin" :isHelpSell="isHelpSell" :topTopicFeedsData="topTopicFeedsData"></j0>
                                    </v>
                                    <s
                                        @loadMore="loadMoreActivity"
                                        :hasMore="tools.judgeHelpSellTabType(helpSellTabType, hasMore, helpSellHasMore, topicActivityListHasMore, videoListHasMore)"
                                        :loadMoreError="loadMoreError"
                                        :loading="tools.judgeHelpSellTabType(helpSellTabType, isLoading, helpSellIsLoading, topicActivityListLoading, videoListLoading)"
                                        noMoreText="没有更多了"
                                        :rootMargin="2000"
                                    >
                                        <block v-if="helpSellTabType === 'all' || helpSellTabType === 'helpSell'">
                                            <v style="width: 702rpx; margin: auto; padding: 24rpx; background: white" v-if="helpSellTabType === 'all' && sortType === -11">
                                                <a externalStyle="width: 654rpx; height: 62rpx; display: block" src="mht/b84cbe"></a>
                                            </v>
                                            <h0
                                                enablePosition
                                                showMoreOp
                                                isFromCaptain
                                                @moreOperate="d5($event, { item, listName: helpSellTabType === 'all' ? 'userActivityList' : 'helpSellActivityList' })"
                                                @onClick="handleItemClick($event, { item, listName: helpSellTabType === 'all' ? 'userActivityList' : 'helpSellActivityList' })"
                                                @onItemPosition="cF($event, { item, listName: helpSellTabType === 'all' ? 'userActivityList' : 'helpSellActivityList' })"
                                                @onShare="handleShare($event, { item, listName: helpSellTabType === 'all' ? 'userActivityList' : 'helpSellActivityList' })"
                                                @updateFeedsItemEvent="
                                                    updateFeedsItemEvent($event, { item, listName: helpSellTabType === 'all' ? 'userActivityList' : 'helpSellActivityList' })
                                                "
                                                :cateId="sortType"
                                                :data-item="item"
                                                :data-list-name="helpSellTabType === 'all' ? 'userActivityList' : 'helpSellActivityList'"
                                                :enableFeedsHpV1G2="false"
                                                :enableSwiper="!pageHide && index >= enableSwiperIndex && index < enableSwiperIndex + 3"
                                                :externalClass="'__' + tools.getFirstFeedsStyle(index, showTopTopicFeeds, helpSellTabType, sortType)"
                                                :index="index"
                                                :isHelpSellTab="helpSellTabType === 'helpSell'"
                                                :item="item"
                                                :recUniversalSrc="helpSellTabType === 'helpSell' ? REC_UNIVERSAL_SRC.ktt_captain_help_sell : REC_UNIVERSAL_SRC.ktt_captain_all"
                                                :showAuthor="false"
                                                :showTopIcon="helpSellTabType === 'all'"
                                                :tab="helpSellTabType"
                                                :trackingInfo="trackingInfo"
                                                v-for="(item, index) in helpSellTabType === 'all' ? userActivityList : helpSellActivityList"
                                                :key="index"
                                            ></h0>
                                        </block>
                                        <jv
                                            :feedsItemEle="trackingInfo.feedsItemEle"
                                            :hasWarnTips="false"
                                            :listData="videoList"
                                            tab="captainVideo"
                                            v-else-if="helpSellTabType === 'video'"
                                        ></jv>
                                        <block v-else>
                                            <e useNew @onImpr="CM($event, { idx: index })" :data-idx="index" v-for="(item, index) in topicActivityList" :key="index">
                                                <jw
                                                    @showTopicActivityMoreOperate="d7($event, { idx: index })"
                                                    @showTopicActivityShare="handleShowTopicActivityShare($event, { idx: index })"
                                                    :data-idx="index"
                                                    :externalClass="!index ? 'czx' : ''"
                                                    :item="item"
                                                    :showOperate="showTopicActivityCreateIcon"
                                                    :topClass="!index ? 'czy' : ''"
                                                ></jw>
                                            </e>
                                        </block>
                                    </s>
                                </v>
                            </jr>
                        </v>
                        <v class="tt" v-else-if="isFinishLoading">
                            <bw
                                hintText="暂时还没有发布的团购"
                                type="goods"
                                :url="$isAcgTheme ? 'https://promotion.pddpic.com/promo/ktt/wx/bd44.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/5a3a.png.slim.png'"
                            ></bw>
                        </v>
                        <v class="v4" v-else></v>
                        <v
                            @transitionend.native="CL"
                            :class="
                                'acw ' +
                                (tools.judgeHelpSellTabType(helpSellTabType, userActivityList.length, helpSellActivityList.length, topicActivityList.length, videoList.length) ||
                                isFinishLoading
                                    ? 't6'
                                    : '')
                            "
                            v-if="showFeedsSkeleton"
                        >
                            <v class="c1q"></v>
                            <v class="acy"></v>
                            <v class="acy"></v>
                        </v>
                    </v>
                </v>
            </view>
            <en
                @close="Ck"
                @openRecommendHelpSellSharePanel="Cl"
                :owner="captainData"
                :recommendCommissionRate="helpSellRate"
                :show="recommendHelpSellDialogVisible"
                v-if="recommendHelpSellDialogVisible"
            ></en>
            <fe @cancel="closeChooseMask" @chooseChange="CK" :disabledMap="groupOptDisabledMap" :options="operateList" :show="chooseMaskVisible" v-if="loadCaptainInfoFinish"></fe>
            <et @changeFollowStatus="changeFollowStatus" @close="bB" :hasFollow="hasFollow" :organizer="captainData" v-if="canHelpSell"></et>
            <jk @close="Cr" @confirm="agreeAdminInvite" :captainData="captainData" v-if="showInviteAdminPopup"></jk>
            <jl @close="Cj" :captainData="captainData" :info="mentionManagerInfo" v-if="showMentionManagerPopup"></jl>
            <jm @close="gg" @onSubscribeChange="handleSubscribeChange" :captainUserNo="captainData.userNo" :hasFollowCaptain="hasFollow" v-if="showHelpSellMessageDialog"></jm>
            <i6
                :backgroundType="0"
                @chooseBackground="Ct"
                @close="Cs"
                @submit="Cu"
                :imgList="bgImgList"
                :mallTheme="mallTheme"
                maskBgColor="transparent"
                :show="showBgSelector"
                title="请选择个人主页背景图"
            ></i6>
            <dw @close="sw" @receive="sx" :captainData="captainData" :redPacketInfo="subscribeRedPacketInfo" :redPacketType="redPacketType" v-if="showRedPacketPop"></dw>
            <dx
                @close="sv"
                @usePacket="CW"
                :couponThresholdDesc="couponThresholdDesc"
                :maxAmount="couponAmount"
                :redPacketType="redPacketType"
                :userName="captainData.nickName"
                v-if="showOpenPacket"
            ></dx>
            <v :style="style.attachCssVars({ hasShopCartWidget: false })">
                <v @tap.native="Cz" :class="'c1f dr ' + (hideCouponSide ? 'c1h' : '')" v-if="couponList.length && widgetNumber === 1">
                    <e useNew :log="trackingInfo.couponWidget">
                        <v class="c1g"></v>
                    </e>
                </v>
                <v @tap.native="CJ" :class="'c1l ' + (headerShown ? 'c1m' : '')" v-if="showTopicActivityCreateIcon && helpSellTabType === 'topic'">
                    <e useNew log="8784273">
                        <a lazyLoad src="/static/packageCenter/pages/captain/wx/754d.png" vClass="c1o"></a>
                    </e>
                    <v class="c1n">创建</v>
                </v>
                <v @tap.native="gi" class="c1i dr" v-if="showFixedLuckyLottery && widgetNumber === 1">
                    <e :log="trackingInfo.luckyLottery">
                        <a src="wx/915e" vClass="c1j"></a>
                    </e>
                </v>
                <ev :liveInfo="liveInfo" :trackInfo="liveWindowTrackingInfo" v-if="liveInfo.status === 1"></ev>
                <jy newStyle :couponAmount="inviteCouponAmount" :marketingVo="marketingVo" v-else-if="marketingVo.status === 1 && widgetNumber === 1"></jy>
                <j4 :discountAmount="fissionCouponDiscountAmount" :shareMarketingSn="shareMarketingSn" v-else-if="shareMarketingSn && widgetNumber === 1"></j4>
                <v @tap.native="toggleStorageIcon" @touchmove.native.stop.prevent="true" class="c15" v-if="widgetNumber < 0"></v>
                <v
                    data-expand
                    @tap.native.stop.prevent.capture="parseEventDynamicCode($event, widgetNumber < 2 ? '' : 'toggleStorageIcon')"
                    :class="'c1w ' + (widgetNumber < 2 ? 'bf_' : 'bgb') + ' ' + (hideCouponSide ? 'c1x' : '')"
                >
                    <v @tap.native="toggleStorageIcon" class="c1y" v-if="widgetNumber < 0">
                        <v data-is-new @tap.native="CY" :class="widgetNumber < 2 ? 'c11' : ''" v-if="shareMarketingSn">
                            <v class="gk">
                                <v class="akg">
                                    <v class="gp">￥</v>
                                    <v class="g5">{{ fissionCouponDiscountAmount }}</v>
                                </v>
                            </v>
                        </v>
                        <v :class="widgetNumber < 2 ? 'c11' : ''" v-if="couponList.length">
                            <e useNew @onImpr="CT">
                                <v data-is-new @tap.native="Cz" class="c12"></v>
                            </e>
                        </v>
                        <v @tap.native="B4" :class="widgetNumber < 2 ? 'c11' : ''" v-if="liveInfo.status !== 1 && marketingVo.status === 1">
                            <v class="c13">
                                <v class="akg">
                                    <v class="gp">
                                        <e useNew @onImpr="CU">￥</e>
                                    </v>
                                    <v class="g5">{{ inviteCouponAmount }}</v>
                                </v>
                            </v>
                        </v>
                        <v data-is-new @tap.native="gi" :class="widgetNumber < 2 ? 'c11' : ''" v-if="showFixedLuckyLottery">
                            <e @onImpr="CV">
                                <v class="c14"></v>
                            </e>
                        </v>
                    </v>
                    <v class="c1z">
                        <v class="gz"></v>
                        <e useNew :log="trackingInfo.storageWidget">
                            <v class="c10"></v>
                        </e>
                    </v>
                </v>
            </v>
            <v @tap.native="scrollToTop" :class="'c16 ' + (showScrollToTop ? 'h4' : '')"></v>
            <e7
                @changeFollowStatus="changeFollowStatus"
                @globalReceiveSuccess="CI"
                :kaInviteCode="kaInviteCode"
                :organizer="captainData"
                :pageSn="pageSn"
                v-if="captainData && captainData.userNo"
            ></e7>
            <gw
                :activityCategory="activityCategory"
                :activityCategoryStatList="activityCategoryStatList"
                @close="b3"
                @handleSelectCate="f8"
                :isB="isSelf || isAdmin"
                :showGroupCatePanel="showGroupCatePanel"
                v-if="loadCaptainInfoFinish"
            ></gw>
            <jo @close="Cx" v-if="showVipInfoDialog"></jo>
            <ea
                @close="bC"
                @submit="submitApplyHelpSell"
                :helpSellTicket="helpSellTicket"
                :isFromApplyHelpSell="isFromApplyHelpSell"
                :organizer="captainData"
                v-if="auditHelpSell"
            ></ea>
            <cs
                refresh
                @closeDialog="Cy"
                :publicNumber="showApplyHelpSellGuideDialog ? ACTION_PROP.APPLY_TO_HELP_SELL_DIALOG : ACTION_PROP.HELP_TO_SELL_DIALOG"
                :userNo="captainData.userNo"
                v-if="showApplyHelpSellGuideDialog"
            ></cs>
            <an id="_wxModal"></an>
            <jp @close="bB" @confirm="ge" :helpInfo="exclusiveHelpSellInfo" v-if="showExHelpSellModal"></jp>
            <ju
                :activityInfo="operateActivityInfo"
                @afterChangeCategory="afterChangeCategory"
                @close="hideChangeCategoryPanel"
                :show="changeGroupCateVisible"
                v-if="loadCaptainInfoFinish"
            ></ju>
            <d @close="bB" v-if="showSupplyLimitModal"></d>
            <jz @close="gk" :couponInfo="inviteNewRewardInfo" v-if="showInviteNewRewardModal"></jz>
            <es @getPhoneNumber="H" v-if="showAuthPhonePage"></es>
            <c :showClose="false" v-if="showSubscribeModal">
                <v class="ba3">
                    <v @tap.native="CP" class="bq"></v>
                    <v class="aw2">
                        <v class="ba4">订阅团长，福利抢先通知</v>
                        <v class="gr">团购优惠，商品发货第一时间通知</v>
                    </v>
                    <v class="ha">
                        <v @tap.native="CO($event, { subscribeType: 'dialog' })" class="lf" data-subscribe-type="dialog">立即订阅</v>
                    </v>
                </v>
            </c>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
            <j3 @close="Cq" :point="checkInPoint" v-if="showCheckInPopup"></j3>
            <v :style="style.attachCssVars({ isAcgTheme: $isAcgTheme })">
                <j1 @close="CX" v-if="showSubscribeSuccessModal"></j1>
                <eu
                    alwaysFmtMomentsInfo
                    resetShareImage
                    :acgPosterShare="subActivityType === 9"
                    @close="hideShare"
                    @sharePosterbtnAction="sharePosterbtnAction"
                    :canShowShortLink="!clickHelpSell"
                    :directWxShareImage="!clickHelpSell"
                    :externalLink="showExternalLink"
                    :preLoad="preLoad"
                    :relateInfo="shareRelateInfo"
                    :shareInfo="shareInfo"
                    :shareParams="shareParams"
                    :sharePosition="panelSharePosition"
                    :shareTrackingInfo="panelShareTrackingInfo"
                    :sharedUserNo="userNo"
                    :show="showShare"
                    :showMmpMoments="(isHelpSell && !isAdmin) || isSelf"
                    :supportPreview="newSharePanel"
                    :type="type"
                    :useWxShareImageMenu="shareInfo.shareScene === ACTVITY_SHARE_SCENE"
                    :wordPassword="shareInfo.shareScene === ACTVITY_SHARE_SCENE"
                    v-if="reMountSharePanel"
                >
                    <v class="bgo" slot="top" v-if="clickHelpSell">
                        <v class="bgp">邀请好友，赚取{{ helpSellRate }}%佣金</v>
                        <v class="bgq">邀请好友成为帮卖团长，即可持续获得好友卖出金额的{{ helpSellRate }}%的推荐佣金</v>
                    </v>
                </eu>
            </v>
            <j5 @close="C2" :captainData="captainData" :specialShowType="specialShowType" :tagList="tagList" v-if="showCaptainInfoPanel"></j5>
            <jq @close="B7" :ticket="migrateBindTicket" v-if="migrateBindTicket"></jq>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../c');
var o = require('../../$/jp');
var s = require('../../$/jq');
var r = require('../../$/ju');
var n = require('../../$/kp');
var l = require('../../$/kr');
var c = require('../../$/h3');
var h = require('../../$/h7');
var u = require('../../$/ar');
var p = require('../../$/ll');
var d = require('../../$/ih');
var g = require('../../$/ay');
var f = require('../../$/h');
require('../../../n/bh/a');
var v = require('../../$/ak');
var m = require('../../$/lm');
var S = require('../../$/jo');
var y = require('../../$/gl');
var _ = require('../../$/go');
var w = require('../../$/gt');
var b = require('../../$/a0');
var C = require('../../$/l');
var L = require('../../$/aj');
var T = require('../../$/gw');
var I = require('../../$/fa');
var k = require('../../$/e');
var A = require('../../$/ld');
var N = require('../../$/bv');
var P = {
    url: '/api/ktt_rec/rec_feeds/query_personal_page_is_show_video_tab',
    method: 'POST',
    $s: true,
    $c: true,
    auth: false
};
var D = {
    url: '/api/ktt_gateway/business/follow/subscriber_cont',
    method: 'GET',
    $e: true
};
var M = (0, i.u)('wx/1939');
class $ extends i.B {
    constructor(e) {
        var { isAdmin: t, isSelf: i, data: a } = e;
        super({
            requestConfig: {
                url: '/api/ktt_gateway/activity/feeds/personal_home_page/can_help_v3',
                method: 'POST',
                $c: true,
                $s: true,
                data: a
            },
            pageSizeKey: 'pageSize',
            pageNumberKey: 'pageNumber',
            pageSize: 20,
            key: 'activityNo',
            name: 'CanHelpListModel',
            useListId: true
        });
        this.isAdmin = t;
        this.isSelf = i;
    }
    formatList(e) {
        var that = this;
        return (e.list || []).map(function (e) {
            if (void 0 === e) {
                e = {};
            }
            return t(
                t({}, (0, i.gL)(e)),
                {},
                {
                    isOwner: that.isAdmin || that.isSelf,
                    displayType: e.displayType,
                    isCoronaGroup: e.isCoronaGroup
                }
            );
        });
    }
}
class R extends i.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_rec/rec_feeds/query_owner_personal_page_video_feeds',
                    auth: false,
                    $e: true,
                    $c: true,
                    $s: true
                },
                e
            ),
            useListId: true,
            pageSize: 20,
            name: 'videoModel'
        });
    }
    formatList(e) {
        return e.videoFeedsList || [];
    }
}
var q = {
    all: {
        model: 'getCaptainModel',
        listDataName: 'userActivityList',
        loadMore: 'loadNormalActivity'
    },
    helpSell: {
        model: 'getHelpSellModel',
        listDataName: 'helpSellActivityList',
        loadMore: 'loadHelpSellActivityList'
    },
    topic: {
        model: 'getTopicModel',
        listDataName: 'topicActivityList',
        loadMore: 'loadTopicActivityListList'
    },
    video: {
        model: 'getVideoModel',
        listDataName: 'videoList',
        loadMore: 'loadVideoList'
    }
};
var E = {
    DEFAULT: 'default',
    TOPIC_ACTIVITY: 'topicActivity',
    REC_HELPSEL: 'recHelpsell'
};
var U = {
    updateFeedsItemEvent(t) {
        var { collectionActivityNo: a, helpSellCopyActivity: o } = (0, i.g)(t);
        var { userActivityList: s, helpSellActivityList: r } = this;
        var n = s.findIndex((e) => e.activityNo === a);
        if (n >= 0) {
            this.setData(e({}, 'userActivityList[' + n + '].helpSellCopyActivity', o));
        }
        var l = r.findIndex((e) => e.activityNo === a);
        if (l >= 0) {
            this.setData(e({}, 'helpSellActivityList[' + l + '].helpSellCopyActivity', o));
        }
    },
    handleTabScroll: (0, i._)(function () {
        var that = this;
        return (0, i.f)(
            (0, i.eW)({
                $this: that,
                selector: '#filter-tab',
                field: 'top'
            }),
            function (t) {
                var a = that.$appData.headerInfo.navBarHeight;
                var o = t - a;
                return (0, i.D)(function () {
                    if (o <= 0) {
                        return (0, i.f)((0, i.dL)(that, '#feeds-wrap-container'), function (t) {
                            return (0, i.f)(
                                (0, i.eW)({
                                    $this: that,
                                    selector: '#filter-tab',
                                    field: 'height'
                                }),
                                function (e) {
                                    uni.pageScrollTo({
                                        duration: 0,
                                        scrollTop: t - e - a + 1
                                    });
                                }
                            );
                        });
                    }
                });
            }
        );
    }),
    handleChangeHelpSellTab(e) {
        var { type: t } = (0, i.g)(e);
        var { helpSellTabType: a } = this;
        if (t !== a) {
            this.setData(
                {
                    helpSellTabType: t,
                    isFinishLoading: false,
                    reMountSharePanel: false,
                    showFeedsSkeleton: true
                },
                () => {
                    this.setData({
                        reMountSharePanel: true
                    });
                    var e = q[t];
                    if (e && !(this[e.listDataName] || []).length && 'function' == typeof this[e.model]) {
                        this[e.model]().reset();
                        this.loadMoreActivity();
                    }
                }
            );
            this.handleTabScroll();
        }
    },
    getTopicModel() {
        var { userNo: e } = this.query || {};
        var t = decodeURIComponent(e);
        this.topicListModel ||
            (this.topicListModel = new v.T({
                data: {
                    userNo: t
                }
            }));
        return this.topicListModel;
    },
    recordHelpSellSelectTab() {
        var { isHelpSell: e, isAdmin: t } = this;
        if (e && !t) {
            i.w.setStorage({
                key: '78',
                data: this.helpSellTabType
            });
        }
    },
    ga() {
        var { isHelpSell: e, isAdmin: t } = this;
        if (e && !t) {
            var a = i.w.getStorageSync('78') || 'all';
            this.setData({
                helpSellTabType: a
            });
        }
    },
    getHelpSellModel() {
        var { userNo: e } = this.query || {};
        var t = decodeURIComponent(e);
        var { isSelf: i, isAdmin: a } = this;
        this.helpSellModel ||
            (this.helpSellModel = new $({
                isAdmin: a,
                isSelf: i,
                data: {
                    userNo: t
                }
            }));
        return this.helpSellModel;
    },
    loadHelpSellActivityList() {
        var e = this.getHelpSellModel();
        this.setData({
            helpSellIsLoading: true,
            loadMoreError: false
        });
        return e
            .getNextPage()
            .then((e) => {
                var { abort: t, list: i, pageNumber: a, hasMore: o } = e;
                if (!t) {
                    var s = {
                        isFinishLoading: true
                    };
                    s.helpSellActivityList = 1 === a ? i : this.helpSellActivityList.concat(i);
                    s.helpSellHasMore = o;
                    s.helpSellIsLoading = false;
                    this.setData(s);
                }
            })
            .catch(() => {
                this.setData({
                    helpSellHasMore: false,
                    helpSellIsLoading: false,
                    isFinishLoading: true,
                    loadMoreError: true
                });
            });
    },
    getVideoModel() {
        var { userNo: e } = this.query || {};
        var t = decodeURIComponent(e);
        this.videoModel ||
            (this.videoModel = new R({
                data: {
                    captUserNo: t
                }
            }));
        return this.videoModel;
    },
    loadVideoList() {
        var e = this.getVideoModel();
        this.setData({
            videoListLoading: true,
            loadMoreError: false
        });
        return e
            .getNextPage()
            .then((e) => {
                var { abort: t, list: i, pageNumber: a, hasMore: o } = e;
                if (!t) {
                    var s = {
                        isFinishLoading: true
                    };
                    s.videoList = 1 === a ? i : this.videoList.concat(i);
                    s.videoListHasMore = o;
                    s.videoListLoading = false;
                    this.setData(s);
                }
            })
            .catch(() => {
                this.setData({
                    videoListHasMore: false,
                    videoListLoading: false,
                    topicActivityListLoading: false,
                    isFinishLoading: true,
                    loadMoreError: true
                });
            });
    },
    loadTopicActivityListList() {
        var e = this.getTopicModel();
        this.setData({
            topicActivityListLoading: true,
            loadMoreError: false
        });
        return e
            .getNextPage()
            .then((e) => {
                var { abort: t, list: i, pageNumber: a, hasMore: o } = e;
                if (!t) {
                    var s = {
                        isFinishLoading: true
                    };
                    s.topicActivityList = 1 === a ? i : this.topicActivityList.concat(i);
                    s.topicActivityListHasMore = o;
                    s.topicActivityListLoading = false;
                    this.setData(s);
                    var r = (i || []).map((e) => e.activityTopicNo);
                    this.cN(r, this.userNo);
                }
            })
            .catch(() => {
                this.setData({
                    topicActivityListHasMore: false,
                    topicActivityListLoading: false,
                    isFinishLoading: true,
                    loadMoreError: true
                });
            });
    }
};
var B = (0, i.b$)({
    b: [m.t],
    d: {
        userActivityList: [],
        hasMore: true,
        isLoading: false,
        helpSellTabType: 'all',
        helpSellActivityList: [],
        helpSellHasMore: true,
        helpSellIsLoading: false,
        videoListLoading: false,
        videoList: [],
        videoListHasMore: true,
        topicActivityListLoading: false,
        topicActivityList: [],
        topicActivityListHasMore: true
    },
    m: t({}, U)
});
var H = {
    inviteHelpSellers: (0, i._)(function () {
        var that = this;
        var { isSelf: t, isAdmin: a } = that;
        var { ticket: o } = that.query;
        if (o && !t && !a) {
            var s = that.referShareScene;
            return (0, i.D)(function () {
                if (s) {
                    return (0, i.D)(function () {
                        return 6 === s || 5 === s || 36 === s
                            ? (0, i.a8)(that._gc())
                            : (0, i.D)(function () {
                                  return 59 === s
                                      ? (0, i.a8)(that._gb())
                                      : (0, i.D)(function () {
                                            if (20 === s || 42 === s) {
                                                return (0, i.a8)(that._gd());
                                            }
                                        });
                              });
                    });
                }
            });
        }
    }),
    _gb: (0, i._)(function () {
        var that = this;
        var { ticket: o } = that.query;
        return (0, i.f)(
            that
                .$baseRequest(
                    t(
                        t({}, a.a7),
                        {},
                        {
                            data: {
                                ticket: o
                            }
                        }
                    )
                )
                .catch(i.e),
            function (a) {
                if (a && a.result) {
                    var { extraSupplyRate: o, helpSellAmount: s, isDedicated: r } = a.result;
                    if (r) {
                        return;
                    }
                    that.addTask('facePopup', 1, () => {
                        that.setData({
                            exclusiveHelpSellInfo: t(
                                t({}, a.result),
                                {},
                                {
                                    extraSupplyRate: parseFloat(o / 1000),
                                    helpSellAmount: i.N.price(s, 100)
                                }
                            ),
                            showExHelpSellModal: true
                        });
                    });
                }
            }
        );
    }),
    _gc: (0, i._)(function () {
        var that = this;
        var { ticket: a } = that.query;
        return (0, i.f)(
            that
                .$baseRequest(
                    t(
                        t({}, S.h),
                        {},
                        {
                            data: {
                                ticket: a
                            }
                        }
                    )
                )
                .catch((t) => {
                    that.gf(t);
                }),
            function (t) {
                var { isAccepted: i } = t || {};
                i === y.A.FIRST_ACCEPT
                    ? that.addTask('facePopup', 1, () => {
                          that.setData({
                              canHelpSell: true
                          });
                      })
                    : i === y.A.NEED_AUDIT &&
                      that.addTask('facePopup', 1, () => {
                          that.setData({
                              helpSellTicket: a,
                              auditHelpSell: true
                          });
                      });
            }
        );
    }),
    _gd: (0, i._)(function () {
        var that = this;
        var { ticket: o } = that.query;
        return (0, i.o)(
            function () {
                return (0, i.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, a.a8),
                                {},
                                {
                                    data: {
                                        ticket: o
                                    }
                                }
                            )
                        )
                        .catch((t) => {
                            that.gf(t);
                        }),
                    function (t) {
                        if (t && t.success) {
                            var { isAccepted: i } = t.result || {};
                            i === _.R.CAN_SELL
                                ? that.addTask('facePopup', 1, () => {
                                      that.setData({
                                          canHelpSell: true
                                      });
                                  })
                                : that.addTask('facePopup', 1, () => {
                                      that.setData({
                                          recHelpSell: true,
                                          showHelpSellMessageDialog: true
                                      });
                                  });
                            var a = {
                                ticket: o
                            };
                            that.$baseRequest({
                                url: '/api/ktt/driver/activity/accept',
                                data: a,
                                $c: true,
                                $e: true
                            }).then(function (e) {
                                if (void 0 === e) {
                                    e = {};
                                }
                                return e;
                            });
                        }
                    }
                );
            },
            function (t) {
                var { errorCode: i, errorMsg: a = '' } = t;
                if (44005 !== i) {
                    that.$showToast({
                        title: a || '系统错误'
                    });
                }
            }
        );
    }),
    ge: (0, i._)(function () {
        var that = this;
        var { ticket: o } = that.query;
        return (0, i.f)(
            that
                .$baseRequest(
                    t(
                        t({}, a.a9),
                        {},
                        {
                            data: {
                                ticket: o
                            }
                        }
                    )
                )
                .catch((t) => {
                    var { errorCode: i, errorMsg: a } = t;
                    390001 === i
                        ? that.setData({
                              showExHelpSellModal: false,
                              showSupplyLimitModal: true
                          })
                        : that.$showToast({
                              title: a || '请稍后再试~'
                          });
                }),
            function (t) {
                if (t && t.result) {
                    that.setData({
                        showExHelpSellModal: false
                    });
                    var { status: i, nicknameList: a } = t.result;
                    if (3 === i) {
                        if (a.length > 2) {
                            that.$showModal({
                                content: '你当前供货团长人数大于2，故无法成为专属帮卖',
                                confirmText: '知道了',
                                showCancel: false
                            });
                        } else {
                            var o = a.join('和');
                            that.$showModal({
                                content: '你当前是' + o + '的专属帮卖团长，故无法成为其他人的帮卖团长',
                                confirmText: '知道了',
                                showCancel: false
                            });
                        }
                    }
                }
            }
        );
    }),
    gf(e) {
        var { errorCode: t, errorMsg: i } = e || {};
        390001 === t
            ? this.addTask('facePopup', 1, () => {
                  this.setData({
                      showSupplyLimitModal: true
                  });
              })
            : 390003 === t &&
              this.$showToast({
                  title: i
              });
    },
    bB() {
        this.setData({
            canHelpSell: false,
            showExHelpSellModal: false,
            showSupplyLimitModal: false
        });
    },
    bC() {
        this.setData({
            auditHelpSell: false,
            isFromApplyHelpSell: false
        });
    },
    gg() {
        this.setData({
            showHelpSellMessageDialog: false
        });
    }
};
var x = (0, i.b$)({
    d: {},
    m: t({}, H)
});
var F = (0, i.b$)({
    d: {
        showFixedLuckyLottery: false,
        lotteryId: ''
    },
    m: t(
        {},
        {
            gh: (0, i._)(function () {
                var that = this;
                return (0, i.G)(
                    (0, i.o)(function () {
                        return (0, i.f)(
                            that.$baseRequest({
                                url: '/api/ktt_gameplay/lottery/cus/get_user_lottery_entry',
                                $s: true,
                                $c: true,
                                $e: true,
                                data: {
                                    ownerUserNo: that.userNo
                                }
                            }),
                            function (t) {
                                var {
                                    result: { showEntry: i, lotteryId: a }
                                } = t || {};
                                that.setData({
                                    showFixedLuckyLottery: i,
                                    lotteryId: a
                                });
                            }
                        );
                    }, i.q)
                );
            }),
            gi(e) {
                var { isNew: t } = (0, i.g)(e);
                this.$click({
                    page_el_sn: u.c.luckyLottery,
                    extParams: {
                        is_new: t
                    }
                });
                (0, i.O)({
                    url: i.L.myLuckyLottery,
                    params: {
                        lottery_id: this.lotteryId
                    }
                });
            }
        }
    )
});
var O = (0, i.b$)({
    d: {
        inviteNewRewardInfo: {},
        showInviteNewRewardModal: false
    },
    m: {
        gj: (0, i._)(function () {
            var that = this;
            var { invite_new_marketing_sn: a } = that.$query;
            if (a) {
                return (0, i.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/ktt_wx_group_marketing/send_marketing_prize_coupon',
                            $c: true,
                            data: {
                                marketing_sn: a
                            }
                        })
                        .catch(i.e),
                    function (a) {
                        var { marketingPrizeVo: o } = (null == a ? void 0 : a.result) || {};
                        var { couponAmount: s = 0, couponThreshold: r } = o || {};
                        if (s > 0) {
                            that.addTask('facePopup', 1, () => {
                                that.setData({
                                    inviteNewRewardInfo: t(
                                        t({}, o),
                                        {},
                                        {
                                            couponAmountYuan: i.N.price(s, 100),
                                            couponThresholdYuan: i.N.price(r, 100)
                                        }
                                    ),
                                    showInviteNewRewardModal: true
                                });
                            });
                        }
                    }
                );
            }
        }),
        gk() {
            this.setData({
                showInviteNewRewardModal: false
            });
        }
    }
});
var V = (0, i.b$)({
    d: t(
        {},
        {
            sortType: a.aa.DEFAULT
        }
    ),
    m: t(
        {},
        {
            f8(e) {
                var { id: t } = (0, i.g)(e);
                if (-1 === t) {
                    e.detail.name = '分类';
                }
                this.setData({
                    isFinishLoading: false,
                    userActivityList: [],
                    showFeedsSkeleton: true
                });
                this.getCaptainModel().reset();
                this.handleSelectCate(e);
                this.handleTabScroll();
            },
            f9(e) {
                var { userNo: a } = this.query || {};
                this.$click({
                    page_el_sn: u.c.search
                });
                this.hideFrequencyShow('searchTips');
                (0, i.O)(
                    t(
                        {
                            url: i.L.indexSearch,
                            params: {
                                search_page_from: i.e0.captain,
                                user_no: a
                            }
                        },
                        e
                    )
                );
            },
            f_(e) {
                var { id: t } = (0, i.g)(e);
                this.setData({
                    sortType: t,
                    helpSellTabType: 'all',
                    isFinishLoading: false,
                    userActivityList: [],
                    showFeedsSkeleton: true
                });
                this.getCaptainModel().reset();
                this.loadNormalActivity();
                this.handleTabScroll();
            }
        }
    )
});
var { navBarHeight: G } = (0, i.H)();
var { screenHeight: W } = (0, i.b4)();
var j = (0, i.u)('wx/1d71');
var z = {
    35016: '非该社群团员不可以访问',
    960002: '',
    960301: ''
};
var K = (0, i.u)('wx/22c2');
var J = (0, i.u)('wx/610a');
(0, i.f_)({
    pageProperties: i.f2,
    behaviors: [
        (0, i.bI)({
            mapState: {
                userInfo: i.bL,
                lockSubStatus: i.gW,
                lockSubStatusVal: i.gX
            }
        }),
        i.c1,
        i.gM,
        N.t,
        B,
        x,
        i.fT,
        F,
        i.g8,
        C.h,
        V,
        O,
        i.cj,
        i.gN,
        f.e,
        k.c,
        i.dF,
        i.x,
        i.gO
    ],
    initProperties: {
        helpSellPageNumber: 1,
        recordLastScrollTop: 0,
        helpSellRecordLastScrollTop: 0,
        referShareScene: '',
        requestChannel: 2,
        listId: '',
        query: {},
        scene: '',
        filterBarObserverCancel: null,
        agreeAdminInviteLoading: void 0,
        topShareComponent: null,
        followComponent: null,
        captainModel: void 0,
        emptyFeedsPageCount: 0,
        topicAcitivtyShareMap: {},
        activityTopicNo: '',
        onLoadTime: 0,
        SHARE_TYPE: E,
        cacheCompData: {},
        scrollHideTimer: 0
    },
    data: {
        SUBSCRIBE_STATUS: i.cl,
        ACTION_PROP: i.bJ,
        trackingInfo: u.c,
        panelShareTrackingInfo: {},
        REC_UNIVERSAL_SRC: {
            ktt_captain_help_sell: '5',
            ktt_captain_all: '4',
            localLifeCaptainEntry: '91'
        },
        showVideo: false,
        canRec: false,
        ACTVITY_SHARE_SCENE: 10,
        enableSwiperIndex: -1,
        $appData: {},
        sharePanelShareTrackingInfo: {
            poster: u.c.actionSharePosterEle,
            share: u.c.actionShareEle
        },
        isRealNameCapt: false,
        headShareTrackingInfo: {
            poster: u.c.headSharePosterEle,
            share: u.c.headShareEle
        },
        headHelpSellTrackingInfo: {
            poster: u.c.headHelpSharePosterEle,
            share: u.c.headHelpShareEle
        },
        liveWindowTrackingInfo: {
            liveWindow: u.c.liveWindow
        },
        userActivityList: [],
        hasMore: true,
        captainData: {
            avatar: '',
            userName: '',
            mobile: '',
            userNo: ''
        },
        kaInviteCode: '',
        mobile: '',
        tagList: [],
        marginLeft: 0,
        followerAvatarList: [],
        isFinishLoading: false,
        showInviteAdminPopup: false,
        migrateBindTicket: '',
        showBgSelector: false,
        isLoading: false,
        defaultBgUrl: j,
        followToastBgImgUrl: 'wx/bc41.png',
        specialShowType: a.ab.NORMAL,
        SPECIAL_SHOW_TYPE: a.ab,
        showFollowTip: false,
        followToastCenterKey: 'followToastCenterKey',
        bgUrl: '',
        stickyPaddingRight: 0,
        panelSharePosition: 'sharepanel',
        hasValidCoupon: false,
        couponInfo: {},
        maxCouponAmount: '',
        isUndisturbed: false,
        isSelf: false,
        isAdmin: false,
        isHelpSell: false,
        helpSellRate: 0,
        clickHelpSell: false,
        showMentionManagerPopup: false,
        mentionManagerInfo: {},
        homepageSetting: true,
        topShareTrackingInfo: {
            recommend: u.c.recommendHelpSellBtnEle,
            subscribeInvite: u.c.subscribeInviteBtnEle,
            poster: u.c.headerSharePoster,
            share: u.c.headerShareMessage
        },
        hadHelpSelled: false,
        showApplyHelpSell: false,
        showCheckInPopup: false,
        checkInPoint: 0,
        pageSn: i.f2.page_sn,
        showVipInfoDialog: false,
        RED_PACKET_TYPE: i.W,
        showRedPacketPop: false,
        autoFollow: false,
        showSubScribeTip: true,
        mallInfo: {},
        liveInfo: {},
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
        $gray: {
            locationSubscribeMessage: false
        },
        PROMOTION_TYPE: i.ak,
        isThemeDecoration: false,
        showApplyHelpSellGuideDialog: false,
        recommendHelpSellDialogVisible: false,
        helpSellApplyIsUnderReview: false,
        allUnReadCount: 0,
        publicPraiseInfo: {},
        hasSubscribetips: false,
        hadHelped: false,
        mallTheme: w.M.NONE,
        hidePositiveInfo: false,
        categoryName: '分类',
        freqShowStore: {
            searchTips: false
        },
        showInviteNewRewardModal: false,
        filterBarStickied: false,
        refSubCodeNo: '',
        navBarHeight: G,
        headerShown: false,
        userNo: '',
        preBgUrl: '',
        canReceiveSubscribeCoupon: false,
        globalFirstDiscountInfo: null,
        skeletonStyle: 1,
        showSkeletonImg: false,
        showTopicActivityCreateIcon: false,
        reMountSharePanel: true,
        showPageDouble11: false,
        showFeedsSkeleton: true,
        operatePanelType: i.gP.NORMAL,
        hasDualElevenPrize: 0,
        showLocalLife: false,
        inviteCouponAmount: 0,
        marketingVo: null,
        isExpandBaseInfo: false,
        showTopTopicFeeds: false,
        topTopicFeedsData: {},
        showTopicActTab: false,
        showNvHomeButton: false,
        showSubscribeModal: false,
        loadCaptainInfoFinish: false,
        cacheLoadCaptainFinish: false,
        thumbBgUrl: '',
        cacheCompData: {},
        searchScrollWord: [],
        current: 0,
        showScroll: false,
        ifShowText: false,
        widgetNumber: 0,
        showCouponInfo: {},
        couponList: [],
        shareMarketingSn: '',
        fissionCouponDiscountAmount: 0,
        captainBubbleList: [],
        roomId: '',
        showCaptainBubble: true,
        showCaptainInfoPanel: false,
        hideCouponSide: false
    },
    observers: {
        'showFixedLuckyLottery,couponList,liveInfo,marketingVo,shareMarketingSn': function (e, t, i, a, o) {
            var s = [!!o, e, !!(null == t ? void 0 : t.length), 1 !== (null == i ? void 0 : i.status) && 1 === (null == a ? void 0 : a.status)];
            var r = s.filter((e) => e).length;
            var n = s.indexOf(true);
            var { widgetNumber: l } = this;
            if (r !== l) {
                this.s({
                    widgetNumber: r,
                    storageShowIdx: n,
                    widgetAry: s
                });
            }
        }
    },
    methods: {
        BY() {
            this.s({
                showSubScribeTip: false
            });
        },
        BZ() {
            this.s({
                isExpandBaseInfo: true
            });
        },
        B0() {
            this.$baseRequest(D)
                .then((e) => {
                    this.s({
                        subscribeCountText: '' + e.result,
                        subscribeCount: e.result
                    });
                })
                .catch(i.e);
        },
        chatGetUnreadRedPoint() {
            var {
                captainData: { userNo: e = '' },
                isSelf: t,
                isAdmin: i
            } = this;
            if (e) {
                (0, g.c)({
                    otherIsB: !(t || i),
                    userNo: e
                }).then((e) => {
                    var t = (e = e || {}).unreadCount;
                    isNaN(t) ||
                        this.s({
                            allUnReadCount: t,
                            isUndisturbed: e.isUndisturbed
                        });
                });
            }
        },
        loadMoreActivity() {
            var { helpSellTabType: e } = this;
            var t = q[e];
            return t ? (this[t.loadMore](), Promise.resolve()) : Promise.resolve();
        },
        B1: (0, i._)(function () {
            var e;
            var that = this;
            var { userNo: o } = that.query || {};
            return (0, i.G)(
                (0, i.o)(function () {
                    var s = decodeURIComponent(o);
                    return (0, i.f)(
                        (0, i.b)(
                            t(
                                t({}, P),
                                {},
                                {
                                    data: {
                                        targetCaptUserNo: s
                                    }
                                }
                            )
                        ),
                        function (t) {
                            that.s({
                                showVideo: null === (e = null == t ? void 0 : t.result) || void 0 === e ? void 0 : e.showVideoTab
                            });
                        }
                    );
                }, i.q)
            );
        }),
        getCaptainModel() {
            this.captainModel || (this.captainModel = new L.C());
            return this.captainModel;
        },
        B2(e, t) {
            var { ref_share_channel: a, refer_page_name: o } = this.$query;
            var { $scene: s } = getApp();
            this.$nextTick(() => {
                (0, i.K)({
                    type: 'captain_log_perm',
                    tags: {
                        captainOpportunity: e,
                        referPageName: o,
                        entranceOfCaptain: a || 'others',
                        scene: s || 'unknown'
                    },
                    longFields: t
                });
            });
        },
        loadNormalActivity() {
            var { userNo: e } = this.query || {};
            var t = decodeURIComponent(e);
            var { userActivityList: o, activityCategory: s, sortType: r } = this;
            var n = r === a.aa.DOUBLE_11;
            var { $scene: l, $referrerInfo: c, $apiCategory: h } = getApp();
            this.s({
                isLoading: true,
                loadMoreError: false
            });
            this.getCaptainModel()
                .getNextPage({
                    data: {
                        userNo: t,
                        pageSize: 10,
                        titleLike: '',
                        needCheckSelfPickActivity: true,
                        activityCategory: s >= 0 ? s : void 0,
                        referral: i.g9.personalPage,
                        sortType: r,
                        onlyDiscountSubject: n,
                        enterExt: {
                            scene: l,
                            appid: (0, i.k)(c || {}, 'appId') || '',
                            category: h
                        }
                    }
                })
                .then((e) => {
                    var { abort: t, list: i = [], originList: a = [], pageNumber: s, hasMore: r } = e;
                    if (!t) {
                        if (1 === s) {
                            this.emptyFeedsPageCount = 0;
                        }
                        var l = !(null == a ? void 0 : a.length);
                        this.emptyFeedsPageCount = l ? this.emptyFeedsPageCount + 1 : 0;
                        var c = l && this.emptyFeedsPageCount >= 5;
                        var h = {
                            hasMore: ((null == a ? void 0 : a.length) > 0 || !!r) && !c
                        };
                        if (1 === s) {
                            h.isFinishLoading = true;
                        }
                        if (n) {
                            i.forEach((e) => {
                                var t;
                                var i;
                                e.feedsType = -11;
                                e.showLabelVo = {
                                    overPriceLabelList:
                                        null === (i = null === (t = e.showLabelVo) || void 0 === t ? void 0 : t.overPriceLabelList) || void 0 === i
                                            ? void 0
                                            : i.filter((e) => -1 !== [10301, 10302, 10304, 10305].indexOf(e.labelId))
                                };
                            });
                        }
                        h.userActivityList = 1 === s ? i : o.concat(i);
                        h.isLoading = false;
                        this.s(h);
                    }
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        isFinishLoading: true,
                        isLoading: false,
                        loadMoreError: true
                    });
                });
        },
        onPullDownRefresh() {
            this.userNo
                ? (this.B3(),
                  this.queryReceiveCouponList(),
                  this.gh(),
                  this.CC(),
                  this.$nextTick(() => {
                      this.Cf();
                  }))
                : uni.stopPullDownRefresh();
        },
        B3() {
            var that = this;
            this.recordLastScrollTop = 0;
            this.helpSellRecordLastScrollTop = 0;
            this.s(
                {
                    hasMore: true,
                    isFinishLoading: false,
                    showChatIconFloat: true,
                    activityCategory: -1,
                    categoryName: '分类',
                    showGroupCatePanel: false,
                    helpSellHasMore: true,
                    $shareInfoPosterMap: {}
                },
                (0, i._)(function () {
                    that.$showLoading({
                        title: '加载中'
                    });
                    return (0, i.f)(
                        that.getCaptainData({
                            isInit: true
                        }),
                        function (t) {
                            return (0, i.d)(
                                function () {
                                    if (t) {
                                        var { helpSellTabType: a } = that;
                                        var o = q[a];
                                        if (o) {
                                            var s = that[o.model];
                                            if ('function' == typeof s) {
                                                s.call(that).reset();
                                            }
                                        }
                                        return (0, i.a8)(that.loadMoreActivity());
                                    }
                                },
                                function () {
                                    setTimeout(() => {
                                        that.$hideLoading();
                                        uni.stopPullDownRefresh();
                                    });
                                }
                            );
                        }
                    );
                })
            );
        },
        getActivityLevelGray: (0, i._)(function () {
            var that = this;
            var { userNo: t } = that.query;
            if (t) {
                return (0, i.G)(
                    (0, i.o)(function () {
                        return (0, i.f)(that.initContactUrl(t), function () {
                            that.s({
                                hidePositiveInfo: false,
                                enterpriseWeChatContactUrl: that.enterpriseWeChatContactUrl
                            });
                        });
                    }, i.q)
                );
            }
        }),
        previewImage() {
            var e = this.bgUrl || 'https://promotion.pddpic.com/promo/ktt/wx/1936.png.slim.png';
            uni.previewImage({
                current: e,
                urls: [e]
            });
        },
        toggleStorageIcon(e) {
            var { expand: t } = (0, i.g)(e);
            var { widgetNumber: a } = this;
            this.s({
                widgetNumber: -a
            });
            if (t) {
                this.$click({
                    page_el_sn: u.c.storageWidget
                });
            }
        },
        B4() {
            this.$click({
                page_el_sn: 7824427,
                extParams: {
                    is_new: true
                }
            });
            var { marketingSn: e } = this.marketingVo;
            (0, i.O)({
                url: i.L.inviteNewToGroupLanding,
                params: {
                    marketing_sn: e
                }
            });
        },
        onShareAppMessage(e) {
            var { captainData: a, isAdmin: o } = this;
            var { userNo: s } = this.query;
            var r = a.isOfficialShowUser ? 2 : 1;
            h.D.imageUrl = (null == a ? void 0 : a.isOfficialShowUser) ? M : h.D.imageUrl;
            var n = this.getRefShareSrc(e);
            var { info: l, type: u, shareType: p } = (0, i.g)(e);
            var { shareResult: d = {} } = l || {};
            if (104 === u) {
                var g = this.$share({
                    type: u,
                    extUrlParams: {
                        _x_ref_share_src: n,
                        skeleton_style: r
                    }
                });
                g.imageUrl = g.imageUrl || 'https://promotion.pddpic.com/promo/ktt/wx/eb91.jpeg';
                return g;
            }
            if (u === E.TOPIC_ACTIVITY || 'multiShareTemplate' === u) {
                return this.cM(e);
            }
            if (l && p && 'custom' === p) {
                if (u === E.REC_HELPSEL) {
                    l = t(
                        t({}, l),
                        {},
                        {
                            shareScene: 20,
                            params: {
                                userNo: this.query.userNo,
                                ticket: d.ticket || ''
                            }
                        }
                    );
                }
                l.params = t(
                    t(t({}, this.k()), l.params),
                    {},
                    {
                        _x_ref_share_src: n
                    }
                );
                var { shareMissionSn: f = '' } = l;
                if (f) {
                    l.params.share_mission_sn = f;
                }
                this.shareExtParams = {
                    share_position: c.S.CAPTAIN
                };
                return i.gk.call(
                    this,
                    {},
                    {
                        scene: l.shareScene || l.CHAIN,
                        shareinfo:
                            l ||
                            t(
                                t({}, h.D),
                                {},
                                {
                                    params: t(
                                        t({}, this.k()),
                                        {},
                                        {
                                            userNo: this.query.userNo,
                                            _x_ref_share_src: n,
                                            skeleton_style: r
                                        }
                                    )
                                }
                            )
                    }
                );
            }
            var v = (0, i.cf)(s);
            var m = {
                title: h.D.title,
                imageUrl: h.D.imageUrl,
                path: i.L.captain,
                params: {
                    user_no: s,
                    _x_ref_share_src: n,
                    skeleton_style: r
                }
            };
            var S = this.$shareInfoMessageMap[s];
            return (null == S ? void 0 : S.imageUrl)
                ? this.$share({
                      type: s,
                      defaultShareInfo: m
                  })
                : t(
                      t(
                          {},
                          this.v({
                              defaultShareInfo: m
                          })
                      ),
                      {},
                      {
                          promise: this.$prepareShare(
                              {
                                  cardMsgFromServer: {
                                      shareScene: v || o ? 2 : 3,
                                      ownerUserNo: v || o ? void 0 : s,
                                      params: {
                                          user_no: s,
                                          _x_ref_share_src: n,
                                          skeleton_style: r
                                      },
                                      path: i.L.captain
                                  }
                              },
                              s
                          ).then(() =>
                              this.$share({
                                  type: s,
                                  defaultShareInfo: m
                              })
                          )
                      }
                  );
        },
        onLoad() {
            var { left: e } = (0, i.dE)();
            this.s({
                stickyPaddingRight: 750 - (0, i.ab)(e)
            });
        },
        onSign(e) {
            this.onLoadTime = Date.now();
            this.query = Object.assign({}, this.$query);
            var { skeleton_style: t, enable_nv_home: a, ka_invite_code: o } = this.$query;
            this.s({
                skeletonStyle: t ? +t : 1,
                showSkeletonImg: true,
                showNvHomeButton: !!a,
                kaInviteCode: o
            });
            this.initDataFromCache();
            this.$eventChannel.on('refresh', () => {
                this._onLoad(e);
            });
            this._onLoad(e);
            this.B5 = (0, i.bV)(this.B5, 2000);
            this.B3 = this.B3.bind(this);
        },
        B5(e) {
            var t = Math.ceil(e / W);
            (0, i.K)({
                type: 'captain_scroll_screen_count',
                tags: {
                    count: t
                }
            });
        },
        onPageScroll(e) {
            var { scrollTop: t } = e;
            var { hideCouponSide: i } = this;
            this.B5(t);
            this.g1(t);
            i ||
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
                this.scrollHideTimer = 0;
            }, 2000);
        },
        g1: (0, i.bV)(function (e) {
            var { showScrollToTop: t, showCaptainBubble: i } = this;
            var a = e >= 1800;
            if (a !== t) {
                this.s({
                    showScrollToTop: a
                });
            }
            var o = e < 850;
            if (o !== i) {
                this.s({
                    showCaptainBubble: o
                });
            }
        }, 100),
        scrollToTop() {
            uni.pageScrollTo({
                scrollTop: 0
            });
        },
        initDataFromCache: (0, i._)(function () {
            var that = this;
            return (0, i.G)(
                (0, i.o)(
                    function () {
                        var { userNo: a, user_no: o } = that.$query || {};
                        var s = o || a;
                        var r = that._CS(s);
                        return (0, i.D)(function () {
                            if (r) {
                                var { bgUrl: a } = r;
                                var o = a + '?imageMogr2/thumbnail/375x/quality/50';
                                (0, i.gS)(o);
                                delete r.bgUrl;
                                return (0, i.f)(
                                    that.$setDataAsync(
                                        t(
                                            t({}, r),
                                            {},
                                            {
                                                cacheLoadCaptainFinish: true,
                                                thumbBgUrl: o
                                            }
                                        )
                                    ),
                                    function () {
                                        that.B2('captainCachePerf', {
                                            captainCacheRenderDuration: Date.now() - that.onLoadTime
                                        });
                                    }
                                );
                            }
                        });
                    },
                    function (t) {
                        console.error(t);
                        that.$infoByBatch({
                            msg: 'captian initDataFromCache error',
                            data: t
                        });
                    }
                )
            );
        }),
        _onLoad: (0, i._)(function (e) {
            var that = this;
            that.query = Object.assign({}, that.$query);
            var { ticket: a = '', scene: o = '' } = e || {};
            var { userNo: s } = e || {};
            var { share_scene: r, ticket_info: n = '', ref_share_user_no: l, is_auto_subscribe: c, public_account_auto_subscribe: h } = that.$query;
            var { user_no: p = s } = that.$query;
            that.query.userNo = p;
            var d = {};
            o = decodeURIComponent(o);
            return (0, i.d)(
                function () {
                    return '15' === r
                        ? ((a = n),
                          (0, i.f)(that.Cc(a), function (e) {
                              d = e;
                          }))
                        : (that.Ca(),
                          o && !p && that.B9(o) && (a = o.slice(2)),
                          (0, i.f)(that.queryShareInfo(a), function (e) {
                              d = e || {};
                          }));
                },
                function () {
                    if ((p && 'undefined' !== p) || !d.errorMsg) {
                        that.scene = d.shareScene || r || (that.B9(o) ? '' : o);
                        var { ownerUserNo: e, supplyUserNo: s } = d.extra || {};
                        p = e || s || d.shareUserNo || p || (that.B9(o) ? '' : o);
                        if (
                            26 === (null == d ? void 0 : d.shareScene) ||
                            67 === (null == d ? void 0 : d.shareScene) ||
                            104 === (null == d ? void 0 : d.shareScene) ||
                            c ||
                            (h && (that.userInfo.followCnt || 0) < 2)
                        ) {
                            that.B8();
                        }
                        if (d && 67 === d.shareScene) {
                            var { channelId: n = '' } = d.extra || {};
                            that.s({
                                refSubCodeNo: n
                            });
                        }
                        if ('10004' === r) {
                            that.Cp();
                        }
                        Object.assign(that.query, {
                            userNo: decodeURIComponent(p || ''),
                            ticket: a || '',
                            refShareUserNo: decodeURIComponent(l || '') || d.shareUserNo
                        });
                        that.referShareScene = d.shareScene || '';
                        that.$impr({
                            page_el_sn: u.c.pageImprEle,
                            extParams: {
                                user_no: that.query.userNo
                            }
                        });
                        return (0, i.d)(
                            function () {
                                if (p && 'undefined' !== p) {
                                    var e = Date.now() - that.onLoadTime;
                                    return (0, i.f)(that.initData(), function () {
                                        that.B2('captainBeforeInitData', {
                                            captainBeforeInitDataDuration: e
                                        });
                                    });
                                }
                            },
                            function () {
                                that.checkFrequencyShow('searchTips');
                                that.B6();
                            }
                        );
                    }
                    that.Cb(d);
                }
            );
        }),
        B6() {
            var e;
            var t = '' + ((null === (e = this.$query) || void 0 === e ? void 0 : e.need_query_bind_relation) || '');
            if (t) {
                this.s({
                    migrateBindTicket: t
                });
            }
        },
        B7() {
            this.s({
                migrateBindTicket: ''
            });
        },
        B8: (0, i._)(function () {
            var that = this;
            return (0, i.f)(i.E.call(that).getStore().catch(i.e), function () {
                var { $gray: t } = that;
                return (0, i.D)(function () {
                    if (t.locationSubscribeMessage) {
                        return (0, i.A)(i.F, function (t) {
                            var { startActivityAllAccept: i, mainSwitch: a } = t;
                            i && a
                                ? that.s({
                                      autoFollow: true
                                  })
                                : that.addTask('facePopup', 1, () => {
                                      that.s({
                                          showSubscribeModal: true
                                      });
                                  });
                        });
                    }
                    that.s({
                        autoFollow: true
                    });
                });
            });
        }),
        B9: (e) => 't=' === e.slice(0, 2),
        onUnload() {
            this.recordHelpSellSelectTab();
            i.J.remove(159, this.B3);
            i.J.cancel(122);
            this.hideFrequencyShow('searchTips');
            if (this.filterBarObserverCancel) {
                this.filterBarObserverCancel();
            }
            if (this.scrollHideTimer) {
                clearTimeout(this.scrollHideTimer);
            }
            this._CR();
        },
        onHide() {
            this.hideFrequencyShow('searchTips');
            this._CR();
        },
        onShow() {
            if (this.hasShow) {
                this.getCaptainData();
                this.ax();
                this.chatGetUnreadRedPoint();
            }
            this.B_();
        },
        B_() {
            var { isAdmin: e, isSelf: t } = this;
            if (e || t) {
                var i = this.zpSelectComponent('#top-share');
                if (i && 'function' == typeof i.initSubscribeInviteShareCard) {
                    i.initSubscribeInviteShareCard();
                }
            }
        },
        Ca() {
            i.w
                .getStorage({
                    key: '5'
                })
                .catch(() => {
                    this.s({
                        showFollowTip: true
                    });
                    i.w.setStorage({
                        key: '5',
                        data: true
                    });
                });
        },
        Cb: (0, i._)(function (e) {
            this.$infoByBatch({
                msg: 'queryShareInfo ticket fail: ' + e.errorMsg
            });
            return (0, i.f)(
                (0, i.aj)({
                    title: e.errorMsg,
                    icon: 'none',
                    duration: 1000
                }),
                function () {
                    (0, i.dz)({
                        url: i.L.index
                    });
                }
            );
        }),
        Cc: (0, i._)(function (e) {
            var that = this;
            var o = false;
            var s = false;
            return (0, i.f)(
                Promise.all([
                    that
                        .queryShareInfo(e, {
                            noErrorToast: true
                        })
                        .catch(i.e),
                    (0, i.gT)(true, true)
                        .then((e) => {
                            var { hasAccount: t, needAuthContact: a } = e;
                            o = (0, i.a7)([i.a6.ktt_helpsell], e).length > 0;
                            s = !!t && true !== a;
                        })
                        .catch(i.e)
                ]),
                function (i) {
                    var [r] = i;
                    if (r && r.extra) {
                        r.invalid
                            ? that.$showToast({
                                  title: '邀请已经失效'
                              })
                            : that.s({
                                  mentionManagerInfo: t(
                                      t(t({}, r.extra), r.transparentParams),
                                      {},
                                      {
                                          ticket: e,
                                          needSignProtocol: !!o,
                                          needAuth: !s
                                      }
                                  )
                              });
                    }
                    return r || {};
                }
            );
        }),
        initData: (0, i._)(function () {
            var that = this;
            var { userNo: t, show_all_tab: a } = that.query || {};
            return (0, i.f)(
                Promise.all([
                    that.getCaptainData({
                        isInit: true
                    }),
                    that.getActivityLevelGray()
                ]),
                function (o) {
                    var [s] = o;
                    (0, i.fO)(that.query.userNo).then((t) => {
                        that.s({
                            showPageDouble11: t
                        });
                    });
                    var { isHelpSell: r, isAdmin: n, isSelf: l } = that;
                    !r || n || a
                        ? that.ga()
                        : that.s({
                              helpSellTabType: 'helpSell'
                          });
                    i.J.remove(159, that.B3);
                    i.J.listen(159, that.B3);
                    that.CB();
                    that.chatGetUnreadRedPoint();
                    if (s) {
                        that.loadMoreActivity();
                        that.wW();
                        that.Ci();
                        that.checkMyAdminPerm();
                        that.queryBackgroundImg();
                        that.Cd();
                        if (n || l) {
                            that.B0();
                        }
                        this.$nextTick(() => {
                            that.B1();
                            that.bq({
                                userNo: t
                            });
                            that.Cf();
                            that.Cg();
                            that.C0();
                            that.C1(t);
                        });
                    }
                }
            );
        }),
        Cd: (0, i._)(function () {
            var that = this;
            return (0, i.f)(Promise.all([that.queryReceiveCouponList(), that.gh(), that.CC(), that.CZ(that.query.userNo)]), function () {
                var { showFixedLuckyLottery: t, couponList: i, liveInfo: a, marketingVo: o } = that;
                that.$impr({
                    page_el_sn: u.c.allWidget,
                    extParams: {
                        lucky_lottery: t,
                        coupon: !!(null == i ? void 0 : i.length),
                        invite_group: 1 !== (null == a ? void 0 : a.status) && 1 === (null == o ? void 0 : o.status)
                    }
                });
            });
        }),
        Ce() {
            var { isAdmin: e, isSelf: t, canRec: a } = this;
            var o = (0, i.c7)();
            var { auto_show_recommend_help_sell_dialog: s } = this.$query;
            !a ||
                o.inRecBlackList ||
                e ||
                t ||
                !s ||
                this.addTask('facePopup', 1, () => {
                    this.s({
                        recommendHelpSellDialogVisible: true
                    });
                });
        },
        Cf: (0, i._)(function () {
            var that = this;
            var { userNo: o } = that.query;
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, a.ad),
                            {},
                            {
                                data: {
                                    userNo: o,
                                    showLabelScene: 20001
                                }
                            }
                        )
                    )
                    .catch(i.e),
                function (t) {
                    var { result: i = {} } = t || {};
                    var { success: a = false } = i;
                    that.s({
                        topTopicFeedsData: i,
                        showTopTopicFeeds: a
                    });
                }
            );
        }),
        Cg: (0, i._)(function () {
            var that = this;
            var { userNo: t } = that.query || {};
            var a = t;
            try {
                a = decodeURIComponent(t);
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
            }
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_search_rec/shadow_words/shadow_words_list',
                        method: 'POST',
                        $e: true,
                        data: {
                            scene: 2,
                            user_no: a
                        },
                        noRequestLog: true
                    })
                    .catch(i.e),
                function (t) {
                    if (t && t.success) {
                        var i = t.result || {};
                        var { shadow_word_list: a = [] } = i;
                        that.s({
                            searchScrollWord:
                                a.map((e) => ({
                                    value: e
                                })) || [],
                            current: 0,
                            showScroll: true,
                            ifShowText: true
                        });
                    }
                }
            );
        }),
        Ch() {
            var { searchScrollWord: e, current: t } = this;
            this.$eventChannel.onceOnShow(320, (e) => {
                this.s({
                    searchScrollWord: e,
                    current: 0,
                    showScroll: true
                });
            });
            this.$eventChannel.emitPromise(319, this.bk(e, t));
            this.f9({
                success: () => {
                    this.s({
                        showScroll: false
                    });
                }
            });
        },
        ignoreTap() {},
        changeIndex(e) {
            if ('autoplay' === e.detail.source) {
                this.s({
                    current: e.detail.current
                });
            }
        },
        Ci: (0, i._)(function () {
            var that = this;
            return (0, i.f)(Promise.all([that.inviteHelpSellers(), that.Co(), that.Ce(), that.gj(), that.Cn()]).catch(i.e), function () {
                that.aC('facePopup');
            });
        }),
        checkMyAdminPerm() {
            this.queryMyAdminPerm(false, () => {
                this.s({
                    homepageSetting: this.checkPerm('homepage_setting', false)
                });
                this.an();
            });
        },
        Cj() {
            this.s({
                showMentionManagerPopup: false
            });
        },
        queryShareInfo: (0, i._)(function (e, a) {
            if (void 0 === a) {
                a = {};
            }
            return e
                ? (0, i.o)(
                      function () {
                          return (0, i.f)(
                              (0, i.b)(
                                  t(
                                      t(t({}, s.q), a),
                                      {},
                                      {
                                          data: {
                                              ticket: e
                                          }
                                      }
                                  )
                              ),
                              function (e) {
                                  return e || {};
                              }
                          );
                      },
                      function (e) {
                          return {
                              errorMsg: e.errorMsg
                          };
                      }
                  )
                : {};
        }),
        getCaptainData: (0, i._)(function (e) {
            var { isInit: a = false } = void 0 === e ? {} : e;
            var that = this;
            var { mentionManagerInfo: r } = that;
            var { userNo: n, refShareUserNo: l, _x_custom_ticket: c } = that.query || {};
            if (n) {
                var h = decodeURIComponent(n);
                return (0, i.o)(
                    function () {
                        var e = Date.now();
                        return (0, i.f)(
                            (0, i.b)(
                                t(
                                    t({}, o.p),
                                    {},
                                    {
                                        noErrorToast: true,
                                        data: {
                                            userNo: h,
                                            refShareUserNo: l,
                                            customTicket: c
                                        }
                                    }
                                )
                            ),
                            function (a) {
                                var o = Date.now() - e;
                                var n = a.result || {};
                                var {
                                    followerAvatarList: l = [],
                                    isAdmin: c,
                                    isHelpSell: u,
                                    vipInfo: d = {},
                                    pointMallInfo: g = {},
                                    shopInfo: f = {},
                                    introduction: v,
                                    applyAuditStatus: m,
                                    activityCategoryStatList: S = [],
                                    showCategory: y = false,
                                    onlyDefaultCategory: _ = false,
                                    specialShowType: w,
                                    globalFirstDiscountInfo: b = {},
                                    isOfficialShowUser: C,
                                    tipsToCuser: L = [],
                                    showTopicActTab: T,
                                    bgUrl: k,
                                    notInGray: A,
                                    repuStatOption: N,
                                    statOption: P,
                                    isEnterpriseTagUser: D,
                                    markExtInfo: M,
                                    showLocalLife: $,
                                    canRec: R,
                                    isRealNameCapt: q,
                                    followerCount: E,
                                    userVisibleActivityCount: U,
                                    orderCount: B,
                                    isAcgCapt: H,
                                    labelList: x
                                } = n;
                                that.isAcgTheme = !!H;
                                (0, i.b5)((0, i.eN)(!!H));
                                var F = (P || []).map((e) => {
                                    var i = e.data + '';
                                    var a = parseFloat(i);
                                    var o = ('' + i).replace('' + a, '');
                                    return t(
                                        t({}, e),
                                        {},
                                        {
                                            num: a,
                                            baseUnit: o
                                        }
                                    );
                                });
                                var O = (N || []).concat(F);
                                that.b2({
                                    activityCategoryStatList: S,
                                    showCategory: y,
                                    onlyDefaultCategory: _
                                });
                                var V = (l || []).slice(0, 5);
                                var G = 36 + 28 * (V.length - 1) + 8;
                                var W = {
                                    uid: h,
                                    userNo: h,
                                    userName: (n || {}).nickName,
                                    wordMouthInfo: (0, i.f0)(M),
                                    followerCount: (0, i.fJ)(E, true),
                                    orderCount: (0, i.fJ)(B, true),
                                    userVisibleActivityCount: (0, i.fJ)(U, true)
                                };
                                var j = (0, i.cf)(h);
                                j ? that.$switchUserNo('') : c ? that.$switchUserNo(h) : A && that.$switchUserNo('');
                                var z = i.d5.call(
                                    that,
                                    n.tagList || [],
                                    t(
                                        {
                                            isB: j || c
                                        },
                                        n
                                    )
                                );
                                var Y = {};
                                if (f) {
                                    Y.mallInfo = t(
                                        t({}, f),
                                        {},
                                        {
                                            visible: 2 === f.shopOpenStatus
                                        }
                                    );
                                    if (null == f ? void 0 : f.goodsInfoWithSkuList) {
                                        null == f ||
                                            f.goodsInfoWithSkuList.forEach((e) => {
                                                e.priceDisplay = i.N.price(e.minOnSaleGroupPrice, 100);
                                            });
                                    }
                                }
                                if (!j) {
                                    var { vipEntryInfo: Z, pointMallEntryInfo: Q } = (0, p.f)({
                                        vipEntryInfo: d,
                                        pointMallEntryInfo: g
                                    });
                                    Y.vipEntryInfo = Z || {};
                                    Y.pointMallEntryInfo = Q || {};
                                }
                                if (b) {
                                    b.couponAmountStr = i.N.price((0, i.k)(b || {}, 'globalFirstDiscountInfo.couponAmount') || 0, 100);
                                }
                                if (!j && r && r.siteNo) {
                                    that.addTask('facePopup', 1, () => {
                                        that.s({
                                            showMentionManagerPopup: true
                                        });
                                    });
                                }
                                var X = k || (D ? J : K);
                                var ee = Date.now();
                                that.s(
                                    t(
                                        t(
                                            {
                                                userNo: h,
                                                tagList: z,
                                                labelList: x,
                                                specialShowType: w,
                                                statAndRepoStatOption: O,
                                                captainData: Object.assign({}, n, W),
                                                marginLeft: G,
                                                bgUrl: X,
                                                isThemeDecoration: n.isThemeDecoration,
                                                preBgUrl: X,
                                                mobile: n.mobile || '',
                                                followerAvatarList: V,
                                                hasFollow: n.subscribed,
                                                isHelpSell: u,
                                                canRec: R,
                                                helpSellApplyIsUnderReview: m === I.H.UNDER_REVIEW,
                                                helpSellRate: +((n.recCommissionRate || 0) / 1000).toFixed(1),
                                                isSelf: j,
                                                isAdmin: 1 === c,
                                                showApplyHelpSell: !!n.showApplyHelpSell
                                            },
                                            Y
                                        ),
                                        {},
                                        {
                                            captainIntroWrap: (0, i.ei)(v || '', 26) > 544,
                                            topShareParams: {
                                                ownerUserNo: h,
                                                shareScene: j || c ? 2 : 3,
                                                shareType: i.ef.TIMELINE,
                                                transparentParams: {
                                                    skeleton_style: C ? 2 : 1
                                                }
                                            },
                                            hadHelpSelled: n.hadHelped,
                                            globalFirstDiscountInfo: b,
                                            loadCaptainInfoFinish: true,
                                            mallLogoutTip: (L.find((e) => 1 === e.type) || {}).content,
                                            showTopicActTab: T,
                                            showTopicActivityCreateIcon: T && (j || 1 === c),
                                            showLocalLife: $,
                                            isRealNameCapt: q
                                        }
                                    ),
                                    () => {
                                        that.B2('captainPerf', {
                                            captainLoadDuration: Date.now() - that.onLoadTime,
                                            captainSetDataDuration: Date.now() - ee,
                                            captainFetchDuration: o
                                        });
                                    }
                                );
                                n.subscribed ||
                                    that.$impr({
                                        page_el_sn: that.trackingInfo.headFollowEle
                                    });
                                return true;
                            }
                        );
                    },
                    function (e) {
                        if (971001 === (null == e ? void 0 : e.errorCode)) {
                            that.G();
                            return Promise.reject(
                                new i.bq({
                                    errMsg: '授权手机号'
                                })
                            );
                        }
                        var t = null == e ? void 0 : e.errorMsg;
                        return (0, i.d)(
                            function () {
                                if (void 0 !== z[null == e ? void 0 : e.errorCode]) {
                                    return (0, i.f)(
                                        (0, i.aj)({
                                            title: z[null == e ? void 0 : e.errorCode] || t
                                        }),
                                        function () {
                                            (0, i.an)();
                                        }
                                    );
                                }
                                (0, i.h)({
                                    title: t
                                });
                            },
                            function () {
                                that.s({
                                    loadCaptainInfoFinish: true
                                });
                                return false;
                            }
                        );
                    }
                );
            }
        }),
        handleItemClick(e) {
            var { helpSellTabType: t, captainData: a, isSelf: o, isAdmin: s } = this;
            var r = 'helpSell' === t;
            var n = (0, i.g)(e);
            var { activityNo: l, displayType: c, isCoronaGroup: h, requestId: u } = n;
            var p = {
                displayType: c,
                isCoronaGroup: h,
                isSelf: o,
                activityParams: {
                    captain_help_sell_tab: r ? 1 : 0,
                    _x_request_id: u,
                    _x_rec_universal_src: r ? '5' : '4',
                    skeleton_style: a.isOfficialShowUser ? 2 : 1
                }
            };
            o || s || this.setActivityInitData(n);
            (0, i.bK)(l, p);
            if (a.userNo) {
                (0, i.cr)(a.userNo);
            }
        },
        showRecommendHelpSellDialog() {
            this.$click({
                page_el_sn: u.c.recommendHelpSellBtnEle
            });
            this.s({
                recommendHelpSellDialogVisible: true
            });
        },
        Ck() {
            this.s({
                recommendHelpSellDialogVisible: false
            });
        },
        Cl(e) {
            (0, i.y)({
                page_el_sn: u.c.inviteBtnEle
            });
            var { isSelf: a, isAdmin: o, headHelpSellTrackingInfo: s } = this;
            var { userNo: r = '' } = this.query || {};
            var { inviteType: n } = (0, i.g)(e);
            var l = {
                showEntry: a || o,
                userNo: r
            };
            this.s({
                showShare: true,
                panelSharePosition: c.S.SHARE_PANEL_PERSIONAL,
                isServerRender: true,
                preLoad: true,
                panelShareTrackingInfo: t(
                    t({}, s),
                    {},
                    {
                        ownerUserNo: r
                    }
                ),
                shareRelateInfo: l,
                inviteType: n,
                clickHelpSell: true,
                recommendHelpSellDialogVisible: false,
                shareParams: {
                    ownerUserNo: r,
                    shareScene: 20,
                    shareType: i.ef.TIMELINE,
                    path: i.L.captain,
                    params: {
                        user_no: r,
                        paramsFromServer: ['ticket']
                    }
                },
                shareInfo: null,
                type: E.REC_HELPSEL
            });
        },
        handleShare: (0, i._)(function (e) {
            var that = this;
            var o = e.detail || {};
            var s = (0, i.k)(o, 'displayImageList[0].picUrl');
            var { isSelf: r, isAdmin: n, captainData: l } = that;
            var h = that.$getCurrentProxyUserNo() || (0, i.ae)() || '';
            var u = (0, i.k)(o, 'helpSellCopyActivity') || {};
            var p = (0, i.k)(u, 'status');
            var d = (0, i.k)(o, 'isCoronaGroup');
            var g = (0, i.k)(o, 'subActivityType');
            that.s({
                selectedItem: o
            });
            var f = {
                showEntry: r || n,
                activityNo: o.activityNo,
                userNo: l.userNo
            };
            var v = Object.assign(
                t(
                    t({}, that.k()),
                    {},
                    {
                        collection_activity_no: o.activityNo || ''
                    }
                ),
                r || n || [i.cn.CAN_SHARE_SELL, i.cn.HAS_SHARE_SELL].indexOf(p) > -1 || h === o.ownerUserNo
                    ? {
                          _x_group_user_no: h
                      }
                    : {}
            );
            return (0, i.f)(that.ae(e, u, v), function () {
                that.s({
                    clickHelpSell: false,
                    showShare: true,
                    panelSharePosition: c.S.SHARE_PANEL_GROUP,
                    isServerRender: false,
                    preLoad: true,
                    shareRelateInfo: f,
                    panelShareTrackingInfo: t(
                        t({}, that.sharePanelShareTrackingInfo),
                        {},
                        {
                            activityNo: o.activityNo
                        }
                    ),
                    shareInfo: {
                        activityNo: o.activityNo,
                        shareScene: d ? 63 : 10,
                        title: o.title || i.g1.title,
                        path: d ? i.L.signUpCheckout : i.L.activity,
                        imageUrl: s || i.g1.imageUrl,
                        params: v
                    },
                    subActivityType: g,
                    showExternalLink: h === o.ownerUserNo
                });
            });
        }),
        hideShare() {
            this.s({
                showShare: false,
                type: E.DEFAULT,
                shareParams: {},
                shareInfo: null,
                shareRelateInfo: {},
                selectedItem: {},
                newSharePanel: false,
                preLoad: false
            });
        },
        vx() {
            var { captainData: e, isSelf: t } = this;
            e.inAddressEntryPopulation
                ? t
                    ? (0, i.O)({
                          url: i.L.setBussinessAddress
                      })
                    : this.$showToast({
                          title: '仅团长本人可进行经营地址核验'
                      })
                : (0, i.O)({
                      url: i.L.personalPageSetting,
                      params: {
                          is_set_address: 1
                      }
                  });
        },
        goToPersonalSetting() {
            (0, i.y)({
                page_el_sn: u.c.personSettingBtnEle
            });
            (0, i.O)({
                url: i.L.personalPageSetting
            });
        },
        Cm() {
            var { isSelf: e, isAdmin: t, homepageSetting: i } = this;
            if (e || t) {
                if (t && !i) {
                    return void this.$showToast({
                        title: '无权限，请联系团长开通'
                    });
                }
                this.goToPersonalSetting();
            }
        },
        goToChat() {
            var { isSelf: e, isAdmin: t, userNo: a = '', captainData: o, userInfo: s } = this;
            this.$click({
                page_el_sn: u.c.goToChat
            });
            e || t
                ? g.g.call(this, o.userNo, s.userNo)
                : (0, i.gr)({
                      toUserNo: a,
                      contactUrl: this.enterpriseWeChatContactUrl
                  });
        },
        myGroupMember() {
            (0, i.y)({
                page_el_sn: u.c.groupMemberBtnEle
            });
            var { isSelf: e, isAdmin: t } = this;
            if (e || t) {
                (0, i.O)({
                    url: i.L.myGroupMember,
                    params: {
                        total: this.captainData.followerCount
                    }
                });
            }
        },
        Cn: (0, i._)(function () {
            var that = this;
            var { isAdmin: t, isSelf: a } = that;
            return (0, i.D)(function () {
                if (t || a) {
                    that.topShareComponent = that.zpSelectComponent('#top-share');
                    return (0, i.D)(function () {
                        if (that.topShareComponent && 'function' == typeof that.topShareComponent.checkShowCaptainSubscribePanel) {
                            return (0, i.a8)(that.topShareComponent.checkShowCaptainSubscribePanel());
                        }
                    });
                }
            });
        }),
        Co() {
            var { isAdmin: e, isSelf: t } = this;
            e ||
                t ||
                (7 === this.referShareScene &&
                    (e ||
                        this.addTask('facePopup', 1, () => {
                            this.s({
                                showInviteAdminPopup: true
                            });
                        })));
        },
        Cp() {
            var { scene: e, robotTicket: t, userNo: a } = this.query;
            this.$baseRequest({
                url: '/api/ktt_vip/point_mall/customer/personal_home_page/sign_in',
                $c: true,
                $s: true,
                data: {
                    ownerUserNo: decodeURIComponent(a),
                    scene: e,
                    ticket: t
                }
            }).then((e) => {
                var { signInSuccess: t, receivePoint: i } = (null == e ? void 0 : e.result) || {};
                if (t) {
                    this.addTask('facePopup', 1, () => {
                        this.s({
                            showCheckInPopup: true,
                            checkInPoint: i
                        });
                    });
                }
            }, i.e);
        },
        Cq() {
            this.s({
                showCheckInPopup: false
            });
        },
        Cr() {
            this.s({
                showInviteAdminPopup: false
            });
        },
        agreeAdminInvite: (0, i._)(function () {
            var that = this;
            var { isSelf: o } = that;
            var { ticket: s, userNo: r } = that.query;
            if (!that.agreeAdminInviteLoading) {
                return (0, i.G)(
                    (0, i.o)(
                        function () {
                            that.agreeAdminInviteLoading = true;
                            return (0, i.f)(
                                (0, i.b)(
                                    t(
                                        t({}, a.ae),
                                        {},
                                        {
                                            data: {
                                                ticket: s
                                            }
                                        }
                                    )
                                ),
                                function () {
                                    that.agreeAdminInviteLoading = false;
                                    (0, i.h)({
                                        title: '接受成功',
                                        icon: 'none'
                                    });
                                    that.s({
                                        showInviteAdminPopup: false,
                                        isAdmin: true
                                    });
                                    that.$switchUserNo(o ? '' : r);
                                }
                            );
                        },
                        function (t) {
                            that.agreeAdminInviteLoading = false;
                            (0, i.h)({
                                title: 35010 === t.error_code ? '接受失败，此次邀请已绑定其他管理员，请重新邀请！' : '接受失败',
                                icon: 'none',
                                duration: 3000
                            });
                        }
                    )
                );
            }
        }),
        showBg() {
            var { isAdmin: e, isSelf: t } = this;
            e || t
                ? this.s({
                      showBgSelector: true
                  })
                : this.previewImage();
        },
        Cs(e) {
            var { bgUrl: t } = e.detail || {};
            this.s({
                showBgSelector: false,
                bgUrl: t || this.preBgUrl
            });
        },
        Ct(e) {
            var { bgUrl: t } = e.detail;
            this.s({
                bgUrl: t
            });
        },
        queryBackgroundImg: (0, i._)(function () {
            var that = this;
            var { isAdmin: t, isSelf: a } = that;
            return (0, i.D)(function () {
                if (t || a) {
                    return (0, i.f)(
                        (0, l.q)({
                            data: {
                                backgroundType: 0
                            }
                        }).catch(i.e),
                        function (t) {
                            var { list: i = [], mall_theme: a = w.M.NONE } = t || {};
                            that.s({
                                bgImgList: i,
                                mallTheme: a
                            });
                        }
                    );
                }
            });
        }),
        Cu: (0, i._)(function (e) {
            var { bgUrl: t } = e.detail || {};
            this.Cs(e);
            return (0, i.G)(
                (0, i.o)(
                    function () {
                        return (0, i.f)(
                            (0, a.af)({
                                data: {
                                    bgUrl: t
                                }
                            }),
                            function () {
                                (0, i.h)({
                                    title: '主页背景设置成功',
                                    icon: 'none'
                                });
                            }
                        );
                    },
                    function () {
                        (0, i.h)({
                            title: '主页背景设置失败',
                            icon: 'none'
                        });
                    }
                )
            );
        }),
        Cv() {
            var { preBgUrl: e, defaultBgUrl: t } = this;
            this.s({
                bgUrl: e || t,
                showBgSelector: false
            });
        },
        handleSubscribeChange(e) {
            var { isFollow: t, isAuto: a, showModalToast: o } = (0, i.g)(e);
            var { canReceiveSubscribeCoupon: s, showSubscribeModal: r } = this;
            var n = !!t;
            var l = s && n;
            var c = !l && o;
            var h = {
                hasFollow: n,
                showRedPacketPop: l,
                redPacketType: i.W.subscribe,
                subscribeChange: true,
                showSubscribeSuccessModal: c
            };
            if (r) {
                h.showSubscribeModal = false;
                if (!c) {
                    this.$showToast({
                        title: '订阅成功'
                    });
                }
            }
            this.s(h);
            this.$click({
                page_el_sn: i.bC.feedsSubscribeEle,
                extParams: {
                    is_subscribe: n,
                    is_auto: a
                }
            });
        },
        showToast(e) {
            (0, i.h)({
                title: e,
                icon: 'none'
            });
        },
        afterTopOperation(e) {
            if (e) {
                (0, i.gi)(this, '.user-detail', {
                    skipNavBar: true
                });
            }
            this.s({
                isFinishLoading: false
            });
            this.getCaptainModel().reset();
            this.loadMoreActivity();
        },
        handleGoMyMemberCard() {
            var { vipRuleStatus: e } = this.vipEntryInfo;
            if (e !== d.V.CLOSED) {
                var { userNo: t } = this.query || {};
                (0, i.O)({
                    url: i.L.myMembershipCards,
                    params: {
                        group_owner_user_no: t
                    }
                });
            } else {
                this.s({
                    showVipInfoDialog: true
                });
            }
        },
        Cw() {
            var { captainData: e, specialShowType: t } = this;
            var { showCaptainIntro: o } = this.captainData;
            if (o || (t === a.ab.HIDE_PERSONAL_DES && e.publicCaptainTextPreview)) {
                (0, i.O)({
                    url: i.L.helpSellIntroduceToC,
                    params: {
                        avatar: e.avatar,
                        user_no: e.userNo,
                        intro_show_type: T.I.SELF
                    }
                });
            }
        },
        Cx() {
            this.s({
                showVipInfoDialog: false
            });
        },
        updateSubscribeRedpacketInfo(e) {
            var { canReceiveSubscribeCoupon: t, subscribeRedPacketInfo: a, showSubscribeRedpacketDialog: o } = (0, i.g)(e);
            this.s({
                subscribeRedPacketInfo: a,
                canReceiveSubscribeCoupon: t,
                showRedPacketPop: o,
                redPacketType: i.W.subscribe
            });
        },
        sx: (0, i.bM)(
            (0, i._)(function () {
                var that = this;
                var { userNo: t } = that.query || {};
                var { store: a = {} } = getApp();
                var {
                    biz: { lockSubStatusVal: o }
                } = a.getState && a.getState();
                var s = decodeURIComponent(t);
                return (0, i.f)(
                    (0, n.g)({
                        data: {
                            user_no: s,
                            select_always: o !== i.gE
                        }
                    }).catch(() => ({})),
                    function (t) {
                        if (t && t.result) {
                            var i = t.result || {};
                            var { couponInfoV2: a } = i;
                            that.s({
                                showRedPacketPop: false,
                                couponInfoV2: a,
                                showOpenPacket: true,
                                couponAmount: a.couponAmountDesc,
                                canReceiveSubscribeCoupon: false
                            });
                        } else {
                            that.s({
                                showOpenPacket: false
                            });
                            that.queryReceiveCouponList();
                        }
                    }
                );
            })
        ),
        goToCaptainShop() {
            var e;
            var { mallInfo: t, captainData: a } = this;
            var o = u.c.goToMall;
            if (1 === (null === (e = null == a ? void 0 : a.shopInfo) || void 0 === e ? void 0 : e.mallPhpEntLayout)) {
                o = u.c.newMallEntrance;
            }
            this.$click({
                page_el_sn: o
            });
            (0, i.O)({
                url: i.L.captainShop,
                params: {
                    collection_activity_no: t.activityNo
                }
            });
        },
        queryReceiveCouponList: (0, i._)(function () {
            var that = this;
            var { userNo: a } = that.query || {};
            var o = decodeURIComponent(a);
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, r.q),
                            {},
                            {
                                data: {
                                    ownerUserNo: o,
                                    size: 10,
                                    offset: 0,
                                    couponStatus: 1
                                }
                            }
                        )
                    )
                    .catch(i.e),
                function (t) {
                    var a = (0, i.k)((t = t || {}), 'result.couponList') || [];
                    var o = {
                        couponList: a
                    };
                    if (a.length) {
                        var s = (0, i.am)();
                        var r = a.sort((e, t) => t.couponAmount - e.couponAmount);
                        var n = r.findIndex((e) => {
                            var { effectiveTimeEnd: t } = e;
                            return t > s && t < s + 86400000;
                        });
                        var l = n > 0 ? r[n] : r[0];
                        var { couponAmount: c, effectiveTimeStart: h, effectiveTimeEnd: u } = l || {};
                        Object.assign(o, {
                            showCouponInfo: {
                                couponAmount: i.N.price(c, 100),
                                effectiveTimeEnd: u,
                                effectiveTimeStart: h,
                                showTime: n >= 0
                            },
                            serverTime: s
                        });
                    }
                    that.s(o);
                }
            );
        }),
        forwardLabelSet() {
            (0, i.O)({
                url: i.L.areaRankLabelSet
            });
        },
        sv() {
            this.s({
                showOpenPacket: false
            });
            this.queryReceiveCouponList();
        },
        sw() {
            this.s({
                showRedPacketPop: false
            });
        },
        goToPointMall() {
            var { userNo: e } = this.query || {};
            var t = decodeURIComponent(e);
            if (t) {
                (0, i.T)({
                    pageName: 'ktt_point_mall',
                    params: {
                        owner_user_no: t
                    }
                });
            }
        },
        submitApplyHelpSell() {
            this.s({
                showApplyHelpSell: false,
                showApplyHelpSellGuideDialog: true
            });
            i.J.triggerOnce(195);
        },
        submitApplyHelpSellDialog() {
            this.getCaptainData();
            this.s({
                showApplyHelpSellGuideDialog: true
            });
        },
        changeFollowStatus() {
            this.s({
                hasFollow: true
            });
        },
        Cy() {
            this.s({
                showApplyHelpSellGuideDialog: false
            });
        },
        Cz(e) {
            var { isNew: t } = (0, i.g)(e);
            var { captainData: a } = this;
            (0, A.n)({
                url: i.L.couponCenter,
                params: {
                    user_no: a.userNo,
                    is_from_captain: '1'
                },
                requireParams: ['user_no']
            });
            this.$click({
                page_el_sn: u.c.couponWidget,
                extParams: {
                    is_new: t
                }
            });
        },
        CA() {
            this.s({
                hasSubscribetips: true
            });
        },
        CB() {
            i.J.cancel(122);
            i.J.listen(122, (t) => {
                var { collectionActivityNo: a } = t;
                (0, i.gQ)({
                    data: {
                        activityNo: a
                    }
                }).then((t) => {
                    var o = (0, i.k)(t || {}, 'result.0');
                    if (o) {
                        var { informType: s = i.gU.INFORM_ALL } = o;
                        var { userActivityList: r } = this;
                        var n = r.findIndex((e) => e.activityNo === a);
                        if (n >= 0) {
                            this.s(e({}, 'userActivityList[' + n + '].informType', s));
                        }
                    }
                });
            });
        },
        CC() {
            var { userNo: e } = this.query || {};
            var { captainData: o } = this;
            return this.$baseRequest(
                t(
                    t({}, a.ac),
                    {},
                    {
                        data: {
                            user_no: e
                        }
                    }
                )
            )
                .then((e) => {
                    if (e && e.result) {
                        var { liveInfoVo: a, marketingVo: s } = e.result || {};
                        a
                            ? this.s({
                                  liveInfo: t(
                                      t({}, a),
                                      {},
                                      {
                                          playUrlList: (0, i.k)(a || {}, 'livePlayUrlVolist') || [],
                                          liveCover: a.cover || o.avatar
                                      }
                                  )
                              })
                            : s &&
                              this.s({
                                  inviteCouponAmount: (0, i.k)(s, 'marketingPrizeVo.couponAmount') / 100,
                                  marketingVo: s
                              });
                    } else {
                        this.s({
                            liveInfo: {}
                        });
                    }
                })
                .catch((e) => {
                    this.$infoByBatch({
                        msg: 'query live info fail',
                        data: e
                    });
                    this.s({
                        liveInfo: {}
                    });
                });
        },
        CD() {
            (0, i.gi)(this, '.search-bar-observer', {
                skipNavBar: true
            });
        },
        CE() {
            this.$click({
                page_el_sn: u.c.goToLhb
            });
            var { userNo: e } = this.query || {};
            var t = decodeURIComponent(e);
            var { helpSellRewardInfo: a } = this;
            (0, i.O)({
                url: i.L.helpSellRewardToC,
                params: {
                    award_act_id: a.awardActId,
                    user_no: t
                }
            });
        },
        CF: (0, i._)(function (e) {
            var t;
            var a;
            var o;
            var { roomId: s } = this;
            if (!s) {
                var { src: r } = (0, i.g)(e);
                return (0, i.A)(i.gV, function (e) {
                    var { windowWidth: t, pixelRatio: a } = e;
                    r = (0, i.dS)(r, {
                        resizeWidth: t * a
                    });
                    var { currentUrl: o, urlList: s } = (0, b.g)({
                        current: r,
                        urls: [r]
                    });
                    i.w.previewImage({
                        current: o,
                        urls: s
                    });
                });
            }
            'tuan_live_user' ===
            (null === (o = null === (a = null === (t = this.$currentPage) || void 0 === t ? void 0 : t.$referPage) || void 0 === a ? void 0 : a.pageProperties) || void 0 === o
                ? void 0
                : o.page_name)
                ? (0, i.dy)()
                : (0, i.O)({
                      url: i.L.liveRoom,
                      params: {
                          roomId: s
                      }
                  });
        }),
        CG() {
            this.$impr({
                page_el_sn: u.c.receiveGlobalDiscountBtn
            });
            (0, i.K)({
                type: 'newer_discount',
                tags: {
                    newerDiscount: 'global-total'
                }
            });
        },
        CH(e) {
            var { hasFollow: t } = (0, i.g)(e);
            this.s({
                hasFollow: t
            });
        },
        handleReceiveGlobalDiscountCoupon() {
            var { userNo: e } = this.query || {};
            var { globalFirstDiscountInfo: { canSendCoupon: t } = {} } = this;
            if (t && e) {
                this.$baseRequest({
                    url: '/api/ktt_group/platform_subsidy/v2/global_first_discount/send_coupon',
                    $s: true,
                    $c: true,
                    data: {
                        ownerUserNo: e
                    }
                })
                    .then(() => {
                        (0, i.h)({
                            title: '领取成功',
                            icon: 'none'
                        });
                        this.CI();
                    })
                    .catch(i.e);
                (0, i.K)({
                    type: 'newer_discount',
                    tags: {
                        newerDiscount: 'global-receive'
                    }
                });
                this.$click({
                    page_el_sn: u.c.receiveGlobalDiscountBtn
                });
            }
        },
        CI() {
            this.s({
                'globalFirstDiscountInfo.canSendCoupon': false,
                'globalFirstDiscountInfo.hasReceivedCoupon': true
            });
        },
        wW() {
            this.filterBarObserverCancel = (0, i.gR)({
                target: '.filter-bar-observer',
                context: this,
                slideIn: () => {
                    this.s({
                        filterBarStickied: false
                    });
                },
                slideOut: () => {
                    this.s({
                        filterBarStickied: true
                    });
                }
            });
        },
        handleHeaderShowChange(e) {
            var { show: t } = (0, i.g)(e);
            this.s({
                headerShown: t
            });
        },
        createPoster() {
            this.topShareComponent || (this.topShareComponent = this.zpSelectComponent('#top-share'));
            if (this.topShareComponent) {
                this.topShareComponent.createPoster();
            }
        },
        hideSkeletonImg() {
            this.s({
                showSkeletonImg: false
            });
        },
        CJ() {
            this.$click({
                page_el_sn: 8784273
            });
            (0, i.O)({
                url: i.L.topicActivitySelect
            });
        },
        CK(e) {
            var { operatePanelType: t } = this;
            var a = this.onChooseChange;
            switch (t) {
                case i.gP.NORMAL:
                    a = this.onChooseChange;
                    break;
                case i.gP.TOPIC:
                    a = this.ea;
            }
            a.call(this, e);
        },
        CL() {
            this.s({
                showFeedsSkeleton: false
            });
        },
        CM(e) {
            var { idx: t } = (0, i.g)(e);
            var { topicActivityList: a } = this;
            var { activityTopicNo: o } = a[t];
            this.$impr({
                page_el_sn: 7556059,
                extParams: {
                    activity_topic_no: o
                }
            });
        },
        CN() {
            var { $gray: e, lockSubStatus: t } = this;
            this.$impr({
                page_el_sn: i.bC.feedsSubscribeEle,
                extParams: {
                    is_subscribe_msg_show: e.locationSubscribeMessage && !t
                }
            });
        },
        CO() {
            var { isSelf: e, isAdmin: t } = this;
            if (e || t) {
                this.$showToast({
                    title: '管理员或本人无法订阅'
                });
                return this.s({
                    showSubscribeModal: false
                });
            }
            this.triggerSubscribe();
        },
        triggerSubscribe() {
            this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
            if (this.followComponent) {
                this.followComponent.triggerSubscribe();
            }
        },
        CP() {
            this.s({
                showSubscribeModal: false
            });
        },
        updateLockSubStatus() {
            this.s({
                showSubscribeModal: false
            });
        },
        CQ(e) {
            var { name: a, data: o = {} } = (0, i.g)(e);
            this.cacheCompData[a] = t(t({}, this.cacheCompData[a]), o);
        },
        _CR() {
            var { loadCaptainInfoFinish: e, userNo: t } = this;
            if (e) {
                this._aq({
                    userNo: t,
                    dataKeyList: [
                        'tagList',
                        'specialShowType',
                        'statAndRepoStatOption',
                        'captainData',
                        'marginLeft',
                        'bgUrl',
                        'isThemeDecoration',
                        'preBgUrl',
                        'mobile',
                        'followerAvatarList',
                        'hasFollow',
                        'isHelpSell',
                        'helpSellApplyIsUnderReview',
                        'helpSellRate',
                        'isSelf',
                        'isAdmin',
                        'showApplyHelpSell',
                        'mallInfo',
                        'vipEntryInfo',
                        'pointMallEntryInfo',
                        'captainIntroWrap',
                        'topShareParams',
                        'hadHelpSelled',
                        'globalFirstDiscountInfo',
                        'mallLogoutTip',
                        'showTopicActTab',
                        'showTopicActivityCreateIcon',
                        'showLocalLife',
                        'isRealNameCapt',
                        'showVideo',
                        'subscribeCountText',
                        'hidePositiveInfo',
                        'showCategory',
                        'this_cacheCompData'
                    ],
                    storgeKey: '134'
                });
            }
        },
        _CS(e) {
            return this._ar({
                userNo: e,
                storgeKey: '134'
            });
        },
        CT() {
            this.$impr({
                page_el_sn: u.c.couponWidget,
                extParams: {
                    is_new: true
                }
            });
        },
        CU() {
            this.$impr({
                page_el_sn: u.c.inviteNewJoinGroupWidget,
                extParams: {
                    is_new: true
                }
            });
        },
        CV() {
            this.$impr({
                page_el_sn: u.c.luckyLottery,
                extParams: {
                    is_new: true
                }
            });
        },
        _overWriteAfterTopicActivityTopChange() {
            this.getTopicModel().reset();
            (0, i.gi)(this, '.user-detail', {
                skipNavBar: true
            });
            this.loadTopicActivityListList();
        },
        _overWriteAfterHomePageResourcesChange() {
            this.Cf();
        },
        _overWriteGetTopicOperateList() {
            var { topicActivityList: e } = this;
            return {
                list: e,
                listName: 'topicActivityList'
            };
        },
        _overWriteGetOperateList() {
            var { helpSellTabType: e, userActivityList: t, helpSellActivityList: i } = this;
            return 'all' === e
                ? {
                      list: t,
                      listName: 'userActivityList',
                      statusName: 'activityStatus'
                  }
                : {
                      list: i,
                      listName: 'helpSellActivityList',
                      statusName: 'activityStatus'
                  };
        },
        CW() {
            this.sv();
            (0, i.gi)(this, '#filter-tab', {
                skipNavBar: true
            });
        },
        CX(e) {
            var { isBuy: t } = (0, i.g)(e);
            this.s({
                showSubscribeSuccessModal: false
            });
            if (t) {
                (0, i.gi)(this, '#filter-tab', {
                    skipNavBar: true
                });
            }
        },
        CY() {
            var { shareMarketingSn: e } = this;
            (0, i.O)({
                url: i.L.fissionCouponLanding,
                params: {
                    share_marketing_sn: e
                }
            });
        },
        CZ(e) {
            this.$baseRequest({
                url: '/api/ktt_gameplay/share/marketing/get_widget',
                $c: true,
                $e: true,
                data: {
                    owner_user_no: e
                }
            })
                .then((e) => {
                    var t = (0, i.k)(e, 'result.shareMarketingSn');
                    if (t) {
                        var a = (0, i.k)(e, 'result.shareMarketingCoupon.discountAmount');
                        this.s({
                            fissionCouponDiscountAmount: a / 100,
                            shareMarketingSn: t
                        });
                    }
                })
                .catch(i.e);
        },
        C0: (0, i._)(function () {
            var that = this;
            var { userNo: a } = that.query;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/user/info/personal_home_page_atmosphere',
                        $c: true,
                        data: {
                            user_no: a
                        }
                    })
                    .catch(i.e),
                function (i) {
                    if (null == i ? void 0 : i.result) {
                        var { subscribeRecordList: a, followRecordList: o } = i.result;
                        var s = (a || []).map((e, i) => {
                            var { subscribeUserInfo: a, subscribeTimeDesc: o } = e;
                            return t(
                                t({}, a),
                                {},
                                {
                                    sortIdx: i,
                                    type: 'suscribe',
                                    timeDesc: o
                                }
                            );
                        });
                        var r = (o || []).map((e, i) => {
                            var { followTimeDesc: a, followUserInfo: o, limitActivityTitle: s, activityNo: r } = e;
                            return t(
                                t({}, o),
                                {},
                                {
                                    timeDesc: a,
                                    sortIdx: i,
                                    limitActivityTitle: s,
                                    activityNo: r,
                                    type: 'order'
                                }
                            );
                        });
                        var n = s.concat(r).sort((e, t) => e.sortIdx - t.sortIdx);
                        that.s({
                            captainBubbleList: n
                        });
                    }
                }
            );
        }),
        C1: (0, i._)(function (e) {
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/live_show/query_user_live_show',
                        $c: true,
                        $e: true,
                        $s: true,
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
        C2() {
            this.s({
                showCaptainInfoPanel: !this.showCaptainInfoPanel
            });
        }
    }
});
</script>
<style>
page {
    height: 100%;
}
.czg,
page {
    position: relative;
}
.czg {
    height: 440rpx;
    width: 750rpx;
    z-index: 0;
}
.czh {
    background-position: top;
    background-repeat: no-repeat;
    background-size: cover;
    left: 0;
    right: 0;
    top: 0;
}
.czh,
.czh .nk {
    position: absolute;
}
.czh .nk {
    align-items: center;
    background: rgba(0, 0, 0, 0.3);
    border: 2rpx solid hsla(0, 0%, 100%, 0.5);
    border-radius: 8rpx;
    bottom: 50rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    line-height: 1;
    right: 24rpx;
    width: 136rpx;
    z-index: 99;
}
.czh .nk.czi {
    opacity: 0.5;
}
.czj::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 500rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 750rpx;
    z-index: 1;
}
.czl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2f46.png.slim.png');
    opacity: 1;
    overflow: hidden;
    pointer-events: none;
    position: absolute;
    transition: opacity 0.5s ease-in;
    z-index: 9999;
}
.czl,
.czl.czm {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 1624rpx;
    width: 750rpx;
}
.czl.czm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/21a8.png.slim.png');
}
.czl.t6 {
    opacity: 0;
}
.czn {
    background-color: #07c160;
    height: 2px;
    width: 100vw;
}
.czn .czo {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1936.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 100%;
    width: 100%;
}
.czp {
    background-image: linear-gradient(180deg, hsla(0, 0%, 100%, 0), hsla(0, 0%, 100%, 0.08) 38%, #fff);
    bottom: 0;
    height: 126rpx;
    position: absolute;
    width: 750rpx;
}
.be5 {
    margin-top: -24rpx;
    position: relative;
}
.be5 .czq {
    background-image: linear-gradient(180deg, #f4f4f4, #f0f0f0);
    height: 128rpx;
    position: absolute;
    width: 750rpx;
}
.be5 .be4,
.be5 .czr {
    position: relative;
}
.be5 .be4 {
    height: 0;
    overflow: hidden;
    width: 0;
}
.czs {
    align-items: center;
    display: flex;
    width: 750rpx;
}
.czs .b- {
    background-color: initial;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/184a.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-grow: 0;
    flex-shrink: 0;
    height: 64rpx;
    margin: 0 16rpx;
    width: 64rpx;
}
.czs .b-::after {
    border: none;
}
.czs .bdx {
    background-color: initial;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/268c.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex-grow: 0;
    flex-shrink: 0;
    height: 64rpx;
    margin-left: -16rpx;
    width: 64rpx;
}
.t7 {
    flex-grow: 1;
    overflow: hidden;
    padding-left: 120rpx;
    padding-right: 32rpx;
}
.t7 .czu {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8px;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    height: 64rpx;
    line-height: 28rpx;
    padding: 8rpx 24rpx;
}
.t7 .czu.apx {
    background: hsla(0, 0%, 100%, 0.9);
}
.t7 .czu.apx.czv {
    background: hsla(0, 0%, 100%, 0.7);
}
.t7 .czu::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1400.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 8rpx;
    width: 48rpx;
}
.t7 .czu .kr {
    height: 100%;
    width: 100%;
}
.t7 .czu .kr .l0 {
    align-items: center;
    display: flex;
}
.t7 .czu .czw,
.t7 .czu .kr .bu3 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.czx {
    border-radius: 0 0 8px 8px !important;
    margin-top: 0 !important;
    padding-top: 32rpx;
}
.czx.czy::after {
    top: 32rpx !important;
}
.filter-bar-observer {
    height: 1px;
    margin-top: -1px;
}
.czz {
    left: 0;
    z-index: 500;
}
.czz.cz0 {
    position: -webkit-sticky;
    position: sticky;
}
.czz .cz1 {
    background-color: #fff;
    width: 100%;
}
.cz2 {
    left: 0;
    position: fixed;
    z-index: 9999;
}
.cz2.cz3 {
    margin-top: 16rpx;
    position: relative;
    top: 0 !important;
}
.cz4 {
    align-items: center;
    background: #fff9e4;
    display: flex;
    height: 70rpx;
    padding: 0 24rpx;
    width: 100%;
}
.cz4 .azm {
    height: 38rpx;
    margin-right: 12rpx;
    width: 38rpx;
}
.cz4 .cz5 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    line-height: 34rpx;
}
.cz4 .cz5 text {
    color: #ff6722;
}
.cz7 {
    background-image: linear-gradient(180deg, #07c160 24rpx, #f0f0f0 200rpx, #f0f0f0);
}
.search-bar-observer {
    position: relative;
    top: -24rpx;
}
.cz9 {
    background-image: linear-gradient(180deg, #fff, hsla(0, 0%, 100%, 0.5) 30%, #f4f4f4);
    margin-top: -12rpx;
    padding: 0 0 16rpx;
}
.bo7 {
    display: flex;
    flex-direction: column;
    padding: 0 24rpx;
    text-align: left;
}
.bo7 .dl {
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
.bo7 .dl .cz_ {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    line-height: 36rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 648rpx;
    word-break: break-all;
}
.bo7 .dl .cz- {
    height: 26rpx;
    margin-right: 8rpx;
    margin-top: 4rpx;
    width: 26rpx;
}
.bo7 .dl .c0a {
    align-items: stretch;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6e46.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    margin-left: 12rpx;
    width: 22rpx;
}
.bo7 .c0b {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 16rpx;
    position: relative;
    width: 100%;
}
.bo7 .c0b .c0c {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7d41.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 20rpx;
    width: 40rpx;
}
.bo7 .coz {
    max-width: 702rpx;
}
.bo7 .c0d {
    align-items: center;
    display: flex;
    margin-top: 14rpx;
}
.bo7 .c0d .akm {
    display: inline-block;
    padding: 2rpx 8rpx;
}
.bo7 .c0d .akf,
.bo7 .c0d .akm {
    background: #ff6722;
    border-bottom: 1px solid #ff6722;
    border-radius: 6rpx;
    border-top: 1px solid #ff6722;
}
.bo7 .c0d .akf {
    border-right: 1px dashed #fff;
    color: #fff;
    font-size: 24rpx;
    height: 40rpx;
    line-height: 40rpx;
    padding-left: 8rpx;
    padding-right: 8rpx;
    text-align: center;
}
.bo7 .c0d .akm {
    padding: 2rpx 14rpx;
}
.bo7 .c0d .c0e {
    color: #fff;
    display: flex;
    font-size: 24rpx;
}
.bo7 .c0d .c0e.c0f .akf,
.bo7 .c0d .c0e.c0f .akm {
    background-color: hsla(19, 93%, 71%, 0.12);
    border-bottom: 1px solid transparent;
    border-top: 1px solid transparent;
}
.bo7 .c0d .c0e.c0f .akf {
    border-right: 1px dashed #ffb18d;
    color: #ff6722;
}
.bo7 .c0d .c0e.c0f .akm {
    color: #fa9d72;
}
.bo7 .c0d .c0e.c0g .akf {
    border-right: none;
}
.bo7 .c0d .c0h {
    background: #ff6722;
    border-bottom: 1px solid #ff6722;
    border-radius: 6rpx;
    border-top: 1px solid #ff6722;
    box-sizing: initial;
    color: #fff;
    font-size: 24rpx;
    height: 40rpx;
    line-height: 40rpx;
    padding-left: 8rpx;
    padding-right: 8rpx;
    text-align: center;
}
.c0i {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    padding-top: 12rpx;
}
.c0i,
.c0i .c0j {
    align-items: center;
    display: flex;
}
.c0i .c0j {
    flex-grow: 1;
    justify-content: flex-start;
}
.c0i .c0j .c0k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cc20.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    color: #9c9c9c;
    height: 27rpx;
    margin-right: 8rpx;
    margin-top: -2rpx;
    width: 26rpx;
}
.c0i .c0j .d4 {
    font-size: 24rpx;
    line-height: 32rpx;
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.c0i .fl {
    background: rgba(0, 0, 0, 0.12);
    height: 16rpx;
    margin: 0 16rpx;
    width: 2rpx;
}
.c0l {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
}
.c0l.c0m {
    margin-top: 16rpx;
}
.dy {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0rpx 0rpx;
    padding: 24rpx;
    position: relative;
    width: 750rpx;
}
.c0n {
    align-items: center;
    background: rgba(250, 81, 81, 0.1);
    color: #fa5151;
    display: flex;
    font-size: 26rpx;
    line-height: 70rpx;
    margin-top: 16rpx;
    padding: 0 32rpx;
}
.c0n .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cb7b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.c0o {
    background-color: initial;
    padding: 16rpx 24rpx 0;
    position: relative;
}
.adf {
    background: #fff;
    margin: 0 auto;
    padding: 24rpx;
    width: 702rpx;
}
.adf .bg4 {
    background: rgba(7, 193, 96, 0.05);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 80rpx;
    line-height: 1;
    padding: 0 16rpx 0 8rpx;
}
.adf .bg4,
.adf .c0p {
    align-items: center;
    display: flex;
    flex-wrap: nowrap;
}
.adf .c0p {
    flex-shrink: 0;
    justify-content: space-between;
}
.adf .c0q {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/dd45.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 52rpx;
    margin-right: 16rpx;
    width: 52rpx;
}
.adf .c0r {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.adf .c0t {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/945e.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    margin-left: 8rpx;
    width: 22rpx;
}
.user-detail {
    position: relative;
}
.user-detail .c0u {
    margin: 0 auto 16rpx;
    width: 702rpx;
}
.c00 {
    z-index: 2;
}
.c00 .ur {
    background-color: #fff;
    border-radius: 12rpx;
    box-shadow: 0 6rpx 8rpx 0 rgba(0, 0, 0, 0.13);
    height: 120rpx;
    left: 24rpx;
    padding: 4rpx;
    position: absolute;
    top: -26rpx;
    width: 120rpx;
}
.c00 .ur.b2e {
    background-color: initial;
}
.c00 .ur.b2e,
.c00 .ur.b2e .g3 {
    border-radius: 10rpx;
}
.c00 .ur.c01 .g3 {
    background: transparent;
    border: 4rpx solid #fff;
    border-radius: 8rpx;
    height: 120rpx;
    left: -4rpx;
    position: relative;
    top: -4rpx;
    width: 120rpx;
}
.c00 .ur .g3 {
    border-radius: 8rpx;
    height: 100%;
    width: 100%;
}
.c00 .ur .qo {
    height: 120rpx;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 120rpx;
}
.c00 .c02 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    min-height: 68rpx;
    padding-left: 132rpx;
}
.c00 .c02 .c03 {
    flex-grow: 1;
}
.c00 .c02 .alw {
    align-items: center;
    display: flex;
    max-width: 300rpx;
}
.c00 .c02 .alw.c04 {
    max-width: 380rpx;
}
.c00 .c02 .alw .amt {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 36rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.c00 .c02 .alw .c05 {
    flex-shrink: 0;
    height: 30rpx;
    margin-left: 8rpx;
    width: 70rpx;
}
.c00 .c02 .c06 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 22rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.c00 .c02 .c06 ._w {
    background-color: rgba(0, 0, 0, 0.16);
    height: 16rpx;
    margin: 0 16rpx;
    width: 1px;
}
.c00 .ob {
    position: relative;
}
.c00 .beb,
.c00 .fn {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    width: 114rpx;
}
.c00 .beb {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    color: #07c160;
    margin-right: 16rpx;
    position: relative;
}
.c00 .beb .e5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/28e8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-right: 4rpx;
    width: 26rpx;
}
.c00 .beb.gc {
    border: 2rpx solid rgba(123, 78, 255, 0.5);
    color: #7b4eff;
}
.c00 .beb.gc .e5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6e4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-right: 4rpx;
    width: 26rpx;
}
.c00 .beb .nl {
    position: absolute;
    right: 0;
    top: 0;
    z-index: 11;
}
.c00 .beb .c07 {
    align-items: center;
    background: #fa5151;
    border: 2rpx solid #fff;
    border-radius: 20rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 40rpx;
    justify-content: center;
    min-width: 40rpx;
    padding: 0 8rpx;
    position: absolute;
    right: -14rpx;
    top: -20rpx;
    z-index: 11;
}
.c00 .fn {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.c00 .fn.ee {
    animation: BX_AniKey1-captain 2s steps(1) 0s 1 normal none;
}
.c00 .fn.ee .co1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e593.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-right: 4rpx;
    width: 26rpx;
}
.c00 .fn.co2 {
    opacity: 0.3;
    padding: 10rpx 16rpx;
}
@keyframes BX_AniKey1-captain {
    0.00% {
        transform: translate3D(0, 0, 0) rotate(0deg) scale(1, 1);
    }
    18.75% {
        transform: translate3D(0, 0, 0) rotate(-1.25deg) scale(1, 1);
    }
    20.83% {
        transform: translate3D(0, 0, 0) rotate(-2.5deg) scale(1, 1);
    }
    22.92% {
        transform: translate3D(0, 0, 0) rotate(-3.75deg) scale(1, 1);
    }
    25.00% {
        transform: translate3D(0, 0, 0) rotate(-2deg) scale(1, 1);
    }
    27.08% {
        transform: translate3D(0, 0, 0) rotate(0.5deg) scale(1, 1);
    }
    29.17% {
        transform: translate3D(0, 0, 0) rotate(3deg) scale(1, 1);
    }
    31.25% {
        transform: translate3D(0, 0, 0) rotate(2.5deg) scale(1, 1);
    }
    33.33% {
        transform: translate3D(0, 0, 0) rotate(0deg) scale(1, 1);
    }
    35.42% {
        transform: translate3D(0, 0, 0) rotate(-2.5deg) scale(1, 1);
    }
    37.50% {
        transform: translate3D(0, 0, 0) rotate(-3deg) scale(1, 1);
    }
    39.58% {
        transform: translate3D(0, 0, 0) rotate(-0.5deg) scale(1, 1);
    }
    41.67% {
        transform: translate3D(0, 0, 0) rotate(2deg) scale(1, 1);
    }
    43.75% {
        transform: translate3D(0, 0, 0) rotate(3.5deg) scale(1, 1);
    }
    45.83% {
        transform: translate3D(0, 0, 0) rotate(1deg) scale(1, 1);
    }
    47.92% {
        transform: translate3D(0, 0, 0) rotate(-1.5deg) scale(1, 1);
    }
    50.00% {
        transform: translate3D(0, 0, 0) rotate(-4deg) scale(1, 1);
    }
    52.08% {
        transform: translate3D(0, 0, 0) rotate(-2.75deg) scale(1, 1);
    }
    54.17% {
        transform: translate3D(0, 0, 0) rotate(-1.5deg) scale(1, 1);
    }
    56.25% {
        transform: translate3D(0, 0, 0) rotate(-0.25deg) scale(1, 1);
    }
    100.00%,
    58.33% {
        transform: translate3D(0, 0, 0) rotate(0deg) scale(1, 1);
    }
}
.bgo {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 200rpx;
    padding-top: 52rpx;
}
.bgo .bgp {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
}
.bgo .bgq {
    color: #9c9c9c;
    font-size: 28rpx;
    height: 80rpx;
    line-height: 40rpx;
    margin-top: 24rpx;
    text-align: center;
    width: 654rpx;
}
.c1f {
    align-items: center;
    background-color: #fff;
    border: 1px solid #dcddde;
    border-radius: 200px 0 0 200px;
    border-right: none;
    display: flex;
    justify-content: center;
    opacity: 1;
    position: fixed;
    right: 0;
    transition: transform 0.4s linear;
    width: 114rpx;
    z-index: 101;
}
.c1f,
.c1f.dr {
    bottom: var(--widget-bottom);
    height: 114rpx;
}
.c1f.dr {
    background-color: initial;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/528c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border: none;
    right: 14rpx;
    width: 121rpx;
}
.c1f.dr .c1g {
    background-image: none;
}
.c1f.c1h {
    opacity: 0.6;
    transform: translateX(84rpx);
}
.c1f .c1g {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8df3.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 72rpx;
    left: 10rpx;
    position: relative;
    width: 60rpx;
}
.__no-top-lr-radius {
    border-radius: 0 0 20rpx 20rpx !important;
}
.c1i {
    bottom: 370rpx;
    position: fixed;
    right: 8rpx;
    z-index: 102;
}
.c1i.dr {
    bottom: var(--widget-bottom);
    right: 14rpx;
}
.c1i.dr .c1j {
    height: 120rpx;
    width: 120rpx;
}
.c1i .c1j {
    height: 130rpx;
    width: 110rpx;
}
.tt {
    border-radius: 0 0 16rpx 16rpx;
    margin: 0 24rpx;
    min-height: 716rpx;
    position: relative;
}
.c1l,
.tt {
    background-color: #fff;
}
.c1l {
    align-items: center;
    border-radius: 22px;
    bottom: 116rpx;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    color: #07c160;
    display: flex;
    font-size: 32rpx;
    justify-content: center;
    line-height: 1;
    padding: 28rpx 24rpx;
    position: fixed;
    right: 24rpx;
    transition: all 0.5s ease-in-out;
    will-change: padding;
    z-index: 102;
}
.c1l.c1m {
    padding: 28rpx;
}
.c1l.c1m .c1n {
    margin-left: 0;
    opacity: 0;
    visibility: hidden;
    width: 0;
}
.c1l .c1o {
    height: 32rpx;
    width: 32rpx;
}
.c1l .c1n {
    height: 32rpx;
    margin-left: 8rpx;
    overflow: hidden;
    transition: all 0.5s ease-in-out;
    white-space: nowrap;
    width: 64rpx;
    will-change: width, height;
}
.c1p {
    position: relative;
}
.c1p .v4 {
    height: 100vh;
}
.c1p .acw {
    background-color: #fff;
    left: 24rpx;
    margin: 0 auto;
    opacity: 1;
    overflow: hidden;
    pointer-events: none;
    position: absolute;
    top: 0;
    transition: opacity 0.5s ease-in;
    width: 702rpx;
    z-index: 100;
}
.c1p .acw.t6 {
    opacity: 0;
}
.c1p .acw .c1q {
    background-color: #fff;
    height: 12rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
}
.c1p .acw .acy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/57cb.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 860rpx;
    margin: auto;
    width: 100%;
}
.c1p .acw .acy:first-child {
    position: relative;
    top: -10rpx;
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e64e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    width: 20rpx;
}
.c1r {
    align-items: stretch;
    background-color: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    height: 348rpx;
    margin-left: 24rpx;
    margin-top: 16rpx;
    padding: 24rpx;
    width: 702rpx;
}
.c1r .c1s {
    flex-direction: row;
    height: 40rpx;
    justify-content: space-between;
    width: 100%;
}
.c1r .c1s,
.c1r .c1s .a27 {
    align-items: center;
    display: flex;
}
.c1r .c1s .a27 .a2_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0caa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-right: 4rpx;
    width: 32rpx;
}
.c1r .c1s .a27 .t {
    color: #151516;
    font-size: 28rpx;
}
.c1r .c1s .a3d {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    line-height: 24rpx;
    text-align: right;
}
.c1r .c1s .a3d .d4 {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
    margin-right: 8rpx;
}
.c1r .c1t {
    align-items: stretch;
    display: flex;
    flex-direction: row;
    height: 310rpx;
    margin-top: 24rpx;
    width: 698rpx;
}
.c1r .a61 {
    display: flex;
    flex-direction: column;
    height: 260rpx;
    justify-content: flex-start;
}
.c1r .a61,
.c1r .a61 .c1u {
    position: relative;
    width: 152rpx;
}
.c1r .a61 .c1u {
    border-radius: 4rpx;
    height: 152rpx;
}
.c1r .a61 .j2 {
    color: #58595b;
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    height: 30rpx;
    line-height: 24rpx;
    margin-top: 16rpx;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 152rpx;
}
.c1r .a61 .abf {
    color: #f67207;
    display: flex;
    flex-direction: row;
    font-family: ktt-number;
    font-size: 28rpx;
    font-weight: 400;
    justify-content: center;
    line-height: 28rpx;
    margin-top: 8rpx;
    text-align: center;
}
.c1r .a61 .abf text {
    bottom: -2rpx;
    font-size: 24rpx;
    position: relative;
    right: -2rpx;
}
.ba3 {
    background: #fff;
    border-radius: 16rpx;
    padding: 16rpx 32rpx 32rpx;
    width: 580rpx;
}
.ba3 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0dee.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.ba3 .aw2 {
    color: #151516;
    margin: 32rpx 16rpx 38rpx;
    text-align: center;
}
.ba3 .aw2 .ba4 {
    font-size: 34rpx;
    font-weight: 500;
}
.ba3 .aw2 .gr {
    color: #58595b;
    font-size: 30rpx;
    line-height: 30rpx;
    margin-top: 20rpx;
}
.ba3 .ha .lf {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 516rpx;
}
.c1w {
    bottom: var(--widget-bottom);
    opacity: 1;
    position: fixed;
    right: 0;
    transition: transform 0.4s linear;
    z-index: 102;
}
.c1w.c1x {
    opacity: 0.6;
    transform: translateX(84rpx);
}
.c1w .c1y {
    margin-bottom: -24rpx;
}
.bgb {
    align-items: center;
    background: hsla(0, 0%, 100%, 0.9);
    border-radius: 200rpx 0rpx 0rpx 200rpx;
    border-right: 0;
    box-shadow: 0rpx 4rpx 16rpx 0rpx rgba(0, 0, 0, 0.05);
    display: flex;
    min-width: 160rpx;
    padding: 16rpx;
}
.bgb .c1z {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ca61.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 98rpx;
    position: relative;
    width: 122rpx;
}
.bgb .c1z .gz {
    animation: BX_AniKey2-captain 4s infinite;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2543.png.slim.png');
    bottom: 14rpx;
    height: 76rpx;
    left: 20rpx;
    width: 56rpx;
}
.bgb .c1z .c10,
.bgb .c1z .gz {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    position: absolute;
}
.bgb .c1z .c10 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/50dd.png.slim.png');
    bottom: 10rpx;
    height: 64rpx;
    left: 6rpx;
    width: 86rpx;
}
@keyframes BX_AniKey2-captain {
    0.00%,
    100.00% {
        transform: translate3D(0, 0, 0) rotate(0deg) scale(1, 1);
    }
    18.75% {
        transform: translate3D(0, 0, 0) rotate(-2deg) scale(1, 1);
    }
    20.83% {
        transform: translate3D(0, 0, 0) rotate(-4.5deg) scale(1, 1);
    }
    22.92% {
        transform: translate3D(0, 0, 0) rotate(-6.5deg) scale(1, 1);
    }
    25.00% {
        transform: translate3D(0, 0, 0) rotate(-4.5deg) scale(1, 1);
    }
    27.08% {
        transform: translate3D(0, 0, 0) rotate(1.5deg) scale(1, 1);
    }
    29.17% {
        transform: translate3D(0, 0, 0) rotate(6.5deg) scale(1, 1);
    }
    31.25% {
        transform: translate3D(0, 0, 0) rotate(5.5deg) scale(1, 1);
    }
    33.33% {
        transform: translate3D(0, 0, 0) rotate(1.5deg) scale(1, 1);
    }
    35.42% {
        transform: translate3D(0, 0, 0) rotate(-4.5deg) scale(1, 1);
    }
    37.50% {
        transform: translate3D(0, 0, 0) rotate(-5.5deg) scale(1, 1);
    }
    39.58% {
        transform: translate3D(0, 0, 0) rotate(-3deg) scale(1, 1);
    }
    41.67% {
        transform: translate3D(0, 0, 0) rotate(3.5deg) scale(1, 1);
    }
    43.75% {
        transform: translate3D(0, 0, 0) rotate(8deg) scale(1, 1);
    }
    45.83% {
        transform: translate3D(0, 0, 0) rotate(2.5deg) scale(1, 1);
    }
    47.92% {
        transform: translate3D(0, 0, 0) rotate(-2.5deg) scale(1, 1);
    }
    50.00% {
        transform: translate3D(0, 0, 0) rotate(-7deg) scale(1, 1);
    }
    52.08% {
        transform: translate3D(0, 0, 0) rotate(-4.75deg) scale(1, 1);
    }
    54.17% {
        transform: translate3D(0, 0, 0) rotate(-3.5deg) scale(1, 1);
    }
    56.25% {
        transform: translate3D(0, 0, 0) rotate(-1.75deg) scale(1, 1);
    }
    58.33% {
        transform: translate3D(0, 0, 0) rotate(0deg) scale(1, 1);
    }
    77.08% {
        transform: translate3D(0, 0, 0) rotate(-1.75deg) scale(1, 1);
    }
    79.17% {
        transform: translate3D(0, 0, 0) rotate(-4.5deg) scale(1, 1);
    }
    81.25% {
        transform: translate3D(0, 0, 0) rotate(-5.5deg) scale(1, 1);
    }
    83.33% {
        transform: translate3D(0, 0, 0) rotate(-3deg) scale(1, 1);
    }
    85.42% {
        transform: translate3D(0, 0, 0) rotate(3.5deg) scale(1, 1);
    }
    87.50% {
        transform: translate3D(0, 0, 0) rotate(8deg) scale(1, 1);
    }
    89.58% {
        transform: translate3D(0, 0, 0) rotate(2.5deg) scale(1, 1);
    }
    91.67% {
        transform: translate3D(0, 0, 0) rotate(-2.5deg) scale(1, 1);
    }
    93.75% {
        transform: translate3D(0, 0, 0) rotate(-7deg) scale(1, 1);
    }
    95.83% {
        transform: translate3D(0, 0, 0) rotate(-4.75deg) scale(1, 1);
    }
    97.92% {
        transform: translate3D(0, 0, 0) rotate(-3.5deg) scale(1, 1);
    }
}
.bf_ {
    z-index: 10000;
}
.bf_ .c11 {
    align-items: center;
    background: hsla(0, 0%, 100%, 0.9);
    border: 1px solid #dcddde;
    border-radius: 200rpx 0rpx 0rpx 200rpx;
    border-right: 0;
    display: flex;
    height: 114rpx;
    justify-content: center;
    margin-bottom: 24rpx;
    width: 144rpx;
}
.c12 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2c20.png.slim.png');
    height: 100rpx;
    width: 105rpx;
}
.c12,
.c13 {
    background-repeat: no-repeat;
    background-size: contain;
    left: -10rpx;
    position: relative;
}
.c13 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9019.png.slim.png');
    height: 94rpx;
    width: 94rpx;
}
.c13 .akg {
    color: #fffcea;
    font-family: PingFangSC-Medium;
    font-size: 18rpx;
    font-weight: 500;
    line-height: 1;
    margin-top: 12rpx;
    text-align: center;
    text-shadow: 0 2rpx 0 rgba(193, 40, 55, 0.72);
}
.c13 .akg .gp {
    display: inline-block;
    font-size: 16rpx;
}
.c13 .akg .g5 {
    display: inline-block;
    font-size: 24rpx;
}
.c14 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/090f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 105rpx;
    left: -10rpx;
    position: relative;
    width: 105rpx;
}
.c15 {
    background-color: rgba(0, 0, 0, 0.8);
    height: 100vh;
    left: 0;
    top: 0;
    transition: all 0.2s ease-in-out;
    width: 100vw;
    z-index: 9999;
}
.c15,
.c16 {
    position: fixed;
}
.c16 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fa4e.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    bottom: 80rpx;
    height: 96rpx;
    opacity: 0;
    right: 12rpx;
    transform: translateY(96rpx);
    transition: transform 0.8s ease, opacity 0.6s ease;
    width: 96rpx;
    will-change: transform, opacity;
    z-index: 99;
}
.c16.h4 {
    bottom: 100rpx;
    opacity: 1;
    transform: translateY(0);
}
.gk {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cd83.gif');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
    flex-direction: column;
    height: 94rpx;
    justify-content: center;
    transform: translateX(-4rpx);
    width: 94rpx;
}
.gk .akg {
    color: #f22424;
    font-family: PingFangSC-Medium;
    font-size: 16rpx;
    font-weight: 600;
    text-align: justify;
    transform: translateY(-18rpx);
}
.gk .akg .g5,
.gk .akg .gp {
    display: inline-block;
}
.gk .akg .g5 {
    font-size: 28rpx;
}
.c17 {
    display: flex;
}
.c17 .c18 {
    background: #ff8119;
    border-radius: 6rpx 0 0 6rpx;
    padding-left: 10rpx;
    padding-right: 8rpx;
    text-align: center;
}
.c17 .c18,
.c17 .c19 {
    color: #fff;
    font-size: 24rpx;
    height: 40rpx;
    line-height: 40rpx;
}
.c17 .c19 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4817.png.slim.png');
    background-size: 76rpx 40rpx;
    padding-left: 18rpx;
    width: 76rpx;
}
</style>
