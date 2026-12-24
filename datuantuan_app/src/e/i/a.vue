<template>
    <view>
        <template name="mention-order-confirm-tips">
            <swiper-item @touchmove.stop.prevent="empty">
                <v class="t-">
                    <v class="dd ua">订单收货率较低, 团员提货时请扫码核销</v>
                    <v @tap.native.stop.prevent="nE" class="kg">核销码</v>
                </v>
            </swiper-item>
        </template>
        <template name="order-confirm-tips">
            <swiper-item @touchmove.stop.prevent="empty">
                <v class="t-">
                    <v class="dd">建议生成核销码后引导团员扫码核销</v>
                    <v @tap.native.stop.prevent="nE" class="btn">核销码</v>
                </v>
            </swiper-item>
        </template>
        <template name="push-receive-tips">
            <swiper-item @touchmove.stop.prevent="empty">
                <e useNew :log="trackingData.pushReceiveBtn" observerClass="t-">
                    <v class="dd">已发货/提货的订单可提醒团员确认收货</v>
                    <v class="right">
                        <button @tap.stop.prevent="nA" class="btn">发送邀请</button>
                        <v @tap.native="nD($event, { name: 'push-receive-tips' })" class="l5" data-name="push-receive-tips" v-if="showClose">
                            <v class="g0"></v>
                        </v>
                    </v>
                </e>
            </swiper-item>
        </template>
        <template name="pc-tips">
            <swiper-item @touchmove.stop.prevent="empty">
                <v class="t-">
                    <v class="dd">跨团导出订单，请前往快团团电脑端操作</v>
                    <v class="right">
                        <v @tap.native.stop.prevent="handleCopyPcLink" class="btn">复制网址</v>
                        <v @tap.native="nD($event, { name: 'pc-tips' })" class="l5" data-name="pc-tips" v-if="showClose">
                            <v class="g0"></v>
                        </v>
                    </v>
                </v>
            </swiper-item>
        </template>
        <template name="acg-uppay">
            <swiper-item @touchmove.stop.prevent="empty">
                <v class="t-">
                    <v class="dd ua">仅展示拼谷团购的未支付订单</v>
                </v>
            </swiper-item>
        </template>
        <template name="ship-tips">
            <swiper-item @touchmove.stop.prevent="empty">
                <v class="t-">
                    <v class="dd">添加物流信息，订单发货状态一目了然</v>
                    <v @tap.native.stop.prevent="nx" class="btn">如何发货</v>
                </v>
            </swiper-item>
        </template>
        <v class="t2">
            <b5
                @destroy="nC($event, { timeKey: 'skeletonDestroyTime' })"
                @hide="hideSkeletonImg($event, { timeKey: 'skeletonDestroyTime' })"
                data-time-key="skeletonDestroyTime"
                :firstLoaded="firstLoaded"
                v-if="showSkeletonImg"
            ></b5>
        </v>
        <v class="t3" id="header-block" :style="headerBlockFixed ? 'position:fixed;top:' + kttHeader.navBarHeight + topTipsHeight + 'px;' : ''">
            <v class="t7">
                <by @onSearch="handleSearch" inputClass="search-input" searchClass="t8" :searchValue="searchValue">
                    <div @tap.native="nG" class="t9">
                        <b4 pureText :dot="afterSalesTotalCount > 0">售后</b4>
                        <v class="ev"></v>
                    </div>
                </by>
            </v>
            <block v-if="firstLoaded">
                <bz @onTabChange="handleTabChange" :currentTab="currentTab" :orderTabNumMap="orderTabNumMap"></bz>
                <b1
                    @handleRemarkFilterChange="handleRemarkFilterChange"
                    @showActivityPanel="showActivityPanel"
                    @showTimePanel="showTimePanel"
                    :changeActivityPanelVisible="changeActivityPanelVisible"
                    :changeTimePanelVisible="changeTimePanelVisible"
                    :endDateStr="endDateStr"
                    :selectActivity="selectActivity"
                    :selectedRemarkFilter="selectedRemarkFilter"
                    :startDateStr="startDateStr"
                    :timeLabel="timeLabel"
                ></b1>
                <swiper
                    autoplay
                    circular
                    vertical
                    class="t_"
                    :duration="500"
                    :interval="5000"
                    v-if="util.tipList(currentTab, showPushReceiveTip, showOrderConfirmTip, ORDER_TAB_MAP, noTips, closedTips, hasFulfillNannerTip).length"
                >
                    <!-- template没有找到这个wxml，已注释 -->
                    <!-- <template :is="item.name" :data="{trackingData:trackingData,showClose:item.showClose}" v-for="(item,index) in (util.tipList(currentTab,showPushReceiveTip,showOrderConfirmTip,ORDER_TAB_MAP,noTips,closedTips,hasFulfillNannerTip))" :key="index"></template> -->
                </swiper>
            </block>
        </v>
        <v class="t4" :style="'height: ' + headerBlockHeight + 'px'" v-if="headerBlockFixed">
            <v :class="'t5 ' + (pullDownLoadingVisible ? '' : 't6')" v-if="!changeTimePanelVisible">
                <v class="ly"></v>
                <v class="ly"></v>
                <v class="ly"></v>
            </v>
        </v>
        <e @onImpr="nC($event, { timeKey: 'firstLoadedImprTime' })" data-time-key="firstLoadedImprTime" v-if="firstLoaded"></e>
        <v class="ub" v-if="firstLoaded && orderIdList.length">
            <s
                @loadMore="loadMoreOrderList"
                :hasMore="hasMore"
                :loadMoreError="loadMoreError"
                :loading="isFetching"
                :noMoreText="orderIdList.length > 0 ? '没有更多了' : ''"
                :rootMargin="1000"
            >
                <b2
                    @updateListItem="updateListItem"
                    @updateListItemWithData="updateListItemWithData"
                    :ignoreEmoji="$gray.orderListIgnoreEmoji"
                    :index="index"
                    :item="orderMap[item]"
                    itemWrapClass="item-wrap"
                    :trackingInfo="trackingData"
                    v-for="(item, index) in orderIdList"
                    :key="index"
                ></b2>
            </s>
        </v>
        <v
            class="tt"
            :style="'height: calc(100vh - ' + (kttHeader.navBarHeight + topTipsHeight) + 'px - ' + headerBlockHeight + 'px)'"
            v-if="firstLoaded && !hasMore && !orderIdList.length"
        >
            <bw hintText="暂无相关订单~" type="order"></bw>
        </v>
        <b3
            @changeTime="handleChangeTime($event, { tagId: 'change-time-panel' })"
            @close="e8($event, { tagId: 'change-time-panel' })"
            id="change-time-panel"
            :show="changeTimePanelVisible"
        ></b3>
        <bx
            @changeActivity="handleChangeActivity($event, { tagId: 'activitySelectPanel' })"
            @close="closeActivityPanel($event, { tagId: 'activitySelectPanel' })"
            id="activitySelectPanel"
            :selectActivity="selectActivity"
            :show="changeActivityPanelVisible"
            :showLocalLifeServerOption="showLocalLifeServerOption"
            :trackingData="trackingData.selectActivityPanel || null"
            v-if="selectActivityInited"
        ></bx>
        <b0 visible @end="ny" :imgList="shipGuideImgList" v-if="shipGuideVisible"></b0>
        <b6
            @close="nB"
            :pushHelpSellShareInfo="pushReceiveSharePanel.pushHelpSellShareInfo"
            :pushReceiveShareInfo="pushReceiveSharePanel.pushReceiveShareInfo"
            :show="pushReceiveSharePanel.show"
        ></b6>
        <b7 @close="nE" :showTipDialog="showTipDialog" v-if="orderConfirmDialogVisible"></b7>
    </view>
