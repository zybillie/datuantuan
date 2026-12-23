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
        <template name="acg-uppay">
            <swiper-item @touchmove.stop.prevent="empty">
                <v class="t-">
                    <v class="dd ua">使用【合并订单】，请前往【团购详情-订单管理】</v>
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
        <v class="a9y" id="header-block-acg" :style="headerBlockFixed ? 'position:fixed;top:' + kttHeader.navBarHeight + topTipsHeight + 'px;' : ''">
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
        <v class="a9z" :style="'height: ' + headerBlockHeight + 'px'" v-if="headerBlockFixed">
            <v :class="'t5 ' + (pullDownLoadingVisible ? '' : 't6')" v-if="!changeTimePanelVisible">
                <v class="ly"></v>
                <v class="ly"></v>
                <v class="ly"></v>
            </v>
        </v>
        <e @onImpr="nC($event, { timeKey: 'firstLoadedImprTime' })" data-time-key="firstLoadedImprTime" v-if="firstLoaded"></e>
        <v class="a90" v-if="currentTab.id === ORDER_TAB_MAP.ACG_UNPAY || currentTab.id === ORDER_TAB_MAP.ALL">
            <v class="a91">付款凭证批量对账</v>
            <v @tap.native="handleToCheckOrderPay" class="a92">查看</v>
        </v>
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
            onlyQueryAcgAct
            @changeActivity="handleChangeActivity($event, { tagId: 'activitySelectPanel' })"
            @close="closeActivityPanel($event, { tagId: 'activitySelectPanel' })"
            id="activitySelectPanel"
            :selectActivity="selectActivity"
            :show="changeActivityPanelVisible"
            :showLocalLifeServerOption="false"
            :trackingData="trackingData.selectActivityPanel || null"
            v-if="selectActivityInited"
        ></bx>
        <b0 visible @end="ny" :imgList="shipGuideImgList" v-if="shipGuideVisible"></b0>
        <b7 @close="nE" :showTipDialog="showTipDialog" v-if="orderConfirmDialogVisible"></b7>
    </view>
</template>

