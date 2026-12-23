<template>
    <view>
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
                <by
                    @onSearch="handleSearch"
                    inputClass="search-input"
                    placeholder="商品名/手机号/订单号/快递单号"
                    searchClass="t8"
                    :searchValue="searchValue"
                    :supportList="[
                        ORDER_SEARCH_CONDITION.ALL,
                        ORDER_SEARCH_CONDITION.GOODS,
                        ORDER_SEARCH_CONDITION.PHONE,
                        ORDER_SEARCH_CONDITION.ORDER_SN,
                        ORDER_SEARCH_CONDITION.TRACKING_NO
                    ]"
                ></by>
            </v>
            <cu
                @onTabChange="handleTabChange"
                :currentTab="currentTab"
                :hideUnPaidTab="hideUnPaidTab"
                :orderTabNumMap="orderTabNumMap"
                :pickUpNumber="pickUpNumber"
                :toRefundCount="toRefundCount"
                :unPaidCount="unPaidCount"
                v-if="firstLoaded"
            ></cu>
            <v class="aj9" v-if="couponList.length">
                <swiper circular vertical :autoplay="couponList.length" @change="qV" class="aj_" :indicatorDots="false" :interval="3000">
                    <swiper-item class="aj-" v-for="(item, index) in couponList" :key="index">
                        <v class="dd">
                            <a :src="item.ownerAvatar" vClass="tj"></a>
                            <v class="aka" v-if="item.expired">
                                你有一张
                                <v class="akb">{{ item.couponAmount }}元优惠券</v>
                                将在
                                <v class="kp">
                                    <q :endTime="item.effectiveTimeEnd" :startTime="item.effectiveTimeStart"></q>
                                    后过期
                                </v>
                            </v>
                            <text v-if="!item.expired">
                                你有一张
                                <text class="akb">{{ item.couponAmount }}元优惠券</text>
                                待使用
                            </text>
                        </v>
                    </swiper-item>
                </swiper>
                <v @tap.native.stop.prevent="qS" class="btn">
                    <a :src="'https://promotion.pddpic.com/promo/ktt/wx/be4a.png.slim.png'" vClass="akc"></a>
                    去使用
                </v>
            </v>
            <v></v>
        </v>
        <v class="t4" :style="'height: ' + headerBlockHeight + 'px'" v-if="headerBlockFixed">
            <v :class="'t5 ' + (pullDownLoadingVisible ? '' : 't6')">
                <v class="ly"></v>
                <v class="ly"></v>
                <v class="ly"></v>
            </v>
        </v>
        <v class="aj6">
            <e @onImpr="nC($event, { timeKey: 'firstLoadedImprTime' })" data-time-key="firstLoadedImprTime" v-if="firstLoaded"></e>
            <block v-if="firstLoaded || orderIdList.length">
                <cv
                    :activityList="hotSellActicityList"
                    @reload="qP"
                    :hotSellListId="hotSellListId"
                    :hotSellRecommendSn="hotSellRecommendSn"
                    :hotSellRequestId="hotSellRequestId"
                    :hotSellUseCache="hotSellUseCache"
                    v-if="currentTab.id === C_ORDER_TAB_MAP.ALL && hotSellActicityList.length"
                ></cv>
                <s
                    @loadMore="loadMoreOrder"
                    :hasMore="currentTab.id === C_ORDER_TAB_MAP.TO_PAY ? acgHasMore : hasMore"
                    :loadMoreError="loadMoreError"
                    :loading="isLoading"
                    noMoreBgColor="#F0F0F0"
                    :noMoreText="orderIdList.length > 1 ? '没有更多了' : ''"
                    :rootMargin="1000"
                    v-if="firstLoaded && orderIdList.length"
                >
                    <v class="aj7" :data-index="index" v-for="(item, index) in orderIdList" :key="index">
                        <b2
                            needAutoSendCard
                            @handleAcgNickname="handleAcgNicknameDialog"
                            @onPublishShareOrder="onPublishShareOrder"
                            @remark="selectEditRemark"
                            @remove="qO"
                            @update="updateOrderListItem"
                            :ignoreEmoji="$gray.orderListIgnoreEmoji"
                            :index="index"
                            :item="orderMap[item]"
                            :tracking="trackingData"
                        ></b2>
                    </v>
                </s>
            </block>
            <t v-if="orderIdList.length"></t>
        </v>
        <v
            class="tt"
            :style="
                'height: calc(100vh - ' +
                (kttHeader.navBarHeight + topTipsHeight + headerBlockHeight) +
                'px - ' +
                (currentTab.id === C_ORDER_TAB_MAP.ALL && hotSellActicityList.length ? 306 : 0) +
                'rpx)'
            "
            v-if="!hasMore && !orderIdList.length && firstLoaded"
        >
            <bw hintText="暂无相关订单~" type="order"></bw>
        </v>
        <cs @closeDialog="eV" :publicNumber="publicNumber" :refresh="publicNumberDialogShow" :userNo="userInfo.userNo" v-if="publicNumberDialogShow && publicNumber"></cs>
        <ct @close="hideRemarkDialog" @submit="submitRemark" :isModify="!!selectItem.buyerMemo" :remark="selectItem.buyerMemo" v-if="remarkDialogVisible"></ct>
        <cw :activityNo="selectItem.activityNo" @close="qU" @modify="modifyAcgNickname" :nickname="selectItem.acgExclusiveNickName" v-if="showOrderNicknameDialog"></cw>
    </view>
