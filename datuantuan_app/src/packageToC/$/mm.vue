<template>
    <view>
        <v
            @tap.native.stop.prevent="
                handleNavToActivity($event, { activityNo: item.activityNo, displayType: item.displayType, log: trackingData.navToActivityEle, recUniversalSrc })
            "
            :class="'can-sell-act help-sell-wrap ' + (noMarginTop ? 'ac2' : '')"
            :data-activity-no="item.activityNo"
            :data-display-type="item.displayType"
            :data-log="trackingData.navToActivityEle"
            :data-rec-universal-src="recUniversalSrc"
            :mark:logActivity_no="item.activityNo"
            :mark:logFeed_sn="item.feedSn"
            :mark:logFeeds_type="item.feedTypeCode"
            :mark:logKtt_idx="index"
            :mark:logRequest_id="item.requestId"
            :mark:logShow_label_ids="item.showLabelIds"
            :mark:logTab="sortType"
            :mark:trackingExtParams="item.trackingExtParams"
            v-if="show && !item.isBaned"
        >
            <v
                :style="'background-image: url(' + item.backGroundImage + ');background-repeat: no-repeat;background-size: 100%;'"
                v-if="item.feedTypeCode === FeedTypeEnum.COMBINATION"
            >
                <e useNew @onImpr="bh($event, { log: trackingData.navToActivityEle })" :data-log="trackingData.navToActivityEle" observerClass="buk">
                    <v class="buj q_ t">
                        <v class="buj o5">
                            <a :src="item.icon" vClass="ia" v-if="item.icon"></a>
                            {{ item.title }}
                        </v>
                        <v class="buj im o5" v-if="item.linkTitle">{{ item.linkTitle }}</v>
                    </v>
                    <v class="adg buj q_">
                        <v class="fj" v-for="(img, index) in item.list" :key="index">
                            <v class="e9">
                                <j externalClass="o8">
                                    <a mode="aspectFill" resizeWidth="212" :src="img.image" vClass="o8"></a>
                                </j>
                                <a src="wx/734a" vClass="bul" v-if="index === 0"></a>
                                <a src="wx/dec2" vClass="bul" v-else-if="index === 1"></a>
                                <a src="wx/5ca8" vClass="bul" v-else-if="index === 2"></a>
                            </v>

                            <v class="ai0">{{ img.title }}</v>

                            <v class="bum">{{ img.content }}</v>
                        </v>
                    </v>
                </e>
            </v>
            <block v-else>
                <e
                    @onImpr="onImpr($event, { log: trackingData.navToActivityEle, logKtt_bmkb: hadPromiseTag && item.showWordMouthTag ? 1 : 0 })"
                    @onLeave="handleCardLeave($event, { log: trackingData.navToActivityEle, logKtt_bmkb: hadPromiseTag && item.showWordMouthTag ? 1 : 0 })"
                    :data-log="trackingData.navToActivityEle"
                    :data-log-ktt_bmkb="hadPromiseTag && item.showWordMouthTag ? 1 : 0"
                    :leaveObserver="enableSimilarRec"
                ></e>
                <slot></slot>
                <v class="bun header-line" v-if="showAuthor">
                    <block v-if="item.isSupplySupport && helpSellFeedsSupportCardAb">
                        <a src="wx/f95289" vClass="qk"></a>
                        <a src="wx/5e5a50" vClass="qj"></a>
                    </block>
                    <m
                        @tap.native.stop.prevent="selectHelpSellCard"
                        class="buo"
                        :disabled="item.helpSellCopyActivity.status === CURRENT_HELP_SELL_STATUS.HAS_SELL"
                        :select="selected"
                        v-if="canSelect"
                    ></m>
                    <j @tap.native.stop.prevent="handleOwnerClick" externalClass="qv" :src="item.ownerAvatar"></j>
                    <v class="bup">
                        <!-- parse <template is="author-info" :data="{name:item.ownerName,remark:item.remark,labels:item.actCardCaptLabels}"></template> -->
                        <block name="author-info" v-if="false">
                            <v class="oi">
                                <v class="oj ol">
                                    <v class="om">
                                        {{ name }}
                                        <text v-if="item.remark">({{ item.remark }})</text>
                                    </v>
                                </v>
                                <v class="oj ok">
                                    <!-- parse <template is="user-label" :data="{labels:labels}"></template> -->
                                    <block name="user-label">
                                        <!-- parse <template is="label-base" :data="{label:label,__preClass:'__base-tag __top-tag',__imgClass:'__top-tag __base-tag-icon'}" v-for="(label,index) in (labels)" :key="index"></template> -->
                                        <block name="label-base" v-if="false" v-for="(label, index) in item.actCardCaptLabels" :key="index">
                                            <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                                            <block v-else-if="label.labelType === 2">
                                                <a
                                                    legalcatchtap
                                                    @tap.native.stop.prevent="cG($event, { eventData: label.eventData, eventName: label.eventName, log: label.log })"
                                                    :data-event-data="label.eventData"
                                                    :data-event-name="label.eventName"
                                                    :data-log="label.log"
                                                    :externalStyle="label.style"
                                                    :src="label.imgUrl"
                                                    :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')"
                                                    v-if="label.eventName"
                                                ></a>
                                                <a
                                                    :externalStyle="label.style"
                                                    :src="label.imgUrl"
                                                    :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')"
                                                    v-else
                                                ></a>
                                            </block>
                                            <v
                                                :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                                                :style="(style || '') + label.style"
                                                v-else-if="label.labelType === 1"
                                            >
                                                {{ item.showLabelVo.bottomBannerLabelList[0].text }}
                                            </v>
                                        </block>
                                    </block>
                                </v>
                            </v>
                        </block>
                    </v>
                    <!-- parse <template is="feedsOp" :data="{showPopover:showPopover,isHelpSellTab:true,isBookmarked:item.isBookmarked}" v-if="showFeedsOp"></template> -->
                    <block name="feedsOp" v-if="false" v-if="showFeedsOp">
                        <v @tap.native.stop.prevent="setDataBooleanChange($event, { path: 'showPopover' })" class="od" data-path="showPopover">
                            <bq arrowClass="oe" @close="setDataBooleanChange($event, { path: 'showPopover' })" data-path="showPopover" popoverClass="of" v-if="showPopover">
                                <v @tap.native.stop.prevent="emptyFunction" class="og">
                                    <block v-if="true">
                                        <v @tap.native.stop.prevent="cH" class="oh">{{ item.isBookmarked ? '取消收藏' : '收藏' }}</v>
                                        <v @tap.native.stop.prevent="cI" class="oh">查看详情</v>
                                        <v @tap.native.stop.prevent="handleBlackGroup" class="oh">不看TA的团</v>
                                    </block>
                                    <v @tap.native.stop.prevent="handleBlackGroup" class="oh" v-else>不看TA的团</v>
                                </v>
                            </bq>
                        </v>
                    </block>
                    <!-- parse <template is="subscribe" :data="{showSubscribe:true,locationSubscribeMessage:locationSubscribeMessage,lockSubStatusVal:lockSubStatusVal,SUBSCRIBE_STATUS:SUBSCRIBE_STATUS,showSubscribeGuide:showSubscribeGuide,isSubscribe:item.isSubscribe,ownerUserNo:item.ownerUserNo,activityNo:item.activityNo,followTemplateData:followTemplateData,lockSubStatus:lockSubStatus,lockSubStatusInited:lockSubStatusInited}" v-if="showSubscribe&&!isSelf&&(!item.isSubscribe||item.localSubscribe)||locationSubscribeMessage&&(lockSubStatusVal!==SUBSCRIBE_STATUS.ACCEPT||showSubscribeGuide)"></template> -->
                    <block
                        name="subscribe"
                        v-if="false"
                        v-if="
                            (showSubscribe && !isSelf && (!item.isSubscribe || item.localSubscribe)) ||
                            (locationSubscribeMessage && (lockSubStatusVal !== SUBSCRIBE_STATUS.ACCEPT || showSubscribeGuide))
                        "
                    >
                        <v @tap.native.stop.prevent="emptyFunction" class="oa" v-if="true">
                            <e :log="!item.isSubscribe ? trackingInfo && trackingInfo.feedsSubscribeEle : ''">
                                <v class="ob">
                                    <bp
                                        needPendingAfterFollow
                                        :activityNo="item.activityNo"
                                        @changeSubscribeGuide="
                                            changeSubscribeGuide($event, { log: trackingInfo && trackingInfo.feedsSubscribeEle, logIs_subscribe: !item.isSubscribe })
                                        "
                                        @onSubscribeChange="
                                            handleSubscribeChange($event, { log: trackingInfo && trackingInfo.feedsSubscribeEle, logIs_subscribe: !item.isSubscribe })
                                        "
                                        :data-log="trackingInfo && trackingInfo.feedsSubscribeEle"
                                        :data-log-is_subscribe="!item.isSubscribe"
                                        :followTemplateData="followTemplateData"
                                        :isFollow="item.isSubscribe"
                                        :locationSubscribeMessage="locationSubscribeMessage"
                                        useExternal="1"
                                        :userNo="item.ownerUserNo"
                                    >
                                        <v :class="'fn ' + (item.isSubscribe && (!locationSubscribeMessage || lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT) ? 'oc' : 'ee')">
                                            {{ item.isSubscribe && (!locationSubscribeMessage || lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT) ? '已订阅' : '订阅' }}
                                        </v>
                                    </bp>
                                    <e
                                        @onImpr="
                                            bh($event, {
                                                log: !lockSubStatus || !item.isSubscribe ? trackingInfo && trackingInfo.feedsSubscribeEle : '',
                                                logIs_subscribe_msg_show: true
                                            })
                                        "
                                        :data-log="!lockSubStatus || !item.isSubscribe ? trackingInfo && trackingInfo.feedsSubscribeEle : ''"
                                        :data-log-is_subscribe_msg_show="true"
                                        style="position: absolute; width: 100%"
                                        v-if="locationSubscribeMessage && lockSubStatusInited"
                                    ></e>
                                </v>
                            </e>
                        </v>
                    </block>
                </v>
                <co :item="item" :titleBottomBg="titleBottomBg"></co>
                <v style="padding: 0 24rpx">
                    <!-- parse <template is="helpSellFooterWithAvatar" :data="item:item,showShareHelpSellBtn:showShareHelpSellBtn,showHelpSellSelfGroup:true,activityTypeText:activityTypeText,trackingInfo:trackingData,oneCreateHelpSellText:oneCreateHelpSellText,activitySrc:activitySrc,btnColor:helpSellFeedsSupportCardAb&&item.isSupplySupport?'#FF6722':''"></template> -->
                    <block name="helpSellFooterWithAvatar" v-if="false">
                        <v class="pi" v-if="item.helpCaptList.length || item.helpSellCopyActivity.alreadyHelpSellCount">
                            <v class="n6">
                                <v class="n8" v-if="item.helpCaptList.length">
                                    <v class="n_" v-if="index < 3" v-for="(item, index) in item.helpCaptList" :key="index">
                                        <j externalClass="es" :src="item.avatar"></j>
                                    </v>
                                </v>
                                <v class="n7" v-if="item.helpSellCopyActivity.alreadyHelpSellCount">{{ item.helpSellCopyActivity.alreadyHelpSellCount }}位团长正在帮卖</v>
                            </v>
                        </v>
                        <!-- parse <template is="helpSellFooter" :data="{showHelpSellSelfGroup:showHelpSellSelfGroup,index:index,showShareHelpSellBtn:showShareHelpSellBtn,showHelpSellBtn:item.canCopyHelpSell,item:item,activityTypeText:activityTypeText,trackingInfo:trackingInfo,isFromCaptain:isFromCaptain,isHelpSellTab:isHelpSellTab,oneCreateHelpSellText:oneCreateHelpSellText,isOldRecall:isOldRecall,btnColor:btnColor}"></template> -->
                        <block name="helpSellFooter">
                            <v class="pf" :style="'padding-bottom: ' + (isOldRecall ? '24rpx' : '32rpx')">
                                <v class="pd pe">
                                    <text v-if="item.isPreview">未发布</text>
                                    <block v-else-if="item.isOver">
                                        <block v-if="item.participateCount">
                                            <text class="n1">{{ item.activityFeedVo.activityFeedVo.participateCount }}人跟团</text>
                                            <v class="fl"></v>
                                        </block>
                                        <text>已结束</text>
                                    </block>
                                    <text v-else-if="item.isDelete">已删除</text>
                                    <text v-else-if="item.notStarted">未开始</text>
                                    <text v-else-if="item.participateCount">{{ item.activityFeedVo.activityFeedVo.participateCount }}人跟团</text>
                                    <block v-else-if="item.followerList && item.followerList.length">正在{{ '帮卖' }}中</block>
                                    <block v-else>一群人正在{{ '帮卖' }}</block>
                                    <block v-if="!item.isOver && item.visitCountStr">
                                        <v class="fl"></v>
                                        <text>{{ item.activityFeedVo.visitCountStr }}人看过</text>
                                    </block>
                                </v>
                                <v class="pg ph">
                                    <block v-if="item.helpSellCopyActivity && item.helpSellCopyActivity.helpSellActivityNo && !isOldRecall">
                                        <v
                                            @tap.native.stop.prevent="bp($event, { activityNo: item.helpSellCopyActivity.helpSellActivityNo })"
                                            class="pa pc"
                                            :data-activity-no="item.helpSellCopyActivity.helpSellActivityNo"
                                            v-if="true"
                                        >
                                            查看我的团
                                        </v>
                                    </block>
                                    <!-- parse <template is="helpSellBtn" :data="trackingInfo:trackingInfo,index:index,item:item,feedsScene:isFromCaptain?isHelpSellTab?'help_sell':'all':'',oneCreateHelpSellText:oneCreateHelpSellText,isOldRecall:isOldRecall,btnColor:btnColor" v-else-if="showHelpSellBtn"></template> -->
                                    <block name="helpSellBtn" v-else-if="item.canCopyHelpSell">
                                        <v
                                            @tap.native.stop.prevent="
                                                navToCreate($event, { activityNo: item.activityNo, log: tracking.editHelpSell, logActivity_no: item.activityNo, logKtt_idx: index })
                                            "
                                            class="pa pb"
                                            :data-activity-no="item.activityNo"
                                            :data-log="tracking.editHelpSell"
                                            :data-log-activity_no="item.activityNo"
                                            :data-log-ktt_idx="index"
                                            v-if="!isOldRecall"
                                        >
                                            <e useNew :log="tracking.editHelpSell">编辑后帮卖</e>
                                        </v>
                                        <v
                                            @tap.native.stop.prevent="
                                                handleCreateHelpSell($event, {
                                                    activityNo: item.activityNo,
                                                    activitySrc,
                                                    captainUserNo: item.ownerUserNo,
                                                    helpSellRelationType: item.helpSellCopyActivity.helpSellRelationType,
                                                    log: tracking.directHelpSell,
                                                    logActivity_no: item.activityNo,
                                                    logFeeds_scene: isFromCaptain ? (isHelpSellTab ? 'help_sell' : 'all') : '',
                                                    logKtt_idx: index
                                                })
                                            "
                                            class="pa pc"
                                            :data-activity-no="item.activityNo"
                                            :data-activity-src="activitySrc"
                                            :data-captain-user-no="item.ownerUserNo"
                                            :data-help-sell-relation-type="item.helpSellCopyActivity.helpSellRelationType"
                                            :data-log="tracking.directHelpSell"
                                            :data-log-activity_no="item.activityNo"
                                            :data-log-feeds_scene="isFromCaptain ? (isHelpSellTab ? 'help_sell' : 'all') : ''"
                                            :data-log-ktt_idx="index"
                                            :style="'background: ' + (indexFeedsSupportCardAb && item.isSupplySupport ? '#FF6722' : '') + ';'"
                                            v-if="item.canOneCreateHelpSell && !isOldRecall"
                                        >
                                            <e useNew :log="tracking.directHelpSell">{{ '一键帮卖' }}</e>
                                        </v>
                                    </block>
                                    <v @tap.native.stop.prevent="handleShare($event, { item })" class="o-" :data-item="item" v-else-if="showShareHelpSellBtn">
                                        <v class="e1"></v>
                                        分享
                                    </v>
                                </v>
                            </v>
                            <block v-if="item.helpSellCopyActivity && item.helpSellCopyActivity.helpSellActivityNo && isOldRecall">
                                <v
                                    @tap.native.stop.prevent="bp($event, { activityNo: item.helpSellCopyActivity.helpSellActivityNo })"
                                    class="nu"
                                    :data-activity-no="item.helpSellCopyActivity.helpSellActivityNo"
                                    v-if="true"
                                >
                                    查看我的团
                                    <v class="nv">享流量加持</v>
                                </v>
                            </block>
                            <v
                                @tap.native.stop.prevent="handleCreateHelpSell($event, { activityNo: item.activityNo, log: tracking.directHelpSell })"
                                class="nu"
                                :data-activity-no="item.activityNo"
                                :data-log="tracking.directHelpSell"
                                v-else-if="item.canOneCreateHelpSell && isOldRecall"
                            >
                                <v>{{ '一键帮卖' }}</v>
                                <v class="nv">享流量加持</v>
                            </v>
                        </block>
                    </block>
                </v>
                <v style="position: relative" v-if="item.activityMoodImg">
                    <a :src="item.activityMoodImg" vClass="pz"></a>
                </v>
            </block>
        </v>
        <!-- parse <template is="combination-feeds-list" :data="{item:item,log:7905263}"></template> -->
        <block name="combination-feeds-list" v-if="false">
            <v style="overflow: hidden; margin: 16rpx auto" v-if="item.combinationFeedsList && item.combinationFeedsList.length">
                <v class="oy">
                    <v :class="'oz ' + (item.combinationFeedsList[0].minorContent ? '' : 'o0')">
                        <v class="t">{{ item.helpSellTitle || '优质团购 猜你一定想开！' }}</v>
                        <v class="o5">
                            <swiper
                                circular
                                :autoplay="item.combinationFeedsList.length > 4"
                                class="o1"
                                displayMultipleItems="4"
                                duration="1600"
                                easingFunction="easeInOutCubic"
                                :interval="3500"
                                v-if="item.combinationFeedsList.length"
                            >
                                <swiper-item class="o2" v-for="(img, imgIndex) in item.combinationFeedsList" :key="imgIndex">
                                    <e
                                        useNew
                                        @onImpr="bh($event, { index: imgIndex, log: 7905262 })"
                                        @tap.native="bm($event, { index: imgIndex, log: 7905262 })"
                                        :data-index="imgIndex"
                                        :data-log="7905262"
                                        :interval="false"
                                        :mark:logActivity_no="item.activityNo"
                                        :mark:logRequest_id="img.requestId"
                                        observerClass="o4"
                                    >
                                        <v class="e9">
                                            <j>
                                                <a :lazyLoad="index >= 4" mode="aspectFill" resizeWidth="234" :src="img.image" vClass="o8"></a>
                                            </j>
                                            <v class="o7" v-if="img.content">{{ img.content }}</v>
                                        </v>
                                        <v class="o9" v-if="img.minorContent">{{ img.minorContent }}</v>
                                        <v class="o_">
                                            <block v-if="enableSimilarRec">赚</block>
                                            <text class="o6">¥{{ img.title }}</text>
                                        </v>
                                    </e>
                                </swiper-item>
                            </swiper>
                        </v>
                    </v>
                </v>
            </v>
        </block>
        <aa isHelpSell @close="hideAuthPhoneDialog" @success="bn" :showAuthPhoneInfo="showAuthPhoneInfo" v-if="showAuthPhoneDialog"></aa>
        <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import co from './mn';