<script>
import bw from '../../e/b4/f/c';
import __wtu_imp_s from '../../e/b4/h/b';
import bx from './b0';
import by from '../../e/x/a/j/a';
import bz from './b3';
import b0 from '../../e/bo/a';
import __wtu_imp_e from '../../e/b1/b';
import b4 from '../../e/p/a';
import b7 from '../../e/ct/a';
import b1 from '../../e/i/d/a';
import b2 from '../../e/i/e/a';
import b3 from '../../e/i/b/c';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/a');
var t = require('../../@babel/runtime/w');
var i = require('../../c');
(0, i.p)({
    b: [i.cC, i.Z, i.cD, i.x],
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
        DISPLAY_TYPE: i.bG,
        ORDER_TAB_MAP: i.cE,
        headerBlockFixed: false,
        headerBlockHeight: 0,
        pullDownLoadingVisible: true,
        currentTab: {
            id: i.cE.ALL,
            subId: i.cE.ALL
        },
        searchValue: '',
        keywordType: i.cG.ALL,
        selectActivityInited: false,
        selectActivity: {},
        changeActivityPanelVisible: false,
        firstLoaded: false,
        isFetching: false,
        orderMap: {},
        orderIdList: [],
        shipGuideImgList: i.fm,
        shipGuideVisible: false,
        showPushReceiveTip: false,
        pushReceiveSharePanel: {
            show: false,
            pushTicket: '',
            pushReceiveShareInfo: null,
            pushHelpSellShareInfo: null
        },
        showRemarkPopover: false,
        selectedRemarkFilter: i.cI[0],
        REMARK_FILTER_LIST: i.cI,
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
        onPullDownRefresh: (0, i._)(function () {
            var that = this;
            return (0, i.f)(that.reloadOrderList(), function () {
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
        initData: (0, i._)(function () {
            var e;
            var t;
            var that = this;
            that.nq();
            that.initTab();
            return (0, i.f)(null === (e = that.e5) || void 0 === e ? void 0 : e.call(that), function (e) {
                that.reloadOrderList();
                that.nz();
                if (e) {
                    null === (t = that.e6) || void 0 === t || t.call(that, e, () => that.reloadOrderList());
                }
                that.nH();
            });
        }),
        initTab() {
            var { ship_tab: e } = this.query;
            var t = parseInt(e, 10);
            if (!Number.isNaN(t)) {
                var a = (0, i.fn)(t, 'ship_tab');
                if (a) {
                    this.s({
                        currentTab: a
                    });
                }
            }
        },
        nq() {
            this.s({
                selectActivityInited: true,
                selectActivity: i.cU
            });
        },
        getListHelper(e) {
            if (void 0 === e) {
                e = false;
            }
            (this.listHelper && !e) ||
                (this.listHelper = new i.ap({
                    uniqueKey: 'parentOrderSn'
                }));
            return this.listHelper;
        },
        getListParams() {
            var e;
            var { currentTab: i, selectActivity: a, searchValue: r, keywordType: s, selectedRemarkFilter: n } = this;
            return t(
                t(t(t(t({}, i.fetchParams || {}), a.fetchParams), n.fetchParams), null === (e = this.e7) || void 0 === e ? void 0 : e.call(this)),
                {},
                {
                    keyWord: r,
                    keywordType: s,
                    displayMode: 1
                }
            );
        },
        reloadOrderList: (0, i._)(function (e, t) {
            if (void 0 === e) {
                e = false;
            }
            if (void 0 === t) {
                t = false;
            }
            if (t) {
                i.w.pageScrollTo({
                    scrollTop: 0
                });
            }
            this.pageNumber = 1;
            return (0, i.a8)(
                this.loadMoreOrderList({
                    showLoading: e
                })
            );
        }),
        loadMoreOrderList: (0, i._)(function (e) {
            var { showLoading: a = false } = e;
            var that = this;
            var { firstLoaded: s, orderTabNumMap: n, currentTab: o } = that;
            var l = 1 === that.pageNumber;
            var d = !s;
            if (l || !that.isFetching) {
                that.s({
                    isFetching: true,
                    loadMoreError: false
                });
                if (a) {
                    that.$showLoading();
                }
                return (0, i.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, i.fp),
                                {},
                                {
                                    data: t(
                                        t({}, that.getListParams()),
                                        {},
                                        {
                                            pageNumber: that.pageNumber,
                                            pageSize: 10
                                        }
                                    )
                                }
                            )
                        )
                        .catch(i.e),
                    function (e) {
                        if (!e) {
                            if (a) {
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
                                    if (d) {
                                        that.nr();
                                    }
                                }
                            );
                        }
                        if (a) {
                            that.$hideLoading();
                        }
                        that.pageNumber++;
                        var s = (0, i.k)(e, 'result.list') || [];
                        var h = (0, i.k)(e, 'result.hasNext');
                        var c = (0, i.k)(e, 'result.total');
                        var u = that.getListHelper(l).formatListData(s.map(i.cM));
                        var p = (l && u.length > 3 ? [u.slice(0, 3), u.slice(3)] : [u]).map((e) => ({
                            idList: e.map((e) => e.parentOrderSn),
                            orderMapData: e.reduce((e, t) => ((e['orderMap.' + t.parentOrderSn] = t), e), {})
                        }));
                        if (l && o.shippingId) {
                            n[o.shippingId] = c;
                        }
                        that.s(
                            t(
                                t(
                                    {
                                        firstLoaded: true,
                                        isFetching: false,
                                        hasMore: h || s.length > 0,
                                        orderIdList: (l ? [] : that.orderIdList).concat(p[0].idList)
                                    },
                                    p[0].orderMapData
                                ),
                                {},
                                {
                                    orderTabNumMap: n
                                }
                            ),
                            () => {
                                if (d) {
                                    that.nr();
                                }
                                if (p.length > 1) {
                                    that.s(
                                        t(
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
                t.select('#header-block-acg').boundingClientRect();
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
        nt: (0, i._)(function () {
            var that = this;
            return (0, i.f)((0, i.cP)(2000), function () {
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
            var { pageId: e, pageName: t, onLoadTime: a, attachedTime: r, firstLoadedTime: s, firstLoadedImprTime: n, skeletonDestroyTime: o } = this.logData || {};
            var l = !!e && i.w.getStorageSync('126') !== e;
            if (l) {
                i.w.setStorageSync('126', e);
            }
            (0, i.K)({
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
                              pageFirstScreenDuration: s - a
                          }
                        : {}
                )
            });
        },
        changeTabToShip() {
            this.handleTabChange({
                detail: {
                    isFirstTab: true,
                    tab: i.fo
                }
            });
        },
        handleTabChange(e) {
            var that = this;
            var { tab: a, isFirstTab: r } = e.detail;
            var { showMentionTipQrcode: s, hasFulfillNannerTip: n } = this;
            var o = n && s && a.id === i.cE.MENTION && a.subId === i.cE.TO_PICK;
            var l = {
                currentTab: a,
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
                (0, i._)(function () {
                    return (0, i.f)(that.ns(), function () {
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
                this.checkAndRetry(i.al.activitySelectPanel, {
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
            var { activity: t } = (0, i.g)(e);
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
        handleSearch: (0, i.t)(function (e) {
            var { value: t, type: a } = (0, i.g)(e);
            this.s({
                searchValue: t,
                keywordType: a
            });
            this.reloadOrderList(false, true);
        }),
        fetchSingleOrderItem: (0, i._)(function (e) {
            var a = false;
            var that = this;
            var { parentOrderSn: s } = e;
            return (0, i.n)(
                (0, i.o)(function () {
                    return (0, i.f)(
                        that.$baseRequest(
                            t(
                                t({}, i.fq),
                                {},
                                {
                                    data: {
                                        parentOrderSn: s
                                    }
                                }
                            )
                        ),
                        function (e) {
                            var t = null == e ? void 0 : e.result;
                            if (t) {
                                var r = (0, i.cM)(t);
                                a = true;
                                return r;
                            }
                        }
                    );
                }, i.q),
                function (e) {
                    return a ? e : {};
                }
            );
        }),
        updateListItem: (0, i._)(function (t) {
            var that = this;
            var { index: r } = t.detail;
            var { orderIdList: s, orderMap: n } = that;
            var o = n[s[r]];
            if (o) {
                return (0, i.f)(that.fetchSingleOrderItem(o).catch(i.e), function (t) {
                    if (null == t ? void 0 : t.parentOrderSn) {
                        that.s(e({}, 'orderMap.' + t.parentOrderSn, t));
                    }
                });
            }
        }),
        updateListItemWithData(a) {
            var { index: r, updateInfo: s } = (0, i.g)(a);
            var { orderIdList: n, orderMap: o } = this;
            var l = o[n[r]];
            if (l) {
                this.s(e({}, 'orderMap.' + l.parentOrderSn, t(t({}, l), s)));
            }
        },
        nx() {
            var e = (0, i.k)(this.trackingData, 'shipGuide.learnBtn');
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
            (0, i.P)({
                data: 'https://ktt.pinduoduo.com'
            });
        },
        nz: (0, i._)(function () {
            var e;
            var that = this;
            return (0, i.f)(that.$baseRequest(t({}, i.fr)).catch(i.e), function (t) {
                var i = !!(null === (e = null == t ? void 0 : t.result) || void 0 === e ? void 0 : e.enable);
                that.s({
                    showPushReceiveTip: i
                });
            });
        }),
        nA: (0, i._)(function () {
            var e;
            var a;
            var that = this;
            if (null === (e = that.trackingData) || void 0 === e ? void 0 : e.pushReceiveBtn) {
                that.$click({
                    page_el_sn: that.trackingData.pushReceiveBtn
                });
            }
            if (!that.pushReceiveSharePanel.pushTicket) {
                that.$showLoading();
                return (0, i.f)(that.$baseRequest(t({}, i.cS)).catch(i.e), function (e) {
                    that.$hideLoading();
                    if (null === (a = null == e ? void 0 : e.result) || void 0 === a ? void 0 : a.ticket) {
                        that.s({
                            pushReceiveSharePanel: {
                                show: true,
                                pushTicket: e.result.ticket,
                                pushReceiveShareInfo: {
                                    title: '收到货品，检查无误记得确认收货哦～',
                                    imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/fe01.png.slim.png',
                                    path: i.L.myToReceiveOrderList,
                                    params: {
                                        push_ticket: e.result.ticket
                                    }
                                },
                                pushHelpSellShareInfo: {
                                    title: '你的团员收到货了吗？点击卡片邀请团员确认收货哦~',
                                    imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/21c5.png.slim.png',
                                    path: i.L.helpSellPushReceive,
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
            var { item: t } = (0, i.g)(e);
            if (t.title !== this.selectedRemarkFilter.title) {
                this.s({
                    selectedRemarkFilter: t
                });
                this.reloadOrderList(false, true);
            }
        },
        forwardAfterSaleList() {
            (0, i.O)({
                url: i.L.afterSalesList
            });
        },
        hideSkeletonImg() {
            this.s({
                showSkeletonImg: false
            });
        },
        nC(t) {
            var { timeKey: a } = (0, i.g)(t);
            this.logData = Object.assign(this.logData || {}, e({}, a, Date.now()));
        },
        empty() {},
        nD(e) {
            var { name: t } = (0, i.g)(e);
            var { closedTips: a } = this;
            a.includes(t) ||
                this.s({
                    closedTips: a.concat([t])
                });
        },
        nE() {
            this.s({
                orderConfirmDialogVisible: !this.orderConfirmDialogVisible,
                showTipDialog: false
            });
        },
        nF: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, i.cT),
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
                    .catch(i.e),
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
                page_el_sn: i.cL[i.cE.AFTER_SALES_LIST]
            });
            null === (e = this.$currentPage) ||
                void 0 === e ||
                e.$addNextShowCallback(() => {
                    this.nF();
                });
            (0, i.O)({
                url: i.L.afterSalesList
            });
        },
        nH: (0, i._)(function () {
            var that = this;
            var { orderTabNumMap: t } = that;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_order/business/statistics/query_order_statistics',
                        $c: true
                    })
                    .catch(i.e),
                function (a) {
                    var { hasWaitPickingUpOrder: r, waitPickupOrderCnt: s, waitShipOrderCnt: n, hasFulfillBanner: o } = (null == a ? void 0 : a.result) || {};
                    t[i.cE.LOGISTICS] = n;
                    t[i.cE.MENTION] = s;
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
                .catch(i.e);
        },
        nI() {
            this.setCloudStorage({
                scene: 1010,
                data: {
                    time: new Date().getTime()
                }
            });
        },
        handleToCheckOrderPay() {
            var e;
            var t;
            var { selectActivity: a, timeLabel: r, startDate: s, endDate: n, startDateStr: o, endDateStr: l } = this;
            null === (e = this.$currentPage) || void 0 === e || e.$eventChannel.cancel(19);
            null === (t = this.$currentPage) ||
                void 0 === t ||
                t.$eventChannel.emitPromise(19, {
                    selectActivity: a,
                    time: {
                        timeLabel: r,
                        startDate: s,
                        endDate: n,
                        startDateStr: o,
                        endDateStr: l
                    }
                });
            (0, i.O)({
                url: i.L.checkAcgOrderPay
            });
        }
    }
});
</script>
<style>
@keyframes dotLoading {
    0% {
        background-color: #7b7b7b;
    }
    25% {
        background-color: #a9a9a9;
    }
    75% {
        background-color: #d0d0d0;
    }
    100% {
        background-color: #7b7b7b;
    }
}
.a9y {
    display: initial;
    z-index: 20;
}
.a9y,
.a9z {
    width: 100%;
}
.a9z {
    position: relative;
    z-index: 0;
}
.a9z .t5 {
    align-items: center;
    bottom: 40rpx;
    display: flex;
    left: 50%;
    opacity: 1;
    position: absolute;
    transform: translateX(-50%);
}
.a9z .t5.t6 {
    opacity: 0;
}
.a9z .t5 .ly {
    border-radius: 50%;
    height: 14rpx;
    width: 14rpx;
}
.a9z .t5 .ly:nth-child(1) {
    animation: dotLoading 1s 0s infinite;
}
.a9z .t5 .ly:nth-child(2) {
    animation: dotLoading 1s 0.25s infinite;
}
.a9z .t5 .ly:nth-child(3) {
    animation: dotLoading 1s 0.5s infinite;
}
.a9z .t5 .ly:not(:last-child) {
    margin-right: 12rpx;
}
.t7 {
    background: #fff;
    position: relative;
}
.t7 .t8 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.t7 .t9 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    margin-left: 32rpx;
}
.t7 .t9 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.t_ {
    width: 100%;
}
.t-,
.t_ {
    height: 70rpx;
}
.t- {
    align-items: center;
    background-color: #fff9e4;
    display: flex;
    justify-content: space-between;
    padding: 0 24rpx;
}
.t-:empty {
    background-color: initial;
    display: none;
}
.t- .dd {
    color: #58595b;
    font-size: 26rpx;
    line-height: 34rpx;
}
.t- .dd.ua {
    color: #ff6722;
}
.t- .right {
    align-items: center;
    display: flex;
    flex-wrap: nowrap;
}
.t- .btn,
.t- .btn::after {
    background-color: initial !important;
    border: none;
    margin: 0;
}
.t- .btn {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    padding: 8rpx 12rpx;
}
.t- .kg {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    width: 104rpx;
}
.a90,
.ub .item-wrap {
    border-radius: 16rpx;
    margin: 16rpx 24rpx;
    width: calc(100vw - 2 * 24rpx);
}
.a90 {
    background-color: #fff;
    color: #151519;
    font-size: 28rpx;
    justify-content: space-between;
    padding: 20rpx 24rpx;
}
.a90,
.a90 .a91 {
    align-items: center;
    display: flex;
}
.a90 .a91::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/df4b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 36rpx;
    margin-right: 8rpx;
    width: 36rpx;
}
.a90 .a92 {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    height: 42rpx;
    line-height: 42rpx;
    text-align: center;
    width: 84rpx;
}
.tt {
    width: 100%;
}
</style>