</template>

<script>
import __wtu_imp_s from '../b4/h/b';
import by from '../x/a/j/a';
import cs from '../../mainAsy/a/ci';
import __wtu_imp_t from '../b4/a/a';
import bw from '../b4/f/c';
import b2 from '../cu/b';
import ct from '../dk/a';
import cu from './a/a';
import cv from '../../mainAsy/a/ce';
import b5 from './d/a';
import __wtu_imp_e from '../b1/b';
import cw from '../cv/a';
import q from '../eg/b';
import __wtu_imp_a from '../bv/e';
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.LIST_SCENE_MAP = exports.LIST_SCENE = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../@babel/runtime/a');
var a = require('../../c');
var i = {
    url: '/api/ktt_order/customer/unpaid/statistics',
    $c: true,
    $s: true
};
var r = {
    url: '/api/ktt_order/customer/query/order_number',
    $c: true,
    $s: true
};
var s = {
    url: '/api/ktt_rec/customer/recommend/query_order_list_rec_card_list',
    $c: true,
    $s: true,
    $e: true
};
var o = {
    url: '/api/ktt_order/customer/query/order_list',
    $c: true,
    $s: true,
    noDataLog: true
};
var n = {
    url: '/api/ktt_order/customer/unpaid/order_list',
    $c: true,
    $s: true,
    noDataLog: true
};
var d = {
    url: '/api/ktt_order/customer/unpaid/acg/order_list',
    $c: true,
    $s: true,
    noDataLog: true
};
var l = (exports.LIST_SCENE = {
    DEFAULT: 'default',
    LOCAL_LIFE_SERVER: 'local_life_server'
});
var c = (exports.LIST_SCENE_MAP = t(
    t({}, l.LOCAL_LIFE_SERVER, {
        pageTitle: '本地生活订单',
        hideUnPaidTab: true,
        fetchParams: {
            searchLocalLifeServiceOrder: 1
        }
    }),
    l.DEFAULT,
    {
        pageTitle: '我购买的订单',
        hideUnPaidTab: false,
        fetchParams: {}
    }
));
var u = {
    couponNotice: 9346031
};
(0, a.p)({
    b: [
        (0, a.bI)({
            mapState: {
                userInfo: a.bL
            }
        }),
        a.e9,
        a.ea,
        a.Z,
        a.eb
    ],
    p: {
        query: [3, {}],
        trackingData: [3, {}],
        canUpdatePublicNumber: Boolean,
        showHotSell: [2, false],
        topTipsHeight: [1, 0]
    },
    listScene: l.DEFAULT,
    pageNumber: 1,
    acgPageNumber: 1,
    hotSellLoaded: false,
    hotSellParams: {},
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
        headerBlockFixed: false,
        headerBlockHeight: 0,
        pullDownLoadingVisible: true,
        searchValue: '',
        searchType: a.cG.ALL,
        ORDER_SEARCH_CONDITION: a.cG,
        currentTab: a.e6,
        toRefundCount: 0,
        unPaidCount: 0,
        orderIdList: [],
        orderMap: {},
        isLoading: false,
        hasMore: false,
        acgHasMore: false,
        hidePanel: false,
        selectIndex: 0,
        firstLoaded: false,
        publicNumber: {},
        publicNumberDialogShow: false,
        showSkeletonImg: true,
        hideUnPaidTab: false,
        C_ORDER_TAB_MAP: a.e5,
        hotSellActicityList: [],
        hotSellRecommendSn: '',
        hotSellRequestId: '',
        hotSellListId: '',
        hotSellUseCache: false,
        $gray: {
            orderListIgnoreEmoji: false
        },
        couponList: [],
        serverTime: 0,
        couponTracking: u,
        currentNotice: 0,
        showOrderNicknameDialog: false,
        orderTabNumMap: {},
        pickUpNumber: 0
    },
    lifetimes: {
        attached() {
            var { page_tab: t, list_scene_to_c: i } = this.query || {};
            this.listScene = i || l.DEFAULT;
            var { hideUnPaidTab: r = false } = this.qH();
            var s = {
                hideUnPaidTab: r
            };
            if (r && t === a.e5.TO_PAY) {
                s.currentTab = e(
                    e({}, a.e7[1]),
                    {},
                    {
                        fetchParams: a.e8[t]
                    }
                );
            } else {
                if (t) {
                    a.e7.forEach((i) => {
                        if (i.id === t) {
                            s.currentTab = e(
                                e({}, i),
                                {},
                                {
                                    fetchParams: a.e8[t]
                                }
                            );
                        }
                        (i.subTabList || []).forEach((r) => {
                            if (r.subId === t) {
                                s.currentTab = e(
                                    e({}, i),
                                    {},
                                    {
                                        subId: r.subId,
                                        fetchParams: a.e8[t]
                                    }
                                );
                            }
                        });
                    });
                }
            }
            Object.assign(s, this.getCacheData());
            this.nu();
            this.s(s);
            this.initData();
            this.qP();
        },
        detached() {
            this.qQ();
            this.nv();
        }
    },
    m: {
        onPullDownRefresh() {
            this.initData();
            this.qP();
        },
        onPageScroll(e) {
            var t;
            var { scrollTop: a } = e;
            if (null === (t = this.$appData) || void 0 === t ? void 0 : t.isIOS) {
                var i = a <= 1;
                if (i !== this.headerBlockFixed && this.headerBlockHeight) {
                    this.s({
                        headerBlockFixed: i
                    });
                }
            }
        },
        initData(e) {
            if (void 0 === e) {
                e = false;
            }
            if (e) {
                a.w.pageScrollTo({
                    scrollTop: 0
                });
            }
            this.loadFirstPage();
            this.qK();
            this.qM();
            this.qR();
            this.qL();
        },
        qH() {
            return c[this.listScene] || c[l.DEFAULT];
        },
        getListParams() {
            var { searchValue: t, searchType: a, currentTab: i } = this;
            return e(
                e(
                    {
                        keyword: t,
                        keywordType: a
                    },
                    i.fetchParams
                ),
                this.qH().fetchParams
            );
        },
        qI() {
            var { currentTab: e } = this;
            return e.id === a.e5.TO_PAY ? n : o;
        },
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
        qJ() {
            return this.$baseRequest(
                e(
                    e({}, d),
                    {},
                    {
                        data: e(
                            e({}, this.getListParams()),
                            {},
                            {
                                pageSize: 10,
                                pageNumber: this.acgPageNumber++
                            }
                        )
                    }
                )
            )
                .catch(a.e)
                .then((e) => ({
                    acgList: (0, a.k)(e, 'result.list') || [],
                    acgHasMore: (0, a.k)(e, 'result.hasNext') || false
                }));
        },
        loadFirstPage: (0, a._)(function () {
            var that = this;
            var { currentTab: i, orderTabNumMap: r } = that;
            that.pageNumber = 1;
            that.acgPageNumber = 1;
            var s = 1 === that.pageNumber;
            var o = !that.firstLoaded;
            that.$showLoading({
                delay: 1000
            });
            return (0, a.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, that.qI()),
                            {},
                            {
                                data: e(
                                    e({}, that.getListParams()),
                                    {},
                                    {
                                        pageSize: 10,
                                        pageNumber: that.pageNumber++
                                    }
                                )
                            }
                        )
                    )
                    .catch(a.e),
                function (n) {
                    that.$hideLoading();
                    var d = (0, a.k)(n, 'result.list') || [];
                    var l = (0, a.k)(n, 'result.hasNext') || false;
                    var c = (0, a.k)(n, 'result.total') || 0;
                    var u = false;
                    return (0, a.d)(
                        function () {
                            if (i.id === a.e5.TO_PAY) {
                                return (0, a.f)(that.qJ(), function (e) {
                                    d = [...d, ...e.acgList];
                                    u = e.acgHasMore;
                                });
                            }
                        },
                        function () {
                            if (i.subId) {
                                r[i.subId] = c;
                            }
                            var n = that.getListHelper(s).formatListData(d.map(a.ec));
                            var h = (s && n.length > 3 ? [n.slice(0, 3), n.slice(3)] : [n]).map((e) => ({
                                idList: e.map((e) => e.parentOrderSn),
                                orderMapData: e.reduce((e, t) => ((e['orderMap.' + t.parentOrderSn] = t), e), {})
                            }));
                            var p = e(
                                e(
                                    {
                                        acgHasMore: u,
                                        isFinishLoading: true,
                                        firstLoaded: true,
                                        hasMore: l || d.length > 0,
                                        orderIdList: (s ? [] : that.orderIdList).concat(h[0].idList)
                                    },
                                    h[0].orderMapData
                                ),
                                {},
                                {
                                    orderTabNumMap: r
                                }
                            );
                            that.s(p, () => {
                                var a;
                                var i;
                                if (o) {
                                    that.nr();
                                    if (null === (a = that.trackingData) || void 0 === a ? void 0 : a.tabBar) {
                                        that.$impr({
                                            page_el_sn: null === (i = that.trackingData) || void 0 === i ? void 0 : i.tabBar
                                        });
                                    }
                                }
                                if (h.length > 1) {
                                    that.s(
                                        e(
                                            {
                                                orderIdList: that.orderIdList.concat(h[1].idList)
                                            },
                                            h[1].orderMapData
                                        )
                                    );
                                }
                            });
                        }
                    );
                }
            );
        }),
        loadMoreOrder: (0, a._)(function () {
            var that = this;
            var { isLoading: i, currentTab: r, hasMore: s } = that;
            if (!i) {
                that.s({
                    isLoading: true,
                    loadMoreError: false
                });
                var o = [];
                var n = s;
                return (0, a.d)(
                    function () {
                        if (n) {
                            return (0, a.f)(
                                that
                                    .$baseRequest(
                                        e(
                                            e({}, that.qI()),
                                            {},
                                            {
                                                data: e(
                                                    e({}, that.getListParams()),
                                                    {},
                                                    {
                                                        pageSize: 10,
                                                        pageNumber: that.pageNumber
                                                    }
                                                )
                                            }
                                        )
                                    )
                                    .catch(a.e),
                                function (e) {
                                    o = (0, a.k)(e, 'result.list') || [];
                                    n = (0, a.k)(e, 'result.hasNext');
                                }
                            );
                        }
                    },
                    function () {
                        var i = false;
                        return (0, a.d)(
                            function () {
                                if (!n && r.id === a.e5.TO_PAY) {
                                    return (0, a.f)(that.qJ(), function (e) {
                                        o = [...o, ...e.acgList];
                                        i = e.acgHasMore;
                                    });
                                }
                            },
                            function () {
                                var r = that.getListHelper().formatListData(o.map(a.ec));
                                var s = r.map((e) => e.parentOrderSn);
                                var d = r.reduce((e, t) => ((e['orderMap.' + t.parentOrderSn] = t), e), {});
                                that.pageNumber++;
                                that.s(
                                    e(
                                        {
                                            hasMore: n,
                                            acgHasMore: i,
                                            isLoading: false,
                                            orderIdList: that.orderIdList.concat(s)
                                        },
                                        d
                                    )
                                );
                            }
                        );
                    }
                );
            }
        }),
        nr() {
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
                    var a;
                    var i;
                    var r;
                    var s = null === (a = null == t ? void 0 : t[0]) || void 0 === a ? void 0 : a.height;
                    if (s) {
                        var o =
                            (null === (i = this.$appData) || void 0 === i ? void 0 : i.isIOS) &&
                            (null === (r = null == t ? void 0 : t[1]) || void 0 === r ? void 0 : r.scrollTop) <= 0;
                        (s === this.headerBlockHeight && o === this.headerBlockFixed) ||
                            this.s({
                                headerBlockHeight: s,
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
            var a;
            this.logData = Object.assign(this.logData || {}, {
                pageId: this.$getPageId() || '',
                pageName: (null === (t = null === (e = this.$currentPage) || void 0 === e ? void 0 : e.pageProperties) || void 0 === t ? void 0 : t.page_name) || '',
                onLoadTime: (null === (a = this.$currentPage) || void 0 === a ? void 0 : a.$performance.onLoadTime) || 0,
                attachedTime: Date.now()
            });
        },
        nv() {
            var { pageId: e, pageName: t, onLoadTime: i, attachedTime: r, firstLoadedTime: s, firstLoadedImprTime: o, skeletonDestroyTime: n } = this.logData || {};
            var d = !!e && a.w.getStorageSync('126') !== e;
            if (d) {
                a.w.setStorageSync('126', e);
            }
            (0, a.K)({
                type: 'order_first_screen',
                tags: {
                    orderRole: 'c',
                    orderPageName: t,
                    withPageFirstScreenData: d
                },
                longFields: Object.assign(
                    {
                        componentFirstScreenDuration: s - r,
                        componentFirstLoadedImprTime: o - r,
                        componentDestroyTime: Date.now() - r
                    },
                    !this.showSkeletonImg && n
                        ? {
                              componentSkeletonDestroyTime: n - r
                          }
                        : {},
                    d
                        ? {
                              pageFirstScreenDuration: s - i
                          }
                        : {}
                )
            });
        },
        qK: (0, a._)(function () {
            var that = this;
            var i = that.getListParams();
            i.shippingAggregateStatus = null;
            i.orderStatus = 1;
            return (0, a.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, r),
                            {},
                            {
                                data: e(
                                    e({}, i),
                                    {},
                                    {
                                        pageSize: 1,
                                        pageNumber: 1
                                    }
                                )
                            }
                        )
                    )
                    .catch(a.e),
                function (e) {
                    var i = (0, a.k)(e, 'result.orderNumber') || 0;
                    that.s({
                        toRefundCount: i
                    });
                }
            );
        }),
        qL: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, r),
                            {},
                            {
                                data: {
                                    pageSize: 1,
                                    pageNumber: 1,
                                    logisticsStatus: 1
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (e) {
                    var i = (0, a.k)(e, 'result.orderNumber') || 0;
                    that.s({
                        pickUpNumber: i
                    });
                }
            );
        }),
        qM: (0, a._)(function () {
            var that = this;
            if (!that.hideUnPaidTab) {
                return (0, a.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, i),
                                {},
                                {
                                    data: {
                                        pageSize: 1,
                                        pageNumber: 1
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (e) {
                        var i = (0, a.k)(e, 'result.unPaidCount') || 0;
                        that.s({
                            unPaidCount: i
                        });
                    }
                );
            }
        }),
        qN(e) {
            var t = e.currentTarget.dataset.index;
            var { orderIdList: i } = this;
            var r = i[t];
            if (r) {
                (0, a.O)({
                    url: a.L.orderDetail,
                    params: {
                        order_sn: r
                    }
                });
            }
        },
        selectEditRemark(e) {
            var { index: t, item: i } = (0, a.g)(e);
            this.s({
                selectIndex: t,
                selectItem: i
            });
            this._aR();
        },
        submitRemark: (0, a._)(function (e) {
            var that = this;
            var { remark: i } = e.detail;
            var { selectIndex: r, orderIdList: s } = that;
            var o = s[r];
            return (0, a.f)(
                that._aS({
                    remark: i,
                    parentOrderSn: o
                }),
                function (e) {
                    if (e) {
                        that.updateListItem({
                            index: r,
                            payload: {
                                buyerMemo: i
                            }
                        });
                        that.toggleUpdatePublicNumber({
                            publicNumber: a.bJ.INDEX_COMMENT_DIALOG
                        });
                    }
                }
            );
        }),
        handleSearch(e) {
            var { value: t, type: i = a.cG.ALL } = (0, a.g)(e);
            (t === this.searchValue && i === this.searchType) ||
                (this.s({
                    searchValue: t,
                    searchType: i
                }),
                this.initData(true));
        },
        hideRemarkDialog() {
            this._aT();
        },
        handleTabChange(e) {
            var that = this;
            var i = e.detail;
            this.s(
                {
                    currentTab: i,
                    pullDownLoadingVisible: false
                },
                (0, a._)(function () {
                    return (0, a.f)(that.ns(), function () {
                        that.s({
                            pullDownLoadingVisible: true
                        });
                    });
                })
            );
            this.initData(true);
        },
        qO(e) {
            var { index: t } = (0, a.g)(e);
            var { orderIdList: i } = this;
            i.splice(t, 1);
            this.s(
                {
                    orderIdList: i
                },
                () => {
                    this.qM();
                }
            );
        },
        toggleUpdatePublicNumber(e) {
            var { publicNumber: t } = e;
            this.s({
                publicNumberDialogShow: true,
                publicNumber: t
            });
        },
        eV() {
            this.s({
                publicNumberDialogShow: false
            });
        },
        qP: (0, a._)(function () {
            var t;
            var i;
            var r;
            var o;
            var that = this;
            if (that.showHotSell) {
                var d = !(null === (t = that.hotSellParams) || void 0 === t ? void 0 : t.listId);
                return (0, a.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, s),
                                {},
                                {
                                    data: {
                                        listId: (null === (i = that.hotSellParams) || void 0 === i ? void 0 : i.listId) || null,
                                        previousRequestId: (null === (r = that.hotSellParams) || void 0 === r ? void 0 : r.requestId) || null
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (e) {
                        var { activityFeeds: t = [], recommendSn: i, requestId: r = '', listId: s = '' } = (null == e ? void 0 : e.result) || {};
                        t.length > 0 && i
                            ? (that.s({
                                  hotSellActicityList: t.slice(0, 4).map((e) => ({
                                      tagName: e.tagName || '',
                                      activityNo: e.activityNo || '',
                                      goodsPic: (0, a.k)(e.goodsPicList || [], '0.picUrl') || (0, a.ed)(),
                                      priceRangeYuan:
                                          e.goodsMinPrice === e.goodsMaxPrice
                                              ? a.N.price(e.goodsMinPrice, 100)
                                              : a.N.price(e.goodsMinPrice, 100) + '-' + a.N.price(e.goodsMaxPrice, 100)
                                  })),
                                  hotSellRecommendSn: i,
                                  hotSellRequestId: r,
                                  hotSellListId: s,
                                  hotSellUseCache: false
                              }),
                              (that.hotSellParams = {
                                  requestId: r,
                                  listId: s
                              }))
                            : d &&
                              (null === (o = that.hotSellActicityList) || void 0 === o ? void 0 : o.length) > 0 &&
                              that.s({
                                  hotSellActicityList: [],
                                  hotSellRecommendSn: '',
                                  hotSellRequestId: '',
                                  hotSellListId: '',
                                  hotSellUseCache: false
                              });
                    }
                );
            }
        }),
        updateListItem(a) {
            var { index: i, parentOrderSn: r, payload: s } = a;
            var { orderMap: o, orderIdList: n } = this;
            var d = r || n[i];
            if (d) {
                var l = e(e({}, o[d]), s);
                this.s(t({}, 'orderMap.' + d, l));
            }
        },
        qQ() {
            this._as('135', ['hotSellActicityList', 'hotSellRecommendSn', 'hotSellRequestId', 'hotSellListId']);
        },
        getCacheData() {
            var t;
            if (this.showHotSell) {
                var a = this._at('135');
                return a
                    ? e(
                          e({}, a.renderCache),
                          {},
                          {
                              hotSellActicityList: ((null === (t = a.renderCache) || void 0 === t ? void 0 : t.hotSellActicityList) || []).map((t) =>
                                  e(
                                      e({}, t),
                                      {},
                                      {
                                          goodsPic: ''
                                      }
                                  )
                              ),
                              hotSellUseCache: true
                          }
                      )
                    : {};
            }
        },
        hideSkeletonImg() {
            this.s({
                showSkeletonImg: false
            });
        },
        nC(e) {
            var { timeKey: i } = (0, a.g)(e);
            this.logData = Object.assign(this.logData || {}, t({}, i, Date.now()));
        },
        qR: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/platform_subsidy/v2/query_coupon_list_from_person_center',
                        $e: true,
                        $c: true,
                        $s: true,
                        data: {
                            size: 5,
                            offset: 0,
                            couponStatus: 1
                        }
                    })
                    .catch(a.e),
                function (i) {
                    return (0, a.A)(a.aX, function (r) {
                        var s = ((0, a.k)(i, 'result.couponList') || [])
                            .filter((e) => !(!e.ownerAvatar || !e.ownerUserNo))
                            .map((t) => {
                                var { effectiveTimeEnd: i, couponAmount: s } = t;
                                return e(
                                    e({}, t),
                                    {},
                                    {
                                        couponAmount: a.N.price(s, 100),
                                        expired: i - r < 86400000
                                    }
                                );
                            });
                        var o = s.findIndex((e) => e.expired);
                        if (o > 0) {
                            var n = s[o];
                            s.splice(o, 1);
                            s.unshift(n);
                        }
                        var d = s.length > 5 ? s.slice(0, 5) : s;
                        if (s.length) {
                            that.$impr({
                                page_el_sn: u.couponNotice
                            });
                        }
                        that.s({
                            couponList: d,
                            serverTime: r
                        });
                    });
                }
            );
        }),
        qS() {
            var { couponList: e, currentNotice: t } = this;
            this.qT(e[t]);
            this.$click({
                page_el_sn: 9346032
            });
        },
        qT(e) {
            var { activityNo: t, ownerUserNo: i } = e || {};
            t
                ? (0, a.O)({
                      url: a.L.activity,
                      params: {
                          collection_activity_no: t
                      }
                  })
                : i &&
                  (0, a.O)({
                      url: a.L.captain,
                      params: {
                          user_no: i
                      }
                  });
            this.$addNextShowCallback(() => {
                this.qR();
            });
        },
        handleAcgNicknameDialog(e) {
            var { index: t, item: i } = (0, a.g)(e);
            this.s({
                selectIndex: t,
                selectItem: i,
                showOrderNicknameDialog: true
            });
        },
        qU() {
            this.s({
                showOrderNicknameDialog: false
            });
        },
        modifyAcgNickname(e) {
            var { nickname: t } = (0, a.g)(e);
            var { selectIndex: i } = this;
            this.s({
                showOrderNicknameDialog: false
            });
            this.updateListItem({
                index: i,
                payload: {
                    acgExclusiveNickName: t
                }
            });
        },
        qV(e) {
            var t = e.detail.current;
            this.s({
                currentNotice: t
            });
        }
    }
});
</script>
<style></style>