import __wtu_imp_e from '../../e/b1/b';
import bp from '../../e/bf/a';
import bq from '../../e/c6/a';
import aa from '../../d/f/a';
import m from '../../e/b4/c/a';
import a1 from '../../mainAsy/a/d';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
require('../../n/bh/a');
var t = require('./gm.js');
var i = (0, e.b4)();
var a = (i && i.windowHeight) || 812;
var s = [void 0, ...Object.values(t.F)];
(0, e.p)({
    externalClasses: ['help-sell-wrap'],
    b: [
        (0, e.ck)({
            showFeedsOp: true,
            showSubscribe: true
        }),
        e.cj
    ],
    p: {
        activitySrc: [0, ''],
        titleBottomBg: [0, ''],
        item: [
            3,
            {},
            function (e) {
                if (-1 === s.indexOf(e.feedTypeCode)) {
                    return this.s({
                        show: false,
                        isSelf: this.$getCurrentUserNo() === e.ownerUserNo
                    });
                }
            }
        ],
        showAuthor: [2, true],
        bUserNo: [0, ''],
        showObserve: [
            2,
            false,
            function (e) {
                var { index: t, curObIndex: i } = this;
                if (e && (i <= t + 4 || i >= t - 4)) {
                    this.initObersever();
                } else {
                    this.disconnectObserver();
                }
            }
        ],
        index: [1, 0],
        curObIndex: [1, 0],
        trackingData: [3],
        sortType: [0, ''],
        hadPromiseTag: [2, false],
        feedOperations: [4, []],
        activeOptFeedNo: [
            0,
            '',
            function (e) {
                var {
                    item: { isBookmarked: t, activityNo: i }
                } = this;
                if (e === i) {
                    this.$impr({
                        page_el_sn: t ? '5629044' : '5629043'
                    });
                }
            }
        ],
        noMarginTop: [2, false],
        keepHelpSelledItem: [2, false],
        canSelect: [2, false],
        selected: [2, false],
        enableSimilarRec: [2, false],
        showShareHelpSellBtn: [2, false],
        helpSellFeedsSupportCardAb: [2, false]
    },
    d: {
        show: true,
        FeedTypeEnum: t.F,
        MARK_OTHER_INFO: e.cp,
        CURRENT_HELP_SELL_STATUS: e.cn,
        playIcon: (0, e.u)('wx/3138'),
        feedsImgDisplayType: e.a0
    },
    pageLifetimes: {
        show() {
            if (this.needReload) {
                this.needReload = false;
                var { activityNo: e } = this.item || {};
                this.t('updateFeedsItem', {
                    activityNo: e,
                    index: this.index
                });
            }
        }
    },
    lifetimes: {
        detached() {
            this.disconnectObserver();
        }
    },
    m: {
        refreshNextShow() {},
        handleNavToActivity(i) {
            var {
                item: a,
                item: { feedTypeCode: s, link: r }
            } = this;
            this.t('onCardClick', {
                item: a
            });
            if (s === t.F.COMBINATION) {
                this.standardLogClick(i);
                return (0, e.O)({
                    url: r,
                    params: this.getExNextPageParams(i)
                });
            }
            this.needReload = true;
            this.navToActivity(i);
        },
        handleShare() {
            var { item: e } = this;
            var t = 'handleShare';
            this.t(t, {
                eventName: t,
                item: e
            });
        },
        initObersever() {
            var { index: e } = this;
            this.observer = this.createIntersectionObserver();
            this.observer
                .relativeToViewport({
                    top: 50 - a,
                    bottom: 0
                })
                .observe('.can-sell-act', (t) => {
                    var { intersectionRatio: i } = t || {};
                    if (i > 0) {
                        this.t('handleObserve', {
                            index: e
                        });
                    }
                });
        },
        disconnectObserver() {
            if (this.observer) {
                this.observer.disconnect();
                this.observer = null;
            }
        },
        onImpr(e) {
            var { index: t } = this;
            this.bh(e);
            this.t('handleCardEnter', {
                index: t
            });
            if (t >= 7 && t < 10) {
                this.t('handleShowTips');
            }
        },
        handleCardLeave() {
            this.t('handleCardLeave', {
                index: this.index
            });
        },
        handleOwnerClick() {
            var t = this.item || {};
            var { trackingData: i = {} } = this;
            if (t && t.ownerUserNo) {
                if (i && i.avatarEle) {
                    this.$click({
                        page_el_sn: i.avatarEle
                    });
                }
                this.needReload = true;
                (0, e.O)({
                    url: e.L.captain,
                    params: {
                        user_no: t.ownerUserNo
                    }
                });
            }
        },
        selectHelpSellCard() {
            var t;
            var { item: i, index: a } = this;
            if ((null === (t = null == i ? void 0 : i.helpSellCopyActivity) || void 0 === t ? void 0 : t.status) !== e.cn.HAS_SELL) {
                this.t('select', {
                    index: a
                });
            }
        }
    }
});
</script>
<style>
.ns {
    background-repeat: no-repeat;
    background-size: cover;
    border-radius: 4rpx;
    margin-right: 8rpx;
}
.nt {
    border-radius: 4rpx;
    flex-wrap: nowrap;
    font-size: 22rpx;
    line-height: 1;
    margin-right: 8rpx;
    padding: 2rpx 4rpx;
    white-space: nowrap;
}
.nt,
.nu {
    align-items: center;
    display: flex;
    font-weight: 400;
    justify-content: center;
    position: relative;
}
.nu {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-family: PingFangSC-Regular;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 46rpx;
    margin-bottom: 24rpx;
    width: 100%;
}
.nv {
    background: #fa5151;
    border: 2rpx solid #fff;
    border-radius: 16rpx 16rpx 16rpx 0;
    color: #fff;
    font-size: 20rpx;
    font-weight: 400;
    height: 32rpx;
    justify-content: center;
    line-height: 20rpx;
    position: absolute;
    right: 146rpx;
    top: -16rpx;
    width: 116rpx;
}
.nv,
.oa {
    align-items: center;
    display: flex;
}
.oa {
    flex-shrink: 0;
    margin-left: 12rpx;
}
.oa .fn,
.oa .ob {
    position: relative;
}
.oa .fn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    height: 48rpx;
    justify-content: center;
    width: 110rpx;
}
.oa .ee {
    background: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: #07c160;
    font-size: 26rpx;
    line-height: 1;
}
.oa .ee::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8cb8.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 18rpx;
    margin-right: 4rpx;
    width: 18rpx;
}
.oa .oc {
    background: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: #07c160;
    font-size: 26rpx;
    line-height: 26rpx;
    opacity: 0.5;
}
.od {
    align-self: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/51f7.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 40rpx;
    margin-left: 16rpx;
    position: relative;
    width: 40rpx;
}
.od::after {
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
.od .oe {
    right: 20rpx;
    top: -8rpx;
}
.od .of {
    box-shadow: 0 0 16rpx 0 rgba(0, 0, 0, 0.2);
    right: 0;
    top: 40rpx;
}
.od .og {
    background-color: #fff;
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: auto;
    padding: 0;
    position: relative;
    width: 212rpx;
    z-index: 10;
}
.od .og .oh {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 84rpx;
    justify-content: center;
}
.od .og .oh:last-child {
    border-bottom: none;
}
.oi {
    align-items: stretch;
    flex: 1;
    flex-direction: column;
    height: 100%;
    justify-content: center;
}
.oi,
.oi .oj {
    display: flex;
}
.oi .oj {
    align-items: center;
    flex-direction: row;
}
.oi .oj.ok {
    overflow: hidden;
}
.oi .oj.ok .__top-tag {
    margin-top: 12rpx;
}
.oi .oj.ok .__top-tag:first-child {
    margin-left: 0;
}
.oi .ol {
    margin: -5rpx 0;
}
.oi .om {
    color: #181818;
    display: inline-block;
    font-size: 30rpx;
    line-height: 40rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.__base-tag {
    background: rgba(255, 103, 34, 0.1);
    border-radius: 4rpx;
    color: #ff6722;
    flex-shrink: 0;
    font-size: 20rpx;
    line-height: 1;
    padding: 4rpx 6rpx;
}
.__base-tag.__top-tag {
    align-items: center;
    display: flex;
    font-size: 22rpx;
    height: 28rpx;
    margin-left: 6rpx;
    margin-right: 2rpx;
    padding: 0 6rpx;
}
.__base-tag-icon {
    border-radius: 6rpx;
    flex-shrink: 0;
    height: 28rpx;
    width: auto;
}
.__base-tag-icon.__top-tag {
    margin-left: 6rpx;
    margin-right: 2rpx;
}
@keyframes slideDown {
    0% {
        max-height: 0;
        opacity: 0;
        transform: translateY(-100%);
    }
    100% {
        max-height: 344rpx;
        opacity: 1;
        transform: translateY(0);
    }
}
.oy {
    animation: slideDown 0.5s ease-in forwards;
    margin: auto;
    position: relative;
    width: 702rpx;
    z-index: 0;
}
.oz.o0 {
    height: 300rpx;
}
.oz.o0 .o1,
.oz.o0 .o1 .o2 {
    height: 196rpx;
}
.oz {
    background-color: #fff;
    background: linear-gradient(#ffe7d9, #fff, #fff, #fff);
    background-image: linear-gradient(180deg, #ffe7d9, #fff 23%, #fff 0, #fff 0);
    border-radius: 16rpx;
    box-shadow: inset 0 1px 0 0#fff;
    height: 344rpx;
    padding: 24rpx 0 32rpx 24rpx;
    width: 702rpx;
}
.oz .o5 {
    align-items: center;
    display: flex;
}
.oz .o1 {
    height: 240rpx;
    width: 664rpx;
}
.oz .o1 .o2 {
    height: 240rpx;
    width: 165rpx;
}
.oz .o6 {
    font-family: ktt-number;
}
.oz .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 1;
    margin-bottom: 22rpx;
}
.oz .t::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/313b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 34rpx;
    margin-right: 12rpx;
    width: 34rpx;
}
.oz .e9 {
    margin-right: 10rpx;
    position: relative;
}
.oz .e9 .o7 {
    background: rgba(0, 0, 0, 0.4);
    border-radius: 18rpx;
    bottom: 4rpx;
    color: #fff;
    font-size: 20rpx;
    height: 32rpx;
    left: 50%;
    line-height: 1;
    padding: 6rpx 12rpx;
    position: absolute;
    transform: translateX(-50%);
    white-space: nowrap;
}
.oz .e9,
.oz .o8 {
    border-radius: 8rpx;
    height: 156rpx;
    overflow: hidden;
    width: 156rpx;
}
.oz .o9 {
    color: #151516;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.oz .o9,
.oz .o_ {
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
    width: 156rpx;
}
.oz .o_ {
    color: #ff6722;
}
.o-,
.oz .o_ {
    align-items: center;
    display: flex;
    justify-content: center;
}
.o- {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 46rpx;
    margin-left: 16rpx;
    padding: 0 12rpx;
}
.o- .e1 {
    height: 28rpx;
    margin-right: 4rpx;
    width: 32rpx;
}
.pa {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex: 1;
    font-size: 26rpx;
    font-weight: 400;
    height: 56rpx;
    justify-content: center;
    max-width: 178rpx;
    white-space: nowrap;
}
.pb {
    background: #fff;
    border: 2rpx solid hsla(0, 0%, 61%, 0.5);
    color: #151516;
    width: 150rpx;
}
.pc {
    margin-left: 16rpx;
    padding-left: 10rpx;
    padding-right: 10rpx;
}
.pd {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 22rpx;
    font-weight: 500;
}
.pd.pe {
    color: #58595b;
}
.pd .fl {
    background: #e8e8e8;
    height: 20rpx;
    margin: 0 4rpx;
    width: 2rpx;
}
.pd .e2 {
    color: #ff6722;
}
.pd .e3 {
    color: #9c9c9c;
}
.pd .e4 {
    color: #ff6722;
}
.pd .kd {
    font-size: 22rpx;
}
.pf {
    justify-content: space-between;
    margin-top: 24rpx;
    padding-bottom: 32rpx;
    width: 100%;
}
.pf,
.pf .pg {
    align-items: center;
    display: flex;
}
.pf .pg {
    flex: 1;
    flex-direction: row;
    justify-content: flex-end;
    margin-left: 16rpx;
    max-width: 330rpx;
    width: 140rpx;
}
.pf .ph {
    flex-grow: 1;
    flex-shrink: 0;
    justify-content: flex-end !important;
}
.pf .ph,
.pi {
    align-items: center;
    display: flex;
}
.pi {
    justify-content: space-between;
    margin-top: 24rpx;
}
.pi .n6 {
    align-items: center;
    background-image: linear-gradient(90deg, hsla(0, 0%, 91%, 0.6), hsla(0, 0%, 95%, 0) 110%);
    border-radius: 10rpx;
    display: flex;
    font-size: 22rpx;
    font-weight: 700;
    padding: 10rpx 4rpx;
    width: 100%;
}
.pi .n6 .n7 {
    color: var(--theme-color-green, #07c160);
    font-size: 22rpx;
    padding-left: 8rpx;
}
.pi .n8 {
    align-items: center;
    display: flex;
    height: 44rpx;
}
.pi .n_ {
    border-radius: 8rpx;
    margin-left: -20rpx;
}
.pi .n_:first-child {
    margin-left: 0;
}
.pi .es {
    border: 2rpx solid #fff;
    border-radius: 8rpx;
    height: 44rpx;
    width: 44rpx;
}
.buj {
    display: flex;
}
.o5 {
    align-items: center;
}
.q_ {
    justify-content: space-between;
}
.buk {
    padding: 20rpx 24rpx 24rpx;
}
.buk .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.buk .ia {
    height: 36rpx;
    margin-right: 16rpx;
    width: 30rpx;
}
.buk .im {
    color: #58595b;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 1;
}
.buk .im::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d9fe.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 40rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.buk .adg {
    line-height: 1;
    margin-top: 18rpx;
    text-align: center;
}
.buk .adg .fj {
    overflow: hidden;
    width: 212rpx;
}
.buk .adg .fj .e9 {
    position: relative;
}
.buk .adg .fj .e9 .o8 {
    border-radius: 8rpx;
    height: 212rpx;
    width: 212rpx;
}
.buk .adg .fj .e9 .bul {
    height: 39rpx;
    left: 6rpx;
    position: absolute;
    top: 0;
    width: 32rpx;
}
.buk .adg .ai0 {
    color: #58595b;
    font-size: 24rpx;
    margin-top: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.buk .adg .bum {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 28rpx;
    margin-top: 12rpx;
    vertical-align: middle;
}
.can-sell-act {
    background-color: #fff;
    border-radius: 20rpx;
    margin: 16rpx auto 0;
    width: 702rpx;
}
.can-sell-act .pz {
    bottom: 0;
    height: 58rpx;
    position: absolute;
    right: 0;
    width: 64rpx;
}
.can-sell-act.ac2 {
    border-radius: 0 0 20rpx 20rpx;
    margin: 0 auto;
}
.can-sell-act .bun {
    align-items: center;
    display: flex;
    padding: 32rpx 24rpx 24rpx;
    position: relative;
}
.can-sell-act .bun .qk {
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.can-sell-act .bun .qj {
    height: 58rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 58rpx;
}
.can-sell-act .header-line {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.can-sell-act .buo {
    margin-right: 24rpx;
}
.can-sell-act .qv {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 80rpx;
    overflow: hidden;
    width: 80rpx;
}
.can-sell-act .bup {
    flex-grow: 1;
    height: 80rpx;
    margin-left: 16rpx;
    overflow: hidden;
    position: relative;
}
@import '@/d/i/a.css';
</style>