</template>

<script>
import bw from '../b4/f/c';
import __wtu_imp_s from '../b4/h/b';
import bx from '../../mainAsy/a/b0';
import by from '../x/a/j/a';
import bz from './f/a';
import b0 from '../bo/a';
import __wtu_imp_e from '../b1/b';
import b1 from './d/a';
import b2 from './e/a';
import b3 from './b/c';
import b4 from '../p/a';
import b5 from './h/a';
import b6 from './g/a';
import b7 from '../ct/a';
import __wtu_imp_a from '../bv/e';
var e = require('../../@babel/runtime/a');
var t = require('../../@babel/runtime/y');
var i = require('../../@babel/runtime/w');
var a = require('../../c');
var r = ['sortOrder'];
(0, a.p)({
    b: [a.cC, a.Z, a.cD, a.x],
    p: {
        query: [3, {}],
        trackingData: [3, {}],
        noTips: [
            2,
            false,
            function () {
                if (this.firstLoaded) {
                    this.ns();
                }
            }
        ],
        topTipsHeight: [1, 0]
    },
    pageNumber: 1,
    listHelper: null,
    logData: {
        pageId: '',
        pageName: '',
        onLoadTime: 0,
        attachedTime: 0,
        firstLoadedTime: 0,
        firstLoadedImprTime: 0,
        skeletonDestroyTime: 0
    },
    d: {
        DISPLAY_TYPE: a.bG,
        ORDER_TAB_MAP: a.cE,
        headerBlockFixed: false,
        headerBlockHeight: 0,
        pullDownLoadingVisible: true,
        currentTab: a.cF[0],
        searchValue: '',
        keywordType: a.cG.ALL,
        selectActivityInited: false,
        selectActivity: {},
        showLocalLifeServerOption: false,
        changeActivityPanelVisible: false,
        firstLoaded: false,
        isFetching: false,
        orderMap: {},
        orderIdList: [],
        shipGuideImgList: a.cH,
        shipGuideVisible: false,
        showPushReceiveTip: false,
        pushReceiveSharePanel: {
            show: false,
            pushTicket: '',
            pushReceiveShareInfo: null,
            pushHelpSellShareInfo: null
        },
        showRemarkPopover: false,
        selectedRemarkFilter: a.cI[0],
        REMARK_FILTER_LIST: a.cI,
        showSkeletonImg: true,
        $gray: {
            orderListIgnoreEmoji: false
        },
        closedTips: [],
        orderConfirmDialogVisible: false,
        afterSalesTotalCount: 0,
        orderTabNumMap: {},
        showOrderConfirmTip: false,
        hasFulfillNannerTip: false,
        showMentionTipQrcode: false
    },
    showActivityPanelLock: false,
    lifetimes: {
        ready() {
            var { tab: e } = this.query;
            this.nu();
            if (1 === parseInt(e, 10)) {
                this.forwardAfterSaleList();
            }
            this.initData();
            this.nF();
            this.getCloudStorageData();
        },
        detached() {
            this.listHelper = null;
            this.nv();
        }
    },
    m: {
        onPullDownRefresh: (0, a._)(function () {
            var that = this;
            return (0, a.f)(that.reloadOrderList(), function () {
                that.nH();
            });
        }),
        onPageScroll(e) {
            var t;
            var { scrollTop: i } = e;
            if (null === (t = this.$appData) || void 0 === t ? void 0 : t.isIOS) {
                var a = i <= 1;
                if (a !== this.headerBlockFixed && this.headerBlockHeight) {
                    this.s({
                        headerBlockFixed: a
                    });
                }
            }
        },
        initData: (0, a._)(function () {
            var e;
            var t;
            var that = this;
            return (0, a.f)(Promise.all([that.initTab(), that.nq(), null === (e = that.e5) || void 0 === e ? void 0 : e.call(that)]).catch(a.e), function (e) {
                var [, , a] = e || [];
                that.reloadOrderList();
                that.nz();
                if (a) {
                    null === (t = that.e6) || void 0 === t || t.call(that, a, () => that.reloadOrderList());
                }
                that.nH();
            });
        }),
        initTab() {
            var { ship_tab: e } = this.query;
            var t = parseInt(e, 10);
            if (!Number.isNaN(t)) {
                var i = ((e, t) =>
                    a.cF
                        .reduce((e, t) => {
                            var i;
                            return (null === (i = t.subTabList) || void 0 === i ? void 0 : i.length) ? e.concat(t.subTabList) : e;
                        }, [])
                        .find((t) => t.fetchParams.shippingAggregateStatus === e) || null)(t);
                if (i) {
                    this.s({
                        currentTab: i
                    });
                }
            }
        },
        nq: (0, a._)(function () {
            var that = this;
            var { local_life_server_to_b: t } = that.query;
            var r = (0, a._)(function () {
                return (0, a.f)(that.$baseRequest(i({}, a.cW)).catch(a.e), function (i) {
                    var r = false;
                    if ((null == i ? void 0 : i.result) && [0, 1, 2].indexOf(i.result.userType) > -1) {
                        r = true;
                    }
                    that.s({
                        selectActivityInited: true,
                        showLocalLifeServerOption: r,
                        selectActivity: t && r ? a.cJ : a.cU
                    });
                });
            });
            return (0, a.D)(function () {
                if (t) {
                    return (0, a.cV)(r);
                }
                that.s({
                    selectActivity: a.cU
                });
                r();
            });
        }),
        getListHelper(e) {
            if (void 0 === e) {
                e = false;
            }
            (this.listHelper && !e) ||
                (this.listHelper = new a.ap({
                    uniqueKey: 'parentOrderSn'
                }));
            return this.listHelper;
        },
        getListParams() {
            var e;
            var { currentTab: s, selectActivity: n, searchValue: o, keywordType: l, selectedRemarkFilter: d } = this;
            var c = s.fetchParams || {};
            var { sortOrder: h } = c;
            var u = t(c, r);
            return i(
                i(i(i(i({}, n.id === a.cJ.id ? u : s.fetchParams || {}), n.fetchParams), d.fetchParams), null === (e = this.e7) || void 0 === e ? void 0 : e.call(this)),
                {},
                {
                    keyWord: o,
                    keywordType: l,
                    displayMode: 0
                }
            );
        },
        reloadOrderList: (0, a._)(function (e, t) {
            if (void 0 === e) {
                e = false;
            }
            if (void 0 === t) {
                t = false;
            }
            if (t) {
                a.w.pageScrollTo({
                    scrollTop: 0
                });
            }
            this.pageNumber = 1;
            return (0, a.a8)(
                this.loadMoreOrderList({
                    showLoading: e
                })
            );
        }),
        loadMoreOrderList: (0, a._)(function (e) {
            var { showLoading: t = false } = e;
            var that = this;
            var { selectActivity: s, firstLoaded: n, orderTabNumMap: o, currentTab: l } = that;
            var d = 1 === that.pageNumber;
            var c = !n;
            if (d || !that.isFetching) {
                that.s({
                    isFetching: true,
                    loadMoreError: false
                });
                if (t) {
                    that.$showLoading();
                }
                return (0, a.f)(
                    that
                        .$baseRequest(
                            i(
                                i({}, s.id === a.cJ.id ? a.cN : a.cO),
                                {},
                                {
                                    data: i(
                                        i({}, that.getListParams()),
                                        {},
                                        {
                                            pageNumber: that.pageNumber,
                                            pageSize: 10
                                        }
                                    )
                                }
                            )
                        )
                        .catch(a.e),
                    function (e) {
                        if (!e) {
                            if (t) {
                                that.$hideLoading();
                            }
                            return that.s(
                                {
                                    firstLoaded: true,
                                    isFetching: false,
                                    hasMore: false,
                                    loadMoreError: true
                                },
                                () => {
                                    if (c) {
                                        that.nr();
                                    }
                                }
                            );
                        }
                        if (t) {
                            that.$hideLoading();
                        }
                        that.pageNumber++;
                        var s = (0, a.k)(e, 'result.list') || [];
                        var n = (0, a.k)(e, 'result.hasNext');
                        var h = (0, a.k)(e, 'result.total');
                        var u = that.getListHelper(d).formatListData(s.map(a.cM));
                        var p = (d && u.length > 3 ? [u.slice(0, 3), u.slice(3)] : [u]).map((e) => ({
                            idList: e.map((e) => e.parentOrderSn),
                            orderMapData: e.reduce((e, t) => ((e['orderMap.' + t.parentOrderSn] = t), e), {})
                        }));
                        if (d && l.shippingId) {
                            o[l.shippingId] = h;
                        }
                        that.s(
                            i(
                                i(
                                    {
                                        firstLoaded: true,
                                        isFetching: false,
                                        hasMore: n || s.length > 0,
                                        orderIdList: (d ? [] : that.orderIdList).concat(p[0].idList)
                                    },
                                    p[0].orderMapData
                                ),
                                {},
                                {
                                    orderTabNumMap: o
                                }
                            ),
                            () => {
                                if (c) {
                                    that.nr();
                                }
                                if (p.length > 1) {
                                    that.s(
                                        i(
                                            {
                                                orderIdList: that.orderIdList.concat(p[1].idList)
                                            },
                                            p[1].orderMapData
                                        )
                                    );
                                }
                            }
                        );
                    }
                );
            }
        }),
        nr() {
            var e;
            var t;
            if (null === (e = this.trackingData) || void 0 === e ? void 0 : e.tabBar) {
                this.$impr({
                    page_el_sn: null === (t = this.trackingData) || void 0 === t ? void 0 : t.tabBar
                });
            }
            this.logData = Object.assign(this.logData || {}, {
                firstLoadedTime: Date.now()
            });
            this.nt();
            this.ns();
        },
        ns() {
            return new Promise((e) => {
                var t = uni.createSelectorQuery().in(this);
                t.select('#header-block').boundingClientRect();
                t.selectViewport().scrollOffset();
                t.exec((t) => {
                    var i;
                    var a;
                    var r;
                    var s;
                    if (null === (i = null == t ? void 0 : t[0]) || void 0 === i ? void 0 : i.height) {
                        var n = null === (a = null == t ? void 0 : t[0]) || void 0 === a ? void 0 : a.height;
                        var o =
                            (null === (r = this.$appData) || void 0 === r ? void 0 : r.isIOS) &&
                            (null === (s = null == t ? void 0 : t[1]) || void 0 === s ? void 0 : s.scrollTop) <= 0;
                        (n === this.headerBlockHeight && o === this.headerBlockFixed) ||
                            this.s({
                                headerBlockHeight: n,
                                headerBlockFixed: o
                            });
                    }
                    e({});
                });
            });
        },
        nt: (0, a._)(function () {
            var that = this;
            return (0, a.f)((0, a.cP)(2000), function () {
                if (that.showSkeletonImg) {
                    that.hideSkeletonImg();
                }
            });
        }),
        nu() {
            var e;
            var t;
            var i;
            this.logData = Object.assign(this.logData || {}, {
                pageId: this.$getPageId() || '',
                pageName: (null === (t = null === (e = this.$currentPage) || void 0 === e ? void 0 : e.pageProperties) || void 0 === t ? void 0 : t.page_name) || '',
                onLoadTime: (null === (i = this.$currentPage) || void 0 === i ? void 0 : i.$performance.onLoadTime) || 0,
                attachedTime: Date.now()
            });
        },
        nv() {
            var { pageId: e, pageName: t, onLoadTime: i, attachedTime: r, firstLoadedTime: s, firstLoadedImprTime: n, skeletonDestroyTime: o } = this.logData || {};
            var l = !!e && a.w.getStorageSync('126') !== e;
            if (l) {
                a.w.setStorageSync('126', e);
            }
            (0, a.K)({
                type: 'order_first_screen',
                tags: {
                    orderRole: 'b',
                    orderPageName: t,
                    withPageFirstScreenData: l
                },
                longFields: Object.assign(
                    {
                        componentFirstScreenDuration: s - r,
                        componentFirstLoadedImprTime: n - r,
                        componentDestroyTime: Date.now() - r
                    },
                    !this.showSkeletonImg && o
                        ? {
                              componentSkeletonDestroyTime: o - r
                          }
                        : {},
                    l
                        ? {
                              pageFirstScreenDuration: s - i
                          }
                        : {}
                )
            });
        },
        changeTabToShip() {
            this.handleTabChange({
                detail: {
                    isFirstTab: true,
                    tab: a.cK
                }
            });
        },
        handleTabChange(e) {
            var that = this;
            var { tab: i, isFirstTab: r } = e.detail;
            var { showMentionTipQrcode: s, hasFulfillNannerTip: n } = this;
            var o = n && s && i.id === a.cE.MENTION && i.subId === a.cE.TO_PICK;
            var l = {
                currentTab: i,
                pullDownLoadingVisible: false
            };
            if (o) {
                this.nI();
                Object.assign(l, {
                    orderConfirmDialogVisible: o,
                    showMentionTipQrcode: false,
                    showTipDialog: true
                });
            }
            this.s(
                l,
                (0, a._)(function () {
                    return (0, a.f)(that.ns(), function () {
                        that.s({
                            pullDownLoadingVisible: true
                        });
                    });
                })
            );
            this.reloadOrderList(false, true);
            if (r) {
                this.nH();
            }
        },
        handleChangeTime(e) {
            var t;
            var i;
            null === (t = this.onTimeChange) || void 0 === t || t.call(this, e);
            null === (i = this.nw) || void 0 === i || i.call(this);
        },
        nw() {
            this.reloadOrderList(true, true);
        },
        showActivityPanel() {
            this.showActivityPanelLock ||
                ((this.showActivityPanelLock = true),
                this.checkAndRetry(a.al.activitySelectPanel, {
                    wxIf: 'selectActivityInited',
                    success: () => {
                        this.s({
                            changeActivityPanelVisible: true
                        });
                        this.showActivityPanelLock = false;
                    },
                    fail: () => {
                        this.$showToast({
                            title: '加载失败，请稍后重试',
                            duration: 3000
                        });
                        this.showActivityPanelLock = false;
                    },
                    showLoading: true
                }));
        },
        handleChangeActivity(e) {
            var { activity: t } = (0, a.g)(e);
            this.s({
                selectActivity: t
            });
            this.reloadOrderList(false, true);
        },
        closeActivityPanel() {
            this.s({
                changeActivityPanelVisible: false
            });
        },
        handleSearch: (0, a.t)(function (e) {
            var { value: t, type: i } = (0, a.g)(e);
            this.s({
                searchValue: t,
                keywordType: i
            });
            this.reloadOrderList(false, true);
        }),
        fetchSingleOrderItem: (0, a._)(function (e) {
            var t = false;
            var that = this;
            var { parentOrderSn: s } = e;
            return (0, a.n)(
                (0, a.o)(function () {
                    return (0, a.f)(
                        that.$baseRequest(
                            i(
                                i({}, a.cQ),
                                {},
                                {
                                    data: {
                                        parentOrderSn: s
                                    }
                                }
                            )
                        ),
                        function (e) {
                            var i = null == e ? void 0 : e.result;
                            if (i) {
                                var r = (0, a.cM)(i);
                                t = true;
                                return r;
                            }
                        }
                    );
                }, a.q),
                function (e) {
                    return t ? e : {};
                }
            );
        }),
        updateListItem: (0, a._)(function (t) {
            var that = this;
            var { index: r } = t.detail;
            var { orderIdList: s, orderMap: n } = that;
            var o = n[s[r]];
            if (o) {
                return (0, a.f)(that.fetchSingleOrderItem(o).catch(a.e), function (t) {
                    if (null == t ? void 0 : t.parentOrderSn) {
                        that.s(e({}, 'orderMap.' + t.parentOrderSn, t));
                    }
                });
            }
        }),
        updateListItemWithData(t) {
            var { index: r, updateInfo: s } = (0, a.g)(t);
            var { orderIdList: n, orderMap: o } = this;
            var l = o[n[r]];
            if (l) {
                this.s(e({}, 'orderMap.' + l.parentOrderSn, i(i({}, l), s)));
            }
        },
        nx() {
            var e = (0, a.k)(this.trackingData, 'shipGuide.learnBtn');
            this.$click({
                page_el_sn: e
            });
            this.s({
                shipGuideVisible: true
            });
        },
        ny() {
            this.s({
                shipGuideVisible: false
            });
        },
        handleCopyPcLink() {
            (0, a.P)({
                data: 'https://ktt.pinduoduo.com'
            });
        },
        nz: (0, a._)(function () {
            var e;
            var that = this;
            return (0, a.f)(that.$baseRequest(i({}, a.cR)).catch(a.e), function (i) {
                var a = !!(null === (e = null == i ? void 0 : i.result) || void 0 === e ? void 0 : e.enable);
                that.s({
                    showPushReceiveTip: a
                });
            });
        }),
        nA: (0, a._)(function () {
            var e;
            var t;
            var that = this;
            if (null === (e = that.trackingData) || void 0 === e ? void 0 : e.pushReceiveBtn) {
                that.$click({
                    page_el_sn: that.trackingData.pushReceiveBtn
                });
            }
            if (!that.pushReceiveSharePanel.pushTicket) {
                that.$showLoading();
                return (0, a.f)(that.$baseRequest(i({}, a.cS)).catch(a.e), function (e) {
                    that.$hideLoading();
                    if (null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.ticket) {
                        that.s({
                            pushReceiveSharePanel: {
                                show: true,
                                pushTicket: e.result.ticket,
                                pushReceiveShareInfo: {
                                    title: '收到货品，检查无误记得确认收货哦～',
                                    imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/fe01.png.slim.png',
                                    path: a.L.myToReceiveOrderList,
                                    params: {
                                        push_ticket: e.result.ticket
                                    }
                                },
                                pushHelpSellShareInfo: {
                                    title: '你的团员收到货了吗？点击卡片邀请团员确认收货哦~',
                                    imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/21c5.png.slim.png',
                                    path: a.L.helpSellPushReceive,
                                    params: {
                                        supply_user_no: that.$getCurrentUserNo()
                                    }
                                }
                            }
                        });
                    }
                });
            }
            that.s({
                'pushReceiveSharePanel.show': true
            });
        }),
        nB() {
            this.s({
                'pushReceiveSharePanel.show': false
            });
        },
        handleRemarkFilterChange(e) {
            var { item: t } = (0, a.g)(e);
            if (t.title !== this.selectedRemarkFilter.title) {
                this.s({
                    selectedRemarkFilter: t
                });
                this.reloadOrderList(false, true);
            }
        },
        forwardAfterSaleList() {
            (0, a.O)({
                url: a.L.afterSalesList
            });
        },
        hideSkeletonImg() {
            this.s({
                showSkeletonImg: false
            });
        },
        nC(t) {
            var { timeKey: i } = (0, a.g)(t);
            this.logData = Object.assign(this.logData || {}, e({}, i, Date.now()));
        },
        empty() {},
        nD(e) {
            var { name: t } = (0, a.g)(e);
            var { closedTips: i } = this;
            i.includes(t) ||
                this.s({
                    closedTips: i.concat([t])
                });
        },
        nE() {
            this.s({
                orderConfirmDialogVisible: !this.orderConfirmDialogVisible,
                showTipDialog: false
            });
        },
        nF: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest(
                        i(
                            i({}, a.cT),
                            {},
                            {
                                noErrorToast: true,
                                data: {
                                    pageSize: 1,
                                    pageNumber: 1,
                                    onlyRedDot: true,
                                    queryRole: 4,
                                    applyTimeDescend: false
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (t) {
                    if (null == t ? void 0 : t.result) {
                        that.s({
                            afterSalesTotalCount: t.result.total || 0
                        });
                    }
                }
            );
        }),
        nG() {
            var e;
            this.$click({
                page_el_sn: a.cL[a.cE.AFTER_SALES_LIST]
            });
            null === (e = this.$currentPage) ||
                void 0 === e ||
                e.$addNextShowCallback(() => {
                    this.nF();
                });
            (0, a.O)({
                url: a.L.afterSalesList
            });
        },
        nH: (0, a._)(function () {
            var that = this;
            var { orderTabNumMap: t } = that;
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_order/business/statistics/query_order_statistics',
                        $c: true
                    })
                    .catch(a.e),
                function (i) {
                    var { hasWaitPickingUpOrder: r, waitPickupOrderCnt: s, waitShipOrderCnt: n, hasFulfillBanner: o } = (null == i ? void 0 : i.result) || {};
                    t[a.cE.LOGISTICS] = n;
                    t[a.cE.MENTION] = s;
                    that.s({
                        showOrderConfirmTip: !!r,
                        orderTabNumMap: t,
                        hasFulfillNannerTip: !!o
                    });
                }
            );
        }),
        getCloudStorageData() {
            this.getCloudStorage(1010)
                .then((e) => {
                    var t = null == e ? void 0 : e.time;
                    var i = new Date().getTime() - 259200000;
                    this.s({
                        showMentionTipQrcode: !t || i > t
                    });
                })
                .catch(a.e);
        },
        nI() {
            this.setCloudStorage({
                scene: 1010,
                data: {
                    time: new Date().getTime()
                }
            });
        }
    }
});
</script>
<style></style>
