<template>
    <view>
        <r style="display: contents">
            <pi
                @headerShowChange="handleHeaderShowChange($event, { tagId: 'searchHeader' })"
                @pageClick="ay($event, { tagId: 'searchHeader' })"
                :headerShown="headerShown"
                :headerStyle="headerStyle"
                :hsTabsStickied="hsTabsStickied"
                id="searchHeader"
                :isBannerInHeader="isBannerInHeader"
                :navBarHeight="navBarHeight"
                :showGrayModal="$gray.showGrayModal"
            ></pi>
            <v class="e5w e5x" :style="activityBanners.length ? '' : 'height: 628rpx;'" v-if="!isBannerInHeader"></v>
            <v @tap.native="ay" @touchend.native="$onPageViewTouchEnd" :class="'e5z ' + (isBannerInHeader ? 'lw' : '') + ' ' + ($gray.showGrayModal ? 'b2j' : '')">
                <v class="e51" :style="'top: ' + navBarHeight + 'px'" v-if="showCommonTips">
                    <g externalClass="e52" :src="imgUtil.getCDNImgURL('wx/0a76')"></g>
                </v>
                <v class="e53" :style="'top: ' + (!isBannerInHeader ? 0 : navBarHeight) + 'px'">
                    <o5 :message="pushMessage" :show="showPushNoticePop"></o5>
                </v>
                <o9
                    :displayBanners="activityBanners"
                    :externalClass="isBannerInHeader ? 'e50' : 'dh0'"
                    :isInHeader="isBannerInHeader"
                    v-if="activityBanners && activityBanners.length > 0"
                ></o9>
                <v
                    :class="'e5w lw ' + (isBannerInHeader ? 'e5y' : '')"
                    :style="isBannerInHeader ? 'top: ' + 360 + (kttHeader.navBarHeightRpx > 168 ? 0 : kttHeader.navBarHeightRpx - 168) + 'rpx' : ''"
                ></v>
                <cs
                    buttonClass="e55"
                    containerClass="e2j"
                    deleteClass="e56"
                    :externalClass="'be0 ' + (isBannerInHeader ? 'lw' : 'dh0')"
                    :publicNumber="ACTION_PROP.INDEX"
                    :refresh="refreshGuide"
                    textClass="e54"
                    v-if="prepareCompAfterFeeds && !newcomerStraInfo.hasEntry"
                ></cs>
                <v>
                    <pj
                        @discoverTipsImpr="Md($event, { tagId: 'tabBar' })"
                        @receiveCoupon="Mm($event, { tagId: 'tabBar' })"
                        @secondTabImpr="L8($event, { tagId: 'tabBar' })"
                        @secondTabSelect="L9($event, { tagId: 'tabBar' })"
                        @sticky="Ma($event, { tagId: 'tabBar' })"
                        @supplyFeedsTipsImpr="Me($event, { tagId: 'tabBar' })"
                        @tabBarImpr="Mc($event, { tagId: 'tabBar' })"
                        @tabSelect="handleTabSelect($event, { tagId: 'tabBar' })"
                        @unSticky="Mb($event, { tagId: 'tabBar' })"
                        :cateInfoListMap="cateInfoListMap"
                        :freqShowStore="freqShowStore"
                        id="tabBar"
                        :navBarHeight="navBarHeight"
                        :navBarHeightRpx="kttHeader.navBarHeightRpx"
                        :pageContentBgClass="pageContentBgClass"
                        :scrollLeft="scrollLeft"
                        :showTabList="showTabList"
                        :tab="tab"
                    ></pj>
                    <v id="page-content-list">
                        <pe :cateInfoListMap="cateInfoListMap" id="double11Entry" :pageShow="pageShow" :showTabList="showTabList" :tab="tab"></pe>
                        <n3 wrapClass="bw6"></n3>
                        <pb :starResourceList="starResourceList" v-if="tab === HomeFeedsTabs.HELPSELL && cateInfoListMap[tab].active === STAR_SUB_TAB"></pb>
                        <n8
                            @clickTopingItem="clickTopingItem"
                            externalClass="bxg"
                            :oftenSoldSupplyOwnerUerNo="oftenSoldSupplyOwnerUerNo"
                            pageElSn="9658953"
                            pageSectionSn="9658952"
                            :tableName="cateInfoListMap[tab].active"
                            v-if="tab === HomeFeedsTabs.HELPSELL && (cateInfoListMap[tab].active === 0 || cateInfoListMap[tab].active == 5)"
                        ></n8>
                        <pd
                            @clickOftenItem="clickOftenItem"
                            externalClass="e6i"
                            :oftenBuyOwnerUserNo="oftenBuyOwnerUserNo"
                            pageElSn="9746242"
                            pageSectionSn="9746241"
                            v-if="tab === HomeFeedsTabs.ALL && (cateInfoListMap[tab].active === 10001 || cateInfoListMap[tab].active === 100)"
                        ></pd>
                        <v
                            :class="'cb8 ' + (cateInfoListMap[tab].list && cateInfoListMap[tab].list.length ? 'e59' : '')"
                            v-if="!loadError && !loginFail && (listData.length > 0 || hasMore || showSkeletonImg)"
                        >
                            <jr checkElementHeight="100" elementName="indexFeeds" v-if="listData.length > 0 || hasMore">
                                <s
                                    reload
                                    @loadMore="L0"
                                    :hasMore="hasMore"
                                    :loadMoreError="loadMoreError"
                                    :loading="isLoading"
                                    noMoreBgColor="transparent"
                                    :noMoreText="listData.length > 1 && !loadMoreError ? '没有更多了' : ''"
                                    :rootMargin="2000"
                                >
                                    <jv :listData="listData" :tab="tab" v-if="tab === HomeFeedsTabs.DISCOVER"></jv>
                                    <o8 :hasMore="hasMore" :listData="listData" :loadMoreError="loadMoreError" :tab="tab" v-else-if="tab === HomeFeedsTabs.SUPPLYGOODSFEEDS"></o8>
                                    <lw :batch="batch" @loadMore="L0($event, { tagId: 'recycleId' })" id="recycleId" v-else-if="useRecycleView">
                                        <v slot="itemSize">
                                            <lx itemSize :index="item.index" v-for="(item, index) in visibleListSize" :key="index">
                                                <h0
                                                    showActivityBuyBtn
                                                    showHelpSellSelfGroup
                                                    showSubscribe
                                                    showVipTag
                                                    hadPromiseTag
                                                    :cateId="cateInfoListMap[tab].active"
                                                    :data-item="item.data"
                                                    data-list-name="listData"
                                                    :enableSimilarRec="tab === HomeFeedsTabs.HELPSELL"
                                                    :externalClass="'__' + (isBannerInHeader ? 'border-f5' : 'border-ed')"
                                                    :followTemplateData="followTemplateData"
                                                    :hasDiscoverTab="hasDiscoverTab"
                                                    :id="'feeds-' + item.data.activityNo"
                                                    :index="item.index"
                                                    :indexFeedsSupportCardAb="indexFeedsSupportCardAb"
                                                    :isHelpSellTab="tab === HomeFeedsTabs.HELPSELL"
                                                    :item="item.data"
                                                    :locationSubscribeMessage="$gray.locationSubscribeMessage"
                                                    :lockSubStatus="lockSubStatus"
                                                    :lockSubStatusInited="lockSubStatusInited"
                                                    :lockSubStatusVal="lockSubStatusVal"
                                                    :rootTop="-kttHeader.navBarHeight - 168"
                                                    :showFeedsOp="item.data.feedsType !== 2"
                                                    :showMinPriceOnly="false"
                                                    :tab="tab"
                                                    :trackingInfo="trackingInfo"
                                                ></h0>
                                            </lx>
                                        </v>
                                        <lx :index="item.index" v-for="(item, index) in visibleList" :key="index">
                                            <h0
                                                showActivityBuyBtn
                                                showHelpSellSelfGroup
                                                showSubscribe
                                                showVipTag
                                                hadPromiseTag
                                                data-enable-preload
                                                @handleBlackGroup="
                                                    _overWriteHandleBlackGroup($event, { item: item.data, listName: 'listData', tagId: 'feeds-' + item.data.activityNo })
                                                "
                                                @moreOperate="d5($event, { item: item.data, listName: 'listData', tagId: 'feeds-' + item.data.activityNo })"
                                                @onChangeSubscribe="Mk($event, { item: item.data, listName: 'listData', tagId: 'feeds-' + item.data.activityNo })"
                                                @onClick="handleItemClick($event, { item: item.data, listName: 'listData', tagId: 'feeds-' + item.data.activityNo })"
                                                @onShare="handleShare($event, { item: item.data, listName: 'listData', tagId: 'feeds-' + item.data.activityNo })"
                                                @updateFeedsItemEvent="_LZ($event, { item: item.data, listName: 'listData', tagId: 'feeds-' + item.data.activityNo })"
                                                :cateId="cateInfoListMap[tab].active"
                                                :data-item="item.data"
                                                data-list-name="listData"
                                                :enableSimilarRec="tab === HomeFeedsTabs.HELPSELL"
                                                :externalClass="'__' + (isBannerInHeader ? 'border-f5' : 'border-ed')"
                                                :followTemplateData="followTemplateData"
                                                :hasDiscoverTab="hasDiscoverTab"
                                                :id="'feeds-' + item.data.activityNo"
                                                :index="item.index"
                                                :indexFeedsSupportCardAb="indexFeedsSupportCardAb"
                                                :isHelpSellTab="tab === HomeFeedsTabs.HELPSELL"
                                                :item="item.data"
                                                :locationSubscribeMessage="$gray.locationSubscribeMessage"
                                                :lockSubStatus="lockSubStatus"
                                                :lockSubStatusInited="lockSubStatusInited"
                                                :lockSubStatusVal="lockSubStatusVal"
                                                :rootTop="-kttHeader.navBarHeight - 168"
                                                :showFeedsOp="item.data.feedsType !== 2"
                                                :showMinPriceOnly="false"
                                                :tab="tab"
                                                :trackingInfo="trackingInfo"
                                            ></h0>
                                        </lx>
                                    </lw>
                                    <v class="b6j" v-else>
                                        <h0
                                            showActivityBuyBtn
                                            showHelpSellSelfGroup
                                            showSubscribe
                                            showVipTag
                                            hadPromiseTag
                                            data-enable-preload
                                            @handleBlackGroup="_overWriteHandleBlackGroup($event, { item, listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                                            @moreOperate="d5($event, { item, listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                                            @onChangeSubscribe="Mk($event, { item, listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                                            @onClick="handleItemClick($event, { item, listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                                            @onShare="handleShare($event, { item, listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                                            @updateFeedsItemEvent="ci($event, { item, listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                                            :cateId="cateInfoListMap[tab].active"
                                            :data-item="item"
                                            data-list-name="listData"
                                            :enableSimilarRec="tab === HomeFeedsTabs.HELPSELL"
                                            :externalClass="'__' + (isBannerInHeader ? 'border-f5' : 'border-ed')"
                                            :followTemplateData="followTemplateData"
                                            :hasDiscoverTab="hasDiscoverTab"
                                            :id="'feeds-' + item.activityNo"
                                            :index="index"
                                            :indexFeedsSupportCardAb="indexFeedsSupportCardAb"
                                            :isHelpSellTab="tab === HomeFeedsTabs.HELPSELL"
                                            :item="item"
                                            :locationSubscribeMessage="$gray.locationSubscribeMessage"
                                            :lockSubStatus="lockSubStatus"
                                            :lockSubStatusInited="lockSubStatusInited"
                                            :lockSubStatusVal="lockSubStatusVal"
                                            :rootTop="-kttHeader.navBarHeight - 168"
                                            :showFeedsOp="item.feedsType !== 2"
                                            :showMinPriceOnly="false"
                                            :tab="tab"
                                            :trackingInfo="trackingInfo"
                                            v-for="(item, index) in listData"
                                            :key="index"
                                        ></h0>
                                    </v>
                                </s>
                            </jr>
                            <v class="e5_" v-if="showSkeletonImg">
                                <ph
                                    @hide="hideSkeletonImg"
                                    :hide="listData.length > 0 || hasMore || !isLoading"
                                    :isDiscoverTab="tab === HomeFeedsTabs.DISCOVER"
                                    :navBarHeight="navBarHeight"
                                    :needJumpActivity="needJumpActivity"
                                    :show="showSkeletonImg"
                                ></ph>
                            </v>
                        </v>
                    </v>
                </v>
                <pf
                    @goToCreate="goToCreate"
                    @goToNewcomerStrategy="goToNewcomerStrategy"
                    @navToRecommendedLeader="navToRecommendedLeader"
                    @reload="handleReloadList"
                    :hasMore="hasMore"
                    :isLoading="isLoading"
                    :listData="listData"
                    :loadError="loadError"
                    :loginFail="loginFail"
                    :newcomerStraInfo="newcomerStraInfo"
                ></pf>
            </v>
            <eu
                canShowShortLink
                directWxShareImage
                useWxShareImageMenu
                wordPassword
                @close="hideShare"
                :externalLink="showExternalLink"
                :preLoad="sharePreLoad"
                :relateInfo="shareRelateInfo"
                :shareInfo="shareInfo"
                :shareTrackingInfo="sharePanelShareTrackingInfo"
                :show="showShare"
            ></eu>
            <e7 checkCaptainSubscribe :pageSn="pageSn" v-if="!needJumpActivity"></e7>
            <v @tap.native="scrollToTop" :class="'c16 ' + (showScrollToTop ? 'h4' : '')"></v>
            <o_ @toShopCart="af" log="5412839" v-if="prepareCompAfterFeeds"></o_>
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
            <an id="_wxModal"></an>
            <i customWXContentSlot overDialog wxModal id="blackGroupEarlyDialog">
                <v class="e6h">
                    <v class="dd">点击确认后 ，TA的团将不在列表出现；如需在本页重新看到TA的团，可选择到个人中心-社群管理处操作"显示TA的团"即可</v>
                    <g :src="imgUtil.getCDNImgURL('wx/c14e')"></g>
                </v>
            </i>
            <pa @hiddenNewSubscribeGuide="hiddenNewSubscribeGuide" :limitsLineNumber="2" title="两步操作，团购活动不错过" v-if="touchAllGuideDialog"></pa>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
            <dx @close="sv" @usePacket="Ml" :maxAmount="couponInfoV2.couponAmountDesc" redPacketType="subscribe" :userName="couponInfoV2.ownerNickName" v-if="showOpenPacket"></dx>
            <pg @click="Mi" @close="Mj" :hideSide="hideSide" :show="showMakeMoneyIndexPendant"></pg>
            <pc></pc>
        </r>
    </view>
</template>

<script>
import __wtu_imp_s from '../../../e/b4/h/b';
import h0 from '../../../d/j/c';
import eu from '../../../e/dv/d';
import e7 from '../../../d/e/c';
import bw from '../../../e/b4/f/c';
import o8 from '../../../mainAsy/a/cv/e/a';
import cs from '../../../mainAsy/a/ci';
import o9 from '../../../d/a/a';
import __wtu_imp_g from '../../../e/bz/d';
import c2 from '../../../e/db/c';
import n3 from '../../../mainAsy/a/cn/b';
import jr from '../../../e/en/a';
import o_ from '../../../mainAsy/a/c0/a';
import __wtu_imp_e from '../../../e/b1/b';
import o5 from '../../../mainAsy/a/bx';
import a1 from '../../../mainAsy/a/d';
import pa from '../../../mainAsy/a/cf';
import __wtu_imp_i from '../../../e/cl/b';
import an from '../../../e/ep/b';
import jv from '../../../mainAsy/a/cx';
import pb from '../../../mainAsy/a/cv/d/a';
import dx from '../../../activityAsy/a/m';
import pc from '../../../mainAsy/a/cm/a';
import n8 from '../../../mainAsy/a/cp/b';
import pd from '../../../mainAsy/a/cu/b';
import pe from '../../../mainAsy/a/cv/a/b';
import pf from '../../../mainAsy/a/cv/b/b';
import pg from '../../../mainAsy/a/cv/c/a';
import ph from './b/b/b';
import pi from './b/c/b';
import pj from './b/e/b';
import lw from '../../../e/dh/a';
import lx from '../../../e/dg/a';
import __wtu_imp_r from '../../../e/c2/a';
import __wtu_imp_a from '../../../e/bv/e';
e = require('../../../@babel/runtime/y');
var t = require('../../../@babel/runtime/a');
i = require('../../../@babel/runtime/w');
a = require('../../../c');
require('../../../n/bh/a');
var s = ['showTabList', 'cateInfoListMap'];
var r = ['tabHint'];
function o(e) {
    return e && 40001 === e.errorCode;
}
var n = {
    url: '/api/ktt_gateway/ams/source/report',
    $c: true,
    $s: true,
    $e: true
};
var c = {
    url: '/api/ktt_gateway/activity/feeds/comm_rec/entry/home_page',
    $c: true,
    $e: true,
    logFilter: a.iK
};
var h = ['type', 'ownerLiveInfo', 'activityInfo', 'ownerInfo', 'contentInfo', 'statisticInfo', 'videoInfo', 'liveInfo', 'liveReplayVo', 'userOperationInfo', 'trackingExtParams'];
var l = ['subjectSn', 'backGroundImage', 'list'];
class d extends a.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: i(
                {
                    url: '/api/ktt_rec/rec_feeds/query_homepage_video_feeds_v2',
                    auth: false,
                    $e: true,
                    $c: true,
                    $s: true
                },
                e
            ),
            useListId: true,
            pageSize: 20,
            name: 'RecFeedsHomePageModel'
        });
    }
    formatList(e) {
        var t = e.videoFeedsList || [];
        if (1 === this.pageNumber && 0 === t.length) {
            (0, a.K)({
                type: 'feeds_empty',
                tags: {
                    feedsEmpty: 'discover'
                }
            });
        }
        return t.map((e) =>
            (function (e) {
                var { feedTypeCode: t, videoFeed: i, combinationFeed: a } = e;
                if (1 === t) {
                    for (
                        var s = {
                                feedTypeCode: t
                            },
                            r = i || {},
                            o = 0;
                        o < h.length;
                        o++
                    ) {
                        var n = h[o];
                        if (n in r) {
                            s[n] = r[n];
                        }
                    }
                    return s;
                }
                for (
                    var c = {
                            feedTypeCode: t
                        },
                        d = a || {},
                        u = 0;
                    u < l.length;
                    u++
                ) {
                    var p = l[u];
                    if (p in d) {
                        c[p] = d[p];
                    }
                }
                c.list = ((null == a ? void 0 : a.list) || []).slice(0, 4);
                return c;
            })(e)
        );
    }
}
var u = {
    supplyGroupActivityList: a.L.supplyGroupActivityList
};
var p = {
    ktt_index: '6915630',
    ktt_community_shop_group: '6915531'
};
var v = new Set(['ktt_index', 'ktt_community_shop_group']);
function f(e) {
    if (void 0 === e) {
        e = '';
    }
    var t = e.split('&');
    var i = t.indexOf('_j=1');
    return {
        sceneTokens: t,
        jumpIdentityIdx: i
    };
}
var m = (0, a.b$)({
    m: {
        checkIsJump() {
            if (void 0 !== this._needJumpActivity || void 0 !== this._needJumpOtherPage) {
                return this._needJumpActivity || this._needJumpOtherPage;
            }
            var { collection_activity_no: e, collectionActivityNo: t, jump_target: i = '', scene: a = '' } = this.$query;
            var { jumpIdentityIdx: s } = f(a);
            this._needJumpActivity = !(!e && !t && -1 === s);
            this._needJumpOtherPage = !!i;
            return this._needJumpActivity || this._needJumpOtherPage;
        },
        checkJumpActivity(e) {
            var t;
            var s;
            var that = this;
            if (getApp().globalData.$isBanAutoRedirect) {
                return true;
            }
            if (!this.checkIsJump()) {
                this.setData({
                    needJumpActivity: false
                });
                return false;
            }
            this._canclePreloadActivityInfoListener = a.J.listenOnce('signIn', () => {
                (0, a.aO)(this.$query);
            });
            (0, a.c5)(this, '$currentPage.$showSwitchProxy', false);
            this.setData({
                isJumpingActivity: true
            });
            var o = function (t) {
                var i;
                var s;
                if (void 0 === t) {
                    t = false;
                }
                if (!that._haveInvokeInitCB) {
                    that._haveInvokeInitCB = true;
                    that.clearActivityLoadedListener();
                    that.setData({
                        isJumpingActivity: false
                    });
                    try {
                        if (e) {
                            e();
                        }
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                    }
                }
                if (t) {
                    var o = null === (s = null === (i = that.$currentPage) || void 0 === i ? void 0 : i.pageProperties) || void 0 === s ? void 0 : s.page_name;
                    if (o) {
                        that.$impr({
                            page_el_sn: p[o],
                            extParams: {
                                pv_log_id: that.$pvLogID
                            }
                        });
                        (0, a.K)({
                            type: 'pv',
                            tags: {
                                cp: o + '_pv_activity_back'
                            }
                        });
                    }
                }
            };
            this.$addNextShowCallback(() => {
                this.setData({
                    needJumpActivity: false
                });
                o(true);
            });
            this._cancelActivityLoadedListener = a.J.listenOnce(303, (e) => {
                var t;
                var i;
                var { referPageID: a } = e;
                var s = null === (i = null === (t = this.$currentPage) || void 0 === t ? void 0 : t.pageProperties) || void 0 === i ? void 0 : i.page_name;
                if (v.has(s)) {
                    a === this.$pageId
                        ? o()
                        : this.$info({
                              msg: 'activityLoaded cb conflict',
                              data: {
                                  referPageID: a,
                                  pageID: this.$pageId
                              }
                          });
                }
            });
            var { scene: n = '' } = this.$query;
            var { sceneTokens: c, jumpIdentityIdx: h } = f(n);
            if (h > -1) {
                c.splice(h, 1);
                this.$query.scene = c.join('&');
            }
            if (this._needJumpActivity) {
                (0, a.O)({
                    url: a.L.activity,
                    params: i(
                        {
                            first_jump_from: this.$pageId,
                            _x_sub_universal_src: this.$query._x_sid ? 'sid' : 'share'
                        },
                        this.$query
                    ),
                    success: () => {
                        ['collection_activity_no', 'collectionActivityNo', 'scene'].forEach((e) => {
                            if (this.$query[e]) {
                                delete this.$query[e];
                            }
                        });
                    }
                });
                var l = null === (s = null === (t = this.$currentPage) || void 0 === t ? void 0 : t.pageProperties) || void 0 === s ? void 0 : s.page_name;
                if (l) {
                    (0, a.K)({
                        type: 'pv',
                        tags: {
                            cp: l + '_pv_need_jump_activity'
                        }
                    });
                }
            } else if (this._needJumpOtherPage) {
                var { jump_target: d = '' } = this.$query;
                (0, a.O)({
                    url: u[d],
                    params: i(
                        {
                            first_jump_from: this.$pageId
                        },
                        this.$query
                    ),
                    success: () => {
                        ['jump_target'].forEach((e) => {
                            if (this.$query[e]) {
                                delete this.$query[e];
                            }
                        });
                    }
                });
            }
            return true;
        },
        ay() {
            this.az('click');
        },
        az(e) {
            var t;
            var i;
            if (void 0 === e) {
                e = 'click';
            }
            if (this._needJumpActivity && (this._haveReportInteract || (this._haveReportInteract = {}), !this._haveReportInteract[e])) {
                this._haveReportInteract[e] = true;
                var s = null === (i = null === (t = this.$currentPage) || void 0 === t ? void 0 : t.pageProperties) || void 0 === i ? void 0 : i.page_name;
                if (s) {
                    this._haveReportInteract.interact ||
                        this.$click({
                            page_el_sn: p[s],
                            extParams: {
                                pv_log_id: this.$pvLogID,
                                type: e
                            }
                        });
                    (0, a.K)({
                        type: 'pv',
                        tags: {
                            cp: s + '_pv_interact',
                            type: e,
                            interact: !this._haveReportInteract.interact
                        }
                    });
                }
                this._haveReportInteract.interact = true;
            }
        },
        aA(e) {
            var t;
            var s;
            if (void 0 === e) {
                e = {};
            }
            if (!this._haveReportFeedsLoaded && this._needJumpActivity) {
                this._haveReportFeedsLoaded = true;
                var r = null === (s = null === (t = this.$currentPage) || void 0 === t ? void 0 : t.pageProperties) || void 0 === s ? void 0 : s.page_name;
                if (r) {
                    (0, a.K)({
                        type: 'pv',
                        tags: i(
                            {
                                cp: r + '_pv_feeds_loaded',
                                appHide: !getApp().globalData.$visible
                            },
                            e
                        )
                    });
                }
            }
        },
        clearActivityLoadedListener() {
            if (this._cancelActivityLoadedListener) {
                this._cancelActivityLoadedListener();
            }
        },
        aB() {
            if (this._canclePreloadActivityInfoListener) {
                this._canclePreloadActivityInfoListener();
            }
        }
    },
    d: {
        needJumpActivity: true,
        isJumpingActivity: false
    }
});
var g = function (e) {
    if (void 0 === e) {
        e = '';
    }
    return 1 === e.length ? '0' + e : e;
};
var _ = function (e, t) {
    if (void 0 === t) {
        t = false;
    }
    var i = Math.max(Math.floor(e), 0);
    return i >= 172800
        ? Math.floor(i / 86400) + '天'
        : i >= 86400
        ? t && i > 86400
            ? Math.floor(i / 86400) + '天' + _(i % 86400)
            : Math.floor(i / 86400) + '天'
        : i >= 3600
        ? Math.floor(i / 3600) + '小时'
        : i >= 60
        ? Math.floor(i / 60) + '分钟'
        : i + '秒';
};
class y extends a.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: i(
                {
                    url: '/api/supply_chain/resource_pool/query_supply_chain_resource_pool_feeds',
                    $c: true,
                    $s: true,
                    $e: true
                },
                e
            ),
            pageSize: 20,
            name: 'supplyChainResourcePoolFeedsModel'
        });
    }
    formatList(e) {
        var { dataList: t } = e || {};
        return (function (e, t) {
            if (void 0 === t) {
                t = '';
            }
            var i = Date.now();
            return (e || []).map((e) => {
                var {
                    resourceSn: s,
                    brandPicture: r,
                    resourceName: o,
                    isMustSell: n,
                    restrictionInfo: c,
                    goodsList: h = [],
                    subTitleList: l = [],
                    brandFilterTag: d = '',
                    maxEarnPrice: u,
                    minEarnPrice: p,
                    profitRateHigh: v,
                    profitRateLow: f,
                    suggestPriceLow: m,
                    suggestPriceHigh: y,
                    kttOrderCntStr: L = '0',
                    helpSellActivityNumStr: b = '0',
                    isPopularBrand: S = false,
                    isTodayMustOpen: w = false,
                    hasOpenGroup: I = false,
                    startAt: T = 0,
                    endAt: C = 0,
                    goodsCount: M = 0,
                    templateActNo: P = '',
                    templateActImage: k
                } = e;
                var x = ((0, a.k)(c, 'discountRestrictionInfo.discountInfoList') || []).map((e) => '满' + a.N.price(e.minAmount, 100) + '减' + a.N.price(e.discountAmount, 100));
                var { groupStartTime: $ = 0, groupEndTime: A = 0 } = (null == c ? void 0 : c.timeRestrictionInfo) || {};
                var D = 3;
                var F = (function (e, t, i) {
                    if (void 0 === e) {
                        e = 0;
                    }
                    if (void 0 === t) {
                        t = 0;
                    }
                    if (void 0 === i) {
                        i = 0;
                    }
                    if (!e || !t || e >= t) {
                        return '';
                    }
                    if (i >= t) {
                        return '已结束';
                    }
                    if (i >= e) {
                        return '距结束' + _(t / 1000 - i / 1000);
                    }
                    var s = a.N.timeParams(i / 1000);
                    var r = a.N.timeParams(e / 1000);
                    return (null == s ? void 0 : s.year) === (null == r ? void 0 : r.year) &&
                        (null == s ? void 0 : s.month) === (null == r ? void 0 : r.month) &&
                        (null == s ? void 0 : s.date) === (null == r ? void 0 : r.date)
                        ? '今日' + g(r.hours) + ':' + g(r.minutes) + '开售'
                        : '距开始' + _(e / 1000 - i / 1000, true);
                })($ || T, A || C, i);
                var N = l.join(' ');
                if (P && k && k.content) {
                    D = 2;
                }
                return {
                    resourceSn: s,
                    brandPicture: r || 'https://promotion.pddpic.com/promo/ktt/wx/b982.png.slim.png',
                    resourceName: o,
                    hotSell: n,
                    subTitleList: l,
                    discountList: x,
                    goodsList: h.slice(0, D).map((e) => ({
                        hdThumbUrl: e.hdThumbUrl,
                        goodsName: e.goodsName,
                        skuYuan: e.minSkuPrice === e.maxSkuPrice ? a.N.price(e.minSkuPrice, 100) : a.N.price(e.minSkuPrice, 100) + '-' + a.N.price(e.maxSkuPrice, 100),
                        earnYuan: e.minEarnPrice === e.maxEarnPrice ? a.N.price(e.minEarnPrice, 100) : a.N.price(e.minEarnPrice, 100) + '-' + a.N.price(e.maxEarnPrice, 100)
                    })),
                    brandFilterTag: d,
                    maxEarnPrice: u && a.N.price(u, 100),
                    minEarnPrice: p && a.N.price(p, 100),
                    profitRateHigh: v && (v / 10).toFixed(1),
                    profitRateLow: f && (f / 10).toFixed(1),
                    suggestPriceLow: m && a.N.price(m, 100),
                    suggestPriceHigh: y && a.N.price(y, 100),
                    requestId: t,
                    kttOrderCntStr: L,
                    helpSellActivityNumStr: b,
                    isPopularBrand: S,
                    isTodayMustOpen: w,
                    hasOpenGroup: I,
                    displayTimeStr: F,
                    subTitleStr: N,
                    goodsCount: M,
                    templateActNo: P,
                    templateActImage: k,
                    restrictionInfo: c
                };
            });
        })(t);
    }
}
var { navBarHeight: L } = (0, a.H)();
var { windowHeight: b } = (0, a.b4)();
var __wtu_S = 10001;
var w = t(
    t(
        t({}, 4, {
            textImg: 'https://promotion.pddpic.com/promo/ktt/wx/4522.gif',
            textImgStyle: 'width: 90rpx; height: 60rpx'
        }),
        1,
        {
            textStyle: 'width: 58rpx;'
        }
    ),
    10001,
    {
        textStyle: 'width: 120rpx;'
    }
);
var __localI = {
    newSearchStyle: ''
};
var T = () => {
    var { menuLeft: e = 0 } = (0, a.H)();
    var t = (0, a.ab)(e) || 0;
    var [i, s, r, o, n] = [430, 188, 84, 8, 24];
    var c = {
        headerStyle: __localI
    };
    var h = t > n + i + r + o;
    c.searchIconStyle = 'left: ' + (t - r) + 'rpx';
    if (t) {
        c.headerStyle.newSearchStyle = 'width: ' + (t - 16 - 242) + 'rpx';
    }
    h || ((c.isMiniLogo = true), (h = t > s + r + o) || (c.searchIconStyle = 'left: ' + (n + s + o) + 'rpx'));
    return c;
};
var C = [a.fM.ALL, a.fM.DISCOVER];
(0, a.f_)({
    MAIN_TAB: true,
    pageProperties: a.bA,
    noNeedProxyUpdate: true,
    initProperties: {
        mainIndexStorageData: null,
        back_activity_no: '',
        recFeedsModel: void 0,
        discoverFeedsModel: void 0,
        feedsModel: void 0,
        supplyChainResourcePoolFeedsModel: void 0,
        commonTipsQueried: false,
        timeTips: 0,
        observer: null,
        staticData: {
            performance: {
                initFeedsCount: 0,
                initFeedsStartTime: 0
            }
        },
        hasLogin: false,
        scrollTimer: 0,
        scrollLeft: 0,
        _pendingLoginFail: false,
        recycleCtx: null
    },
    behaviors: [
        a.eg,
        a.iL,
        a.gc,
        a.c1,
        a.cj,
        a.iz,
        a.Z,
        (0, a.dN)({
            showFeedsOp: true,
            showSubscribe: true,
            hasGroupShare: true
        }),
        m,
        a.iF,
        a.eb,
        a.iM,
        a.ic,
        a.hW
    ],
    data: i(
        i(
            {
                ACTION_PROP: a.bJ,
                NEW_USER_TYPE: a.iN,
                navBarHeight: L,
                trackingInfo: a.bC,
                pageContentBgClass: '',
                sharePanelShareTrackingInfo: {
                    poster: a.bC.actionSharePosterEle,
                    share: a.bC.actionShareEle
                },
                $gray: {
                    showGrayModal: false
                },
                refreshGuide: true,
                ActivityStatus: a.M,
                showCommonTips: false,
                pageShow: true,
                showTabList: [],
                pageSn: a.bA.page_sn,
                showScrollToTop: false,
                freqShowStore: {
                    showTenThousandTip: false,
                    notBrowseGroup: {
                        show: false,
                        showCount: 5
                    },
                    showDiscoverNewV2: {
                        show: false,
                        frequency: 2
                    },
                    makeMoneyIndexPendant: false,
                    supplyFeedsTips: {
                        show: false,
                        frequency: 2
                    }
                },
                FREQUENCY_SHOW_KEY: {
                    showTenThousandTip: 'showTenThousandTip',
                    notBrowseGroup: 'notBrowseGroup',
                    showDiscoverNewV2: 'showDiscoverNewV2',
                    supplyFeedsTips: 'supplyFeedsTips'
                },
                recRecCommunityInfo: {}
            },
            T()
        ),
        {},
        {
            cateInfoListMap: {},
            isInitDataFinished: false,
            showSkeletonImg: true,
            showSearchBar: false,
            headerShown: false,
            hasDiscoverTab: false,
            prepareCompAfterFeeds: false,
            followTemplateData: {},
            loginFail: false,
            STAR_SUB_TAB: 4,
            hideSide: false,
            showMakeMoneyIndexPendant: false,
            couponInfoV2: {},
            oftenSoldSupplyOwnerUerNo: '',
            oftenBuyOwnerUserNo: '',
            visibleList: [],
            visibleListSize: [],
            batch: false,
            useRecycleView: false,
            indexFeedsSupportCardAb: false
        }
    ),
    methods: {
        _LG(e, t) {
            this.recycleCtx && this.recycleCtx.comp && this.recycleCtx.comp.$currentPage
                ? this.recycleCtx.updateList(e)
                : ((this.recycleCtx = new a.hs({
                      id: 'recycleId',
                      listKey: 'visibleList',
                      page: this,
                      target: this,
                      pieceSize: 10,
                      needCheckSize: true,
                      itemSize: (e) => {
                          var t = null == e ? void 0 : e.feedsType;
                          return t === a.cq.TOPIC ? (0, a.I)(280) : t === a.cq.COMBINATION ? (0, a.I)(200) : (0, a.I)(350);
                      }
                  })),
                  this.recycleCtx.setInitList(e, t));
        },
        onReady() {
            setTimeout(() => {
                var e;
                null === (e = uni.preloadWebview) || void 0 === e || e.call(wx);
            }, 200);
        },
        onSign() {
            var e;
            this.checkIsJump() ? null === (e = uni.preloadWebview) || void 0 === e || e.call(wx) : this.LH();
        },
        LH() {
            if (this.$query.show_ban_warning) {
                this.$showModal({
                    title: '风险提示',
                    content: '您的账号存在盗号风险，请勿在第三方平台上登录和跳转',
                    showCancel: false
                });
            }
            (0, a.bd)()
                .then(() => {
                    this.$switchUserNo();
                })
                .catch(a.e);
            this.LK();
            this.listenCreateActivityEvent();
            this.LM();
            this.L7();
            this._handleTabChange(this.tab);
            this.Mh();
        },
        onLoadNoLogin() {
            this.KJ();
            if (
                this.checkJumpActivity(() => {
                    this.onSignInLogic();
                    this.LJ();
                    this.LH();
                })
            ) {
                this.$eventChannel.once(297, (e) => {
                    this.back_activity_no = e;
                });
            }
        },
        onUnload() {
            this.recycleCtx = null;
            if (this.observer) {
                this.observer.disconnect();
            }
            this.Mf();
        },
        onHide() {
            this.isJumpingActivity || (this.clearActivityLoadedListener(), this.Mf(), this.aB());
            this.s({
                pageShow: false
            });
        },
        KJ() {
            var e = T();
            this.setDiffData(e);
        },
        onSignIn() {
            this.checkIsJump() || this.onSignInLogic();
        },
        onSignInLogic: (0, a._)(function () {
            var that = this;
            that.hasLogin = true;
            that._pendingLoginFail = false;
            that.getLocalCacheData();
            that.LK();
            that.prepareCompAfterFeeds();
            a.b0
                .getResult()
                .then((t) => {
                    that.s({
                        indexFeedsSupportCardAb: t.indexFeedsSupportCardAb
                    });
                })
                .catch(a.e);
            return (0, a.f)(that.fetchFirstScreenData(), function (t) {
                if (t) {
                    that.LX();
                }
                that.LY();
            });
        }),
        onSignInFail() {
            this.checkIsJump()
                ? this.$addNextShowCallback(() => {
                      this.LI();
                  })
                : this.LI();
        },
        LI() {
            this.hasLogin = false;
            this.s({
                loginFail: !(0, a.iO)()
            });
        },
        onSignInComplete() {
            this.checkIsJump() || this.LJ();
        },
        LJ() {
            this.bindAmsProvince();
        },
        prepareCompAfterFeeds() {
            this.s({
                prepareCompAfterFeeds: true
            });
        },
        LK() {
            if (this.$query.scene_activity_no) {
                (0, a.dz)({
                    url: a.L.index,
                    params: i(
                        i({}, this.$query),
                        {},
                        {
                            scene_activity_no: ''
                        }
                    )
                });
            }
        },
        onPullDownRefresh() {
            setTimeout(() => {
                uni.stopPullDownRefresh();
            });
            var e = (0, a.eS)();
            this.hasLogin = e;
            if (e) {
                this.fetchFirstScreenData(false).then((e) => {
                    if (e) {
                        this.LX();
                    }
                    this.L6();
                });
            }
        },
        _overWriteGetFeedHomePageModel() {
            this.recFeedsModel || (this.recFeedsModel = new a.gh());
            this.discoverFeedsModel || (this.discoverFeedsModel = new d());
            this.supplyChainResourcePoolFeedsModel || (this.supplyChainResourcePoolFeedsModel = new y());
            this.feedsModel = this.tab === a.fM.DISCOVER ? this.discoverFeedsModel : this.recFeedsModel;
            if (this.tab === a.fM.SUPPLYGOODSFEEDS) {
                this.feedsModel = this.supplyChainResourcePoolFeedsModel;
            }
            return this.feedsModel;
        },
        resetStatusData() {
            this._overWriteGetFeedHomePageModel().reset();
            this.recycleCtx = null;
            var e = (0, a.iP)(
                {
                    hasMore: false,
                    loadError: false,
                    isLoading: true,
                    showShare: false,
                    shareInfo: null,
                    listData: [],
                    showSkeletonImg: true,
                    isInitDataFinished: false,
                    useRecycleView: false,
                    visibleList: [],
                    visibleListSize: []
                },
                this,
                true
            );
            if (Object.keys(e).length) {
                return this.$setDataAsync(e);
            }
        },
        onShow() {
            var { isJumpingActivity: e } = this;
            e || this.LL();
        },
        LL() {
            var e;
            var t;
            if ('function' == typeof this.getTabBar && this.getTabBar()) {
                this.getTabBar().s({
                    selected: 0
                });
            }
            if (this.$hasShow) {
                null === (e = this.updateStoreRedPoint) || void 0 === e || e.call(this);
                null === (t = this.zpSelectComponent('#searchHeader')) || void 0 === t || t.refreshSearchWord();
                this.s({
                    pageShow: true
                });
                this.cA();
                if (this.useRecycleView && this.recycleCtx) {
                    this.recycleCtx.checkComp(), this.recycleCtx.getComPosition();
                }
            }
        },
        listenCreateActivityEvent() {
            a.J.listen(70, (e) => {
                var { feeds_edit_help_sell_page: t } = e;
                if (t !== this.pageProperties.page_name) {
                    this.$addNextShowCallback(() => {
                        this.reloadData().catch(a.e);
                    });
                }
            });
        },
        LM() {
            a.J.listen('deleteActivity', (e) => {
                var { listData: t = [] } = this;
                var i = t || [];
                if (i.findIndex((t) => t.activityNo === e) > -1) {
                    var a = i.filter((t) => t.activityNo !== e);
                    this.s({
                        listData: a
                    });
                    if (this.useRecycleView && this.recycleCtx) {
                        this.recycleCtx.updateList(a);
                    }
                }
            });
        },
        LN(e) {
            if (void 0 === e) {
                e = false;
            }
            var that = this;
            return this.$baseRequest({
                url: '/api/ktt_rec/rec_feeds/query_homepage_show_tab_list',
                $c: true,
                $e: true,
                noRequestLog: true
            })
                .then(
                    (0, a._)(function (s) {
                        var r;
                        var o;
                        var { result: n } = s;
                        var c = Object.values(a.fM);
                        var h = ((0, a.k)(n, 'showTabList') || []).filter((e) => c.indexOf(e.tabCode) > -1);
                        var { cateInfoListMap: l, tab: d } = that;
                        var u = (null === (r = l[d]) || void 0 === r ? void 0 : r.active) || 0;
                        var p = false;
                        h.forEach((e) => {
                            var { subTabList: t, tabCode: s } = e;
                            p || (p = s === a.fM.DISCOVER);
                            if (t && t.length) {
                                var r = {
                                    active: t.map((e) => e.subTabCode)[0],
                                    list: t.map((e) =>
                                        i(
                                            i({}, e),
                                            {},
                                            {
                                                cateId: e.subTabCode,
                                                cateName: e.subTabLabel,
                                                activeTabStyle: e.activeTabStyle || 'color: #07c160;background: rgba(7, 193, 96, 0.12)'
                                            },
                                            w[e.subTabCode]
                                        )
                                    )
                                };
                                l[s] = r;
                            }
                        });
                        if (!e && h.some((e) => e.tabCode === that.tab)) {
                            l[d].active = u;
                            that.setDiffData({
                                showTabList: h,
                                hasDiscoverTab: p,
                                cateInfoListMap: i({}, l)
                            });
                            that._LO('refresh', that.tab, h);
                            return {
                                tabChanged: false
                            };
                        }
                        var v = {
                            showTabList: h,
                            hasDiscoverTab: p,
                            cateInfoListMap: i({}, l)
                        };
                        var f = that.Mg(h);
                        var m = ((0, a.k)(l, f + '.list') || []).some((e) => e.subTabCode === S);
                        if (f === a.fM.ALL && m) {
                            v.cateInfoListMap[f].active = S;
                        }
                        var g = (null === (o = v.cateInfoListMap[f]) || void 0 === o ? void 0 : o.active) || 0;
                        v.tab = f;
                        that.setDiffData(v);
                        that._handleTabChange(f);
                        that.L_(f, g);
                        that._LO(e ? 'reset' : 'refresh', f, h);
                        return {
                            tabChanged: f !== d || u !== g,
                            tab: f,
                            subTab: g
                        };
                    })
                )
                .catch(() => ({
                    tabChanged: false
                }));
        },
        _LO(e, t, i) {
            var s = {
                type: e,
                from: t
            };
            if (i && i.length) {
                Object.assign(s, {
                    showTabList: '_' + i.map((e) => e.tabCode).join('_') + '_'
                });
            }
            (0, a.K)({
                type: 'home_tab_pv',
                tags: s
            });
        },
        _handleTabChange(e) {
            var t;
            t = this._needJumpActivity ? (C.includes(e) ? '54' : '55') : C.includes(e) ? '1' : '50';
            this.i({
                _x_rec_universal_src: t,
                _x_sub_universal_src: this.LQ(e)
            });
            if (e === a.fM.DISCOVER) {
                this.hideFrequencyShow('showDiscoverNewV2');
            }
            if (e === a.fM.SUPPLYGOODSFEEDS) {
                this.hideFrequencyShow('supplyFeedsTips');
            }
        },
        LP() {
            var e;
            var { tab: t, cateInfoListMap: i } = this;
            return (null === (e = i[t]) || void 0 === e ? void 0 : e.active) || 0;
        },
        LQ(e) {
            var t;
            var { cateInfoListMap: i } = this;
            return (null === (t = i[e]) || void 0 === t ? void 0 : t.active) || 0;
        },
        LR(e) {
            var { cateInfoListMap: t } = this;
            return t[e] || {};
        },
        _LS(e) {
            this.resetStatusData();
            var t = {
                tab: e
            };
            this._handleTabChange(e);
            this._LT(t);
            if (this.af) {
                this.af();
            }
        },
        _LT: (0, a._)(function (e) {
            if (void 0 === e) {
                e = {};
            }
            var that = this;
            that.s(e);
            return (0, a.G)(
                (0, a.o)(
                    function () {
                        return (0, a.a8)(
                            that.LV().then((e) => {
                                that.LW(e);
                                (null == e ? void 0 : e.abort) ||
                                    that.s({
                                        isLoading: false,
                                        isInitDataFinished: true
                                    });
                            })
                        );
                    },
                    function (e) {
                        o(e) ||
                            that.s({
                                loadError: true
                            });
                    }
                )
            );
        }),
        handleTabSelect: (0, a._)(function (e) {
            var t;
            var that = this;
            var { tab: s } = e.detail;
            return (0, a.D)(function () {
                if (s && s !== that.tab) {
                    var { cateInfoListMap: e } = that;
                    var r = (null === (t = e[s]) || void 0 === t ? void 0 : t.active) || 0;
                    var o = e[s] ? e[s].list : [];
                    if (o && o.length > 0) {
                        e[s].active = o[0].cateId;
                        that.s({
                            cateInfoListMap: e,
                            scrollLeft: 0
                        });
                    }
                    return (0, a.f)(that._LS(s), function () {
                        that.handleTabScroll(s);
                        that.L_(s, r);
                        that.$click({
                            page_el_sn: a.bC.tabTrackMap[s]
                        });
                        that._LO('click', s);
                    });
                }
            });
        }),
        LU() {
            var { listData: e, isLoading: t, hasMore: i } = this;
            !e || 0 !== e.length || t || i || this.queryUserGuideEntranceInfo();
        },
        reloadData: (0, a._)(function () {
            var that = this;
            that.resetStatusData();
            return (0, a.f)(that.LN(false).catch(a.e), function () {
                return (0, a.n)(
                    (0, a.o)(
                        function () {
                            return (0, a.f)(that.LV(), function (t) {
                                that.LW(t);
                                (null == t ? void 0 : t.abort) || (that.LX(), a.aP.flagLoadSuccess(true));
                            });
                        },
                        function (t) {
                            o(t) ||
                                (that.s({
                                    loadError: true
                                }),
                                a.aP.flagLoadSuccess(false),
                                that.$error({
                                    e: t,
                                    msg: 'reloadData fail'
                                }));
                        }
                    ),
                    function () {
                        that.aA();
                    }
                );
            });
        }),
        fetchFirstScreenData: (0, a._)(function (e) {
            if (void 0 === e) {
                e = true;
            }
            var t;
            var i;
            var s;
            var that = this;
            that._overWriteGetFeedHomePageModel().reset();
            that.queryActivityBanner();
            return that.mainIndexStorageData
                ? (0, a.f)(
                      (function (e) {
                          var t = Array.from(e);
                          return Promise.all(
                              t.map((e) =>
                                  Promise.resolve(e).then(
                                      (e) => ({
                                          status: 'fulfilled',
                                          value: e
                                      }),
                                      (e) => ({
                                          status: 'rejected',
                                          reason: e
                                      })
                                  )
                              )
                          );
                      })([that.LV(), that.LN(e)]),
                      function (e) {
                          var [n, c] = e;
                          return 'fulfilled' === c.status && (null === (t = c.value) || void 0 === t ? void 0 : t.tabChanged)
                              ? (that.resetStatusData(),
                                (0, a.o)(
                                    function () {
                                        return (0, a.f)(that.LV(), function (e) {
                                            that.LW(e);
                                            (null == e ? void 0 : e.abort) || (a.aP.flagLoadSuccess(true), that.aA());
                                            return !(null == e ? void 0 : e.abort);
                                        });
                                    },
                                    function (e) {
                                        o(e) ||
                                            (that.s({
                                                loadError: true
                                            }),
                                            a.aP.flagLoadSuccess(false),
                                            that.$error({
                                                e: e,
                                                msg: 'feeds流的 fetchFirstScreenData fail'
                                            }),
                                            that.aA());
                                        return false;
                                    }
                                ))
                              : 'fulfilled' === n.status
                              ? (that.LW(n.value),
                                (null === (i = n.value) || void 0 === i ? void 0 : i.abort) || (a.aP.flagLoadSuccess(true), that.aA()),
                                !(null === (s = n.value) || void 0 === s ? void 0 : s.abort))
                              : (o(n.reason) ||
                                    (that.s({
                                        loadError: true
                                    }),
                                    a.aP.flagLoadSuccess(false),
                                    that.$error({
                                        e: n.reason,
                                        msg: 'feeds流的 fetchFirstScreenData fail'
                                    }),
                                    that.aA()),
                                false);
                      }
                  )
                : (0, a.f)(that.LN(e), function () {
                      return (0, a.o)(
                          function () {
                              return (0, a.f)(that.LV(), function (e) {
                                  that.LW(e);
                                  (null == e ? void 0 : e.abort) || (a.aP.flagLoadSuccess(true), that.aA());
                                  return !(null == e ? void 0 : e.abort);
                              });
                          },
                          function (e) {
                              o(e) ||
                                  (that.s({
                                      loadError: true
                                  }),
                                  a.aP.flagLoadSuccess(false),
                                  that.$error({
                                      e: e,
                                      msg: 'feeds流的 fetchFirstScreenData fail'
                                  }),
                                  that.aA());
                              return false;
                          }
                      );
                  });
        }),
        LV() {
            var e = {};
            this.staticData.performance.initFeedsCount++;
            if (this.back_activity_no) {
                e.back_activity_no = this.back_activity_no;
                this.back_activity_no = '';
            }
            if (this.$query.msg_specify_activity_no) {
                e.msg_specify_activity_no = this.$query.msg_specify_activity_no;
            }
            var { activityBanners: t, tab: i, oftenSoldSupplyOwnerUerNo: a, oftenBuyOwnerUserNo: s } = this;
            var r = this.LQ(i);
            var { initFeedsCount: o } = this.staticData.performance;
            Object.assign(e, {
                tab: i,
                sub_tab: r,
                often_sold_supply_owner_uer_no: a,
                often_buy_owner_user_no: s
            });
            this.$impr({
                page_el_sn: 7854242,
                extParams: {
                    init_feeds_count: o,
                    has_banner: !!t && t.length > 0,
                    custom_time: +new Date() - this.$performance.onLoadTime
                }
            });
            return this.L1(e).then((e) => {
                var t;
                var i;
                var a;
                var s;
                var r;
                var o;
                if (
                    null ===
                        (a = null === (i = null === (t = this._overWriteGetFeedHomePageModel()) || void 0 === t ? void 0 : t.requestConfig) || void 0 === i ? void 0 : i.data) ||
                    void 0 === a
                        ? void 0
                        : a.back_activity_no
                ) {
                    null ===
                        (o = null === (r = null === (s = this._overWriteGetFeedHomePageModel()) || void 0 === s ? void 0 : s.requestConfig) || void 0 === r ? void 0 : r.data) ||
                        void 0 === o ||
                        delete o.back_activity_no;
                }
                return e;
            });
        },
        LW(e) {
            var { abort: t, list: i, hasMore: a } = e;
            if (!t) {
                this.feedsDealWithPublicPraise(i);
                this.checkShowSearch(i);
                var s = i.length > 30;
                this.s(
                    {
                        listData: i,
                        hasMore: a,
                        loadError: false,
                        useRecycleView: s
                    },
                    () => {
                        s ? this._LG(i, a) : this.recycleCtx && (this.recycleCtx = null);
                    }
                );
                var { activityBanners: r } = this;
                var { initFeedsCount: o } = this.staticData.performance;
                this.$impr({
                    page_el_sn: 7854241,
                    extParams: {
                        init_feeds_count: o,
                        has_banner: !!r && r.length > 0,
                        custom_time: +new Date() - this.$performance.onLoadTime
                    }
                });
            }
        },
        checkShowSearch(e) {
            if (void 0 === e) {
                e = [];
            }
            if (e && e.length >= 5) {
                this.s({
                    showSearchBar: true
                });
            }
        },
        LX() {
            this.s(
                {
                    isLoading: false,
                    isInitDataFinished: true,
                    prepareCompAfterFeeds: true,
                    showSkeletonImg: false
                },
                () => {
                    this.Mf();
                }
            );
        },
        LY() {
            this.$nextTick(() => {
                var e;
                var t;
                this.L2();
                this.L6();
                null === (e = this.zpSelectComponent('#searchHeader')) || void 0 === e || e.refreshSearchWord();
                this.initSubscribePopupCntPerDay();
                this.uploadSourceMd5();
                this.checkFrequencyShow();
                this.LU();
                null === (t = this.updateStoreRedPoint) || void 0 === t || t.call(this);
                this.checkIsJump()
                    ? this.$addNextShowCallback(() => {
                          this.aC('facePopup');
                      })
                    : this.aC('facePopup');
                (0, a.hL)({
                    cpAutoEmit: {
                        indexFeedsSupportCardAb: a.hM.indexFeedsSupportCardAb
                    }
                });
            });
        },
        _LZ(e) {
            this.ci(e);
            if (this.useRecycleView && this.recycleCtx) {
                var { listName: t = '', collectionActivityNo: i } = (0, a.g)(e);
                var s = ((0, a.k)(this, t) || []).findIndex((e) => e.activityNo === i);
                if (s >= 0) {
                    this.recycleCtx.setDirtyByIndex(s);
                }
            }
        },
        handleReloadList() {
            uni.startPullDownRefresh();
        },
        L0() {
            this.isLoading ||
                this.loadMoreListData()
                    .then(() => {
                        if (this.useRecycleView && this.recycleCtx) {
                            var { listData: e = [] } = this;
                            this.recycleCtx.updateList(e);
                        }
                    })
                    .catch(a.e);
        },
        L1(e) {
            return this._overWriteGetFeedHomePageModel()
                .reset()
                .updateRequestParams({
                    data: e
                })
                .getNextPage();
        },
        scrollToTop() {
            uni.pageScrollTo({
                scrollTop: 0
            });
        },
        g1: (0, a.bV)(function (e) {
            if (e >= 1800 !== this.showScrollToTop) {
                this.s({
                    showScrollToTop: e >= 1800
                });
            }
        }, 100),
        L2: (0, a._)(function () {
            var that = this;
            if (!that.commonTipsQueried) {
                return (0, a.f)(
                    (0, a.b)(
                        i(
                            i({}, a.gJ),
                            {},
                            {
                                data: {
                                    page_id: that.pageProperties.page_sn + ''
                                }
                            }
                        )
                    ).catch(a.e),
                    function (t) {
                        that.commonTipsQueried = true;
                        var a = {};
                        ((t && t.tipsVos) || []).forEach((t) => {
                            if (3 === t.tipsType) {
                                that.s(
                                    {
                                        showCommonTips: true
                                    },
                                    () => {
                                        that.timeTips = setTimeout(() => {
                                            that.s({
                                                showCommonTips: false
                                            });
                                            if (that.timeTips) {
                                                clearTimeout(that.timeTips);
                                            }
                                        }, 5000);
                                    }
                                );
                            }
                        });
                        if ('{}' !== JSON.stringify(a)) {
                            that.s(i({}, a));
                        }
                    }
                );
            }
        }),
        onPageScroll(e) {
            var { scrollTop: t } = e;
            this.L4(t);
            this.g1(t);
            this.L5();
            this.az('scroll');
            var { showMakeMoneyIndexPendant: i } = this;
            if (i) {
                this.hideSide ||
                    this.s({
                        hideSide: true
                    });
                if (this.scrollTimer) {
                    clearTimeout(this.scrollTimer);
                }
                this.scrollTimer = setTimeout(() => {
                    this.s({
                        hideSide: false
                    });
                }, 2000);
            }
        },
        L3() {
            var e;
            var { cateInfoListMap: t, tab: i } = this;
            return (null === (e = t[i]) || void 0 === e ? void 0 : e.list) || [];
        },
        L4(e) {
            var t;
            var i;
            var { showTabList: a = [], pageContentBgClass: s } = this;
            var r = this.L3() || [];
            if ((a.length > 1 || r.length) && e > Math.max(b, 812) && !s) {
                this.Ma();
                null === (i = null === (t = this.zpSelectComponent('#tabBar')) || void 0 === t ? void 0 : t.zpSelectComponent('#tab-observer')) ||
                    void 0 === i ||
                    i.retachObserver();
                this.$info({
                    msg: 'tab_sticky_reset',
                    data: {
                        showTabList: a,
                        cateInfoList: r,
                        scrollTop: e
                    }
                });
            }
        },
        L5() {
            if (this.showCommonTips) {
                this.s({
                    showCommonTips: false
                });
                if (this.timeTips) {
                    clearTimeout(this.timeTips);
                }
            }
        },
        L6() {
            Promise.all([this.$baseRequest(i({}, c)).catch(a.e)]).then((e) => {
                var [t] = e;
                var i = {};
                if (t && t.result) {
                    var { showModule: a, commName: s, previewImg: r } = t.result || {};
                    Object.assign(i, {
                        recRecCommunityInfo: {
                            showModule: a,
                            commName: s,
                            previewImg: (r || []).concat(['', '', '', '']).slice(0, 4)
                        }
                    });
                }
                this.s(i);
            });
        },
        uploadSourceMd5() {
            if (this.$query.source_md5 && this.$query.push_scene) {
                this.$baseRequest(
                    i(
                        i({}, n),
                        {},
                        {
                            data: {
                                sourceMd5: this.$query.source_md5,
                                scene: this.$query.push_scene
                            }
                        }
                    )
                ).catch(a.e);
            }
        },
        onShareAppMessage(e) {
            return this.co(e);
        },
        handleTabScroll: (0, a._)(function (e) {
            var that = this;
            var i = that.zpSelectComponent('#tabBar');
            return (0, a.f)(
                (0, a.eW)({
                    $this: i || that,
                    selector: '.switch-tab',
                    field: 'top'
                }),
                function (s) {
                    var r = s - that.kttHeader.navBarHeight;
                    return (0, a.D)(function () {
                        if (r <= 0) {
                            return (0, a.f)(
                                (0, a.eW)({
                                    $this: i || that,
                                    selector: '.switch-tab',
                                    field: 'height'
                                }),
                                function (i) {
                                    var s = 1 - i - (1 === e ? (0, a.I)(80) : 0);
                                    (0, a.gi)(that, '#page-content-list', {
                                        skipNavBar: true,
                                        offsetTop: s,
                                        duration: 0
                                    });
                                }
                            );
                        }
                    });
                }
            );
        }),
        _overWriteHandleBlackGroup: (0, a._)(function (e) {
            var that = this;
            var { ownerUserNo: i, index: s } = (0, a.g)(e);
            return (0, a.f)(that.checkFrequencyShow('notBrowseGroup'), function () {
                var { notBrowseGroup: { show: e = false } = {} } = that.freqShowStore || {};
                e
                    ? that
                          .$showModal({
                              id: 'blackGroupEarlyDialog',
                              title: '确定不看TA的团了吗？',
                              cancelText: '我再想想',
                              confirmText: '确认不看'
                          })
                          .then((e) => {
                              var { confirm: a } = e;
                              that.hideFrequencyShow('notBrowseGroup');
                              if (a) {
                                  that._ao(i, 1, s);
                              }
                          })
                    : that
                          .$showModal({
                              title: '确定不看TA的团了吗？',
                              content: '点击确认后，TA的团将不在列表出现；',
                              cancelText: '我再想想',
                              confirmText: '确认不看'
                          })
                          .then((e) => {
                              var { confirm: a } = e;
                              if (a) {
                                  that._ao(i, 1, s);
                              }
                          });
            });
        }),
        L7() {
            var e = (t) => {
                a.J.cancel(t);
                a.J.listenOnce(t, () => {
                    this.$addNextShowCallback(() => {
                        this.reloadData().catch(a.e);
                        e(t);
                    });
                });
            };
            [305, 306].forEach((t) => {
                e(t);
            });
        },
        L8(e) {
            var { cateId: t } = e.detail;
            var { tab: i } = this;
            this.$impr({
                page_el_sn: 7355449,
                extParams: {
                    tab_id: i,
                    cate_id: t
                }
            });
        },
        L9(e) {
            var { cateId: i } = e.detail;
            var { tab: a } = this;
            if (i !== this.LP()) {
                var s = {};
                if (0 !== i && 5 != i) {
                    s.oftenSoldSupplyOwnerUerNo = '';
                }
                (0 === a && 112 === i) || (s.oftenBuyOwnerUserNo = '');
                if (Object.keys(s).length) {
                    this.s(s);
                }
                this.$click({
                    page_el_sn: 7355449,
                    extParams: {
                        cate_id: i,
                        tab_id: a
                    }
                });
                this.i({
                    _x_sub_universal_src: i
                });
                this.resetStatusData();
                this._LT(t({}, 'cateInfoListMap.' + a + '.active', i));
                this.handleTabScroll(a);
                this.L_(a, i);
            }
        },
        L_(e, t) {
            if (e === a.fM.HELPSELL && 4 === t) {
                this.cc();
            }
        },
        Ma() {
            this.s({
                pageContentBgClass: 'sticky-bar',
                hsTabsStickied: true
            });
        },
        Mb() {
            this.s({
                pageContentBgClass: '',
                hsTabsStickied: false
            });
        },
        Mc() {
            this.$impr({
                page_el_sn: a.bC.tabBarBlock
            });
        },
        Md() {
            this.checkFrequencyShow('showDiscoverNewV2');
        },
        Me() {
            this.checkFrequencyShow('supplyFeedsTips');
        },
        hideSkeletonImg() {
            this.s({
                showSkeletonImg: false
            });
        },
        Mf() {
            var e = this.zpSelectComponent('#searchHeader');
            var t = e ? e.getCacheData() : {};
            this._as('115', ['activityBanners', 'isBannerInHeader', 'recRecCommunityInfo', 'showTabList', 'cateInfoListMap'], {
                _lastAllTime: this.tab === a.fM.ALL ? (0, a.fE)() : 0,
                searchHeaderCache: t
            });
        },
        getLocalCacheData() {
            var t = this._at('115');
            if (t) {
                var { renderCache: o, searchHeaderCache: n } = t;
                var { showTabList: c, cateInfoListMap: h = {} } = o;
                var l = e(o, s);
                this.mainIndexStorageData = t;
                var d = this.Mg(c);
                var u = Array.isArray(c)
                    ? {
                          showTabList: c.map((t) => {
                              var { tabHint: i } = t;
                              var a = e(t, r);
                              return i ? a : t;
                          })
                      }
                    : {};
                var { list: p } = (0, a.k)(h || {}, '' + d) || {};
                if (null == p ? void 0 : p.length) {
                    h[d].active = (0, a.k)(p, '0.subTabCode');
                    var v = p.some((e) => e.subTabCode === S);
                    if (d === a.fM.ALL && v) {
                        h[d].active = S;
                    }
                }
                this.setDiffData(
                    i(
                        i(
                            i(
                                {
                                    loginFail: this._pendingLoginFail
                                },
                                l
                            ),
                            u
                        ),
                        {},
                        {
                            cateInfoListMap: h,
                            tab: d
                        }
                    )
                );
                if (n) {
                    var f = this.zpSelectComponent('#searchHeader');
                    null == f || f.restoreCacheData(n);
                }
            } else {
                this.s({
                    loginFail: this._pendingLoginFail
                });
            }
        },
        Mg(e) {
            var t = (e || []).some((e) => e.tabCode === a.fM.ALL);
            var i = (e || []).find((e) => e.defaultSwitchTo);
            var s = (null == i ? void 0 : i.tabCode) || a.fM.ALL;
            if (t && s === a.fM.HELPSELL && this.mainIndexStorageData) {
                var { _lastAllTime: r } = this.mainIndexStorageData;
                if (r && r >= (0, a.fE)() && r <= (0, a.gD)()) {
                    s = a.fM.ALL;
                }
            }
            return s;
        },
        handleHeaderShowChange(e) {
            var { show: t } = (0, a.g)(e);
            this.s({
                headerShown: t
            });
        },
        Mh() {
            var { freqShowStore: e } = this;
            e.makeMoneyIndexPendant ||
                this.$baseRequest({
                    url: '/api/ktt_gateway/ktt_marketing/bind/entry_auth',
                    $c: true,
                    $s: true,
                    $e: true
                })
                    .then((e) => {
                        var { hasStarted: t } = e.result || {};
                        var i = 1 === Number(t);
                        if (i) {
                            this.$impr({
                                page_el_sn: 9027988
                            });
                        }
                        this.s({
                            showMakeMoneyIndexPendant: i
                        });
                    })
                    .catch(a.e);
        },
        Mi() {
            this.$click({
                page_el_sn: 9027988
            });
            (0, a.O)({
                url: a.L.inviteToMakeMoneyV3
            });
        },
        Mj() {
            this.s({
                showMakeMoneyIndexPendant: false
            });
            this.hideFrequencyShow('makeMoneyIndexPendant');
        },
        navToRecommendedLeader(e) {
            var { log: t } = (0, a.g)(e);
            (0, a.O)({
                url: a.L.recommendedGroupLeader
            });
            this.$click({
                page_el_sn: t
            });
            this.$addNextShowCallback(() => {
                this.reloadData().catch(a.e);
            });
        },
        Mk(e) {
            var { store: t = {} } = getApp();
            var {
                biz: { lockSubStatusVal: s }
            } = t.getState && t.getState();
            var { ownerUserNo: r, isFollow: o, ownerNickName: n } = (0, a.g)(e);
            if (o) {
                this.$baseRequest({
                    url: '/api/ktt_group/platform_subsidy/v2/subscribe_coupon/receive',
                    $c: true,
                    $e: true,
                    data: {
                        user_no: r,
                        select_always: s !== a.gE
                    }
                })
                    .then((e) => {
                        var { receiveResult: t, couponInfoV2: a } = (null == e ? void 0 : e.result) || {};
                        if (t) {
                            this.s({
                                couponInfoV2: i(
                                    i({}, a),
                                    {},
                                    {
                                        ownerNickName: n,
                                        ownerUserNo: r
                                    }
                                ),
                                showOpenPacket: true
                            });
                        }
                    })
                    .catch(a.e);
            }
        },
        sv() {
            this.s({
                showOpenPacket: false
            });
        },
        Ml() {
            this.sv();
            var { couponInfoV2: e } = this;
            (0, a.O)({
                url: a.L.captain,
                params: {
                    user_no: e.ownerUserNo
                }
            });
        },
        Mm() {
            this.$click({
                page_el_sn: 9706135
            });
            (0, a.O)({
                url: a.L.couponReceive
            });
        },
        clickTopingItem(e) {
            var { userNo: t } = (0, a.g)(e);
            this._LT({
                oftenSoldSupplyOwnerUerNo: t
            });
        },
        clickOftenItem(e) {
            var { userNo: t } = (0, a.g)(e);
            this._LT({
                oftenBuyOwnerUserNo: t
            });
        },
        goToCreate() {
            (0, a.O)({
                url: a.L.createGroup
            });
        },
        goToNewcomerStrategy() {
            this.$click({
                page_el_sn: 9957359
            });
            (0, a.O)({
                url: a.L.newcomerStrategyNewVersion
            });
        }
    }
});
</script>
<style></style>
