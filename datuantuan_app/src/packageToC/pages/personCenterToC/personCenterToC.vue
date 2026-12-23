<template>
    <view>
        <r style="display: contents">
            <v @touchend.native="$onPageViewTouchEnd" class="g7c" :style="style.attachCssVars({ isAcgTheme: subActivityType === 9 })">
                <el usePlace title="我的"></el>
                <v class="be0" v-if="organizer.userNo">
                    <cs
                        :collectionActivityNo="collectionActivityNo"
                        :publicNumber="ACTION_PROP.MY_ORDER_LIST_OF_ACTIVITY"
                        :refresh="organizer.userNo"
                        :userNo="organizer.userNo"
                    ></cs>
                </v>
                <v class="dy">
                    <v class="fo">
                        <a :src="organizer.avatar || 'wx/f49c'" vClass="h"></a>
                        <v class="a9l" v-if="organizer.userName">{{ organizer.userName }}</v>
                    </v>
                    <v class="g7d" v-if="vipInfo.visible || pointMallInfo.visible">
                        <jn @goToMyMemberCard="_g" @goToPointMall="_h" :pointMallEntryInfo="pointMallInfo" :vipEntryInfo="vipInfo"></jn>
                    </v>
                </v>
                <v class="chl">
                    <v
                        @tap.native="handleTabChange($event, { tabKey: tab.tabKey })"
                        :class="'tab-item ' + (tab.tabKey === activeTabKey ? 'lz' : '')"
                        :data-tab-key="tab.tabKey"
                        v-for="(tab, index) in TABS"
                        :key="index"
                    >
                        <v class="eje">{{ tab.tabDesc }}</v>

                        <v class="aku" v-if="tab.isUnPaid && hasUnPaidOrder"></v>
                    </v>
                </v>
                <block v-if="activeTabKey === TAB_KEY.ORDER || activeTabKey === TAB_KEY.TO_PAY">
                    <v class="acj" v-if="orderList && orderList.length > 0">
                        <s @loadMore="loadOrderList" :hasMore="hasMore" :loading="pageLoading" noMoreText="" :rootMargin="250">
                            <v class="ads" :data-index="index" v-for="(item, index) in orderList" :key="index">
                                <b2
                                    fromMyOrderList
                                    needAutoSendCard
                                    @onPublishShareOrder="onPublishShareOrder"
                                    @remark="selectEditRemark"
                                    @remove="qO"
                                    @update="updateOrderListItem"
                                    :ignoreEmoji="$gray.orderListIgnoreEmoji"
                                    :index="index"
                                    :item="item"
                                    :showActivity="false"
                                    :tracking="trackingInfo"
                                ></b2>
                            </v>
                        </s>
                        <v class="cbl g7p">
                            <v class="g7q">
                                <text>没找到订单？试试</text>
                                <text @tap.stop.prevent="forwardToMyOrderList" class="cbm">查看全部</text>
                            </v>
                        </v>
                    </v>
                    <v class="k0" v-else>
                        <v class="cbl">
                            <v class="tt">
                                <bw
                                    hintText=""
                                    type="order"
                                    :url="
                                        subActivityType === 9
                                            ? 'https://promotion.pddpic.com/promo/ktt/wx/34e8.png.slim.png'
                                            : 'https://promotion.pddpic.com/promo/ktt/wx/5a3a.png.slim.png'
                                    "
                                ></bw>
                            </v>
                            <v class="g7q">
                                <text>没找到订单？试试</text>
                                <text @tap.stop.prevent="forwardToMyOrderList" class="cbm">查看全部</text>
                            </v>
                        </v>
                    </v>
                </block>
                <block v-else-if="activeTabKey === TAB_KEY.COUPON">
                    <v class="g7n">
                        <v
                            @tap.native="_i($event, { couponStatus: item.status })"
                            :class="'g7o ' + (activeCouponStatus === item.status ? 'lz' : '')"
                            :data-coupon-status="item.status"
                            v-for="(item, index) in COUPON_STATUS_TAGS"
                            :key="index"
                        >
                            {{ item.statusDesc }}
                        </v>
                    </v>
                    <v class="a7y" v-if="couponList && couponList.length > 0">
                        <s @loadMore="Y4" :hasMore="hasMore" :loading="pageLoading" noMoreText="" :rootMargin="250">
                            <vg hideUseBtn :item="item" v-for="(item, index) in couponList" :key="index"></vg>
                        </s>
                    </v>
                    <v class="k0" v-else>
                        <v class="c8m d7t">
                            <v class="tt">
                                <bw
                                    hintText="暂无优惠"
                                    type="goods"
                                    :url="
                                        subActivityType === 9
                                            ? 'https://promotion.pddpic.com/promo/ktt/wx/5266.png.slim.png'
                                            : 'https://promotion.pddpic.com/promo/ktt/wx/5a3a.png.slim.png'
                                    "
                                ></bw>
                            </v>
                        </v>
                    </v>
                </block>
                <f6 customLoad :TRACKING_INFO="TRACKING_INFO" :collectionActivityNo="collectionActivityNo" externalClass="g05" id="hot-sell-block" v-if="collectionActivityNo"></f6>
                <t
                    v-if="
                        hasActivity ||
                        (activeTabKey === TAB_KEY.ORDER && orderList.length) ||
                        (activeTabKey === TAB_KEY.COUPON && couponList.length) ||
                        activityFeedList.length ||
                        (hotFeedsInited && hasMoreHotFeeds)
                    "
                ></t>
            </v>
            <ct @close="hideRemarkDialog" @submit="submitRemark" :isModify="!!selectItem.buyerMemo" :remark="selectItem.buyerMemo" v-if="remarkDialogVisible"></ct>
            <cs
                @closeDialog="closeDialog"
                :collectionActivityNo="collectionActivityNo"
                :publicNumber="publicNumber"
                :refresh="dialogShow"
                :userNo="selectItem.ownerUserNo"
                v-if="selectItem.ownerUserNo || dialogShow"
            ></cs>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var i = require('../../$/ju');
var a = require('../../$/i7');
var r = require('../../c');
var o = require('../../$/ll');
var n = require('../../$/ig');
var s = require('../../$/ih');
var u = require('../../$/f9');
var c = require('../../$/km');
var l = {
    ORDER: 1,
    COUPON: 2,
    TO_PAY: 3
};
var d = [
    {
        tabKey: l.ORDER,
        tabDesc: '跟团订单'
    },
    {
        tabKey: l.TO_PAY,
        tabDesc: '待支付',
        isUnPaid: true
    },
    {
        tabKey: l.COUPON,
        tabDesc: '跟团优惠'
    }
];
var v = d.filter((t) => (null == t ? void 0 : t.tabKey) !== l.TO_PAY);
(0, e.f_)({
    pageProperties: {
        page_sn: 85010,
        page_name: 'ktt_person_center_to_c'
    },
    behaviors: [e.e9, e.ea, e.fc],
    initProperties: {
        pageNumber: 1,
        query: {},
        offset: void 0
    },
    data: {
        POINT_MALL_STATUS: n.P,
        VIP_STATUS_MAP: s.V,
        ACTION_PROP: e.bJ,
        publicNumber: e.bJ.INDEX_ORDER,
        dialogShow: false,
        trackingInfo: {
            groupBuyShareBtn: 4960545,
            closeOrderBtn: 4962096,
            goPayBtn: 4962116,
            closeOrderReason: 4962244
        },
        TRACKING_INFO: {
            HOT_FEED_ITEM_IMPR: 5458606,
            HOT_FEED_ITEM_CLICK: 5458607
        },
        pageLoading: true,
        status: '',
        hasMore: true,
        orderList: [],
        isCaptain: false,
        selectItem: {},
        selectIndex: -1,
        ActivityStatus: e.M,
        collectionActivityNo: '',
        orderTab: true,
        couponTab: false,
        vipInfo: {},
        pointMallInfo: {},
        hasUnPaidOrder: false,
        TAB_KEY: l,
        TABS: v,
        COUPON_STATUS_TAGS: u.C,
        activeTabKey: d[0].tabKey,
        activeCouponStatus: e.ee.UNUSED,
        couponList: [],
        subActivityType: e.S.NORMAL,
        $gray: {
            orderListIgnoreEmoji: false
        },
        organizer: {}
    },
    methods: {
        onSign: (0, e._)(function (t) {
            if (void 0 === t) {
                t = {};
            }
            var that = this;
            var a = (null == t ? void 0 : t.collection_activity_no) || '';
            that.query = {
                collectionActivityNo: a
            };
            if (9 === Number(null == t ? void 0 : t.sub_activity_type)) {
                (0, e.b5)((0, e.eN)(true));
                that.s({
                    subActivityType: 9
                });
            }
            that.s({
                activeTabKey: +t.tab_key || d[0].tabKey
            });
            (0, e.g2)();
            return (0, e.a8)(that.initData());
        }),
        initData: (0, e._)(function () {
            var that = this;
            that.s({
                pageLoading: true,
                collectionActivityNo: that.query.collectionActivityNo
            });
            that.$showLoading({
                title: '加载中'
            });
            that.s({
                TABS: d
            });
            return (0, e.f)(that.loadActivityInfo(), function () {
                return (0, e.f)(that._e(), function () {
                    that._d();
                    that._f();
                    that.$hideLoading();
                    that.s({
                        pageLoading: false
                    });
                    that.reloadHotFeeds();
                });
            });
        }),
        reloadHotFeeds() {
            var t;
            var e;
            null === (e = null === (t = this.zpSelectComponent('#hot-sell-block')) || void 0 === t ? void 0 : t.reloadHotFeeds) || void 0 === e || e.call(t);
        },
        loadActivityInfo: (0, e._)(function () {
            var i;
            var r = false;
            var that = this;
            var { collectionActivityNo: n } = that.query;
            return (0, e.n)(
                (0, e.o)(
                    function () {
                        return (0, e.f)(
                            (0, e.b)(
                                t(
                                    t({}, a.g),
                                    {},
                                    {
                                        data: {
                                            collectionActivityNo: n
                                        }
                                    }
                                )
                            ),
                            function (t) {
                                i = t;
                            }
                        );
                    },
                    function () {
                        (0, e.h)({
                            title: '团购不存在',
                            icon: 'none'
                        });
                        return (0, e.f)((0, e.cP)(1000), function () {
                            getCurrentPages().length > 1
                                ? (0, e.dy)()
                                : (0, e.O)({
                                      url: e.L.index
                                  });
                            r = true;
                        });
                    }
                ),
                function (t) {
                    if (r) {
                        return t;
                    }
                    var { organizer: a, subActivityType: n } = (i && (null == i ? void 0 : i.result)) || {};
                    if (9 === n) {
                        (0, e.b5)((0, e.eN)(true));
                    }
                    that.s({
                        organizer: a || {},
                        isCaptain: (0, e.cf)((a || {}).userNo),
                        subActivityType: n
                    });
                }
            );
        }),
        _c() {
            var { activeTabKey: t, subActivityType: i } = this;
            return t === l.TO_PAY ? (i === e.S.ACG_GOODS ? r.ag : r.ah) : c.o;
        },
        _d: (0, e._)(function () {
            var that = this;
            var { collectionActivityNo: a } = that.query;
            return (0, e.G)(
                (0, e.o)(function () {
                    var { subActivityType: o } = that;
                    var n = o === e.S.ACG_GOODS ? r.ag : r.ah;
                    return (0, e.f)(
                        that.$baseRequest(
                            t(
                                t({}, n),
                                {},
                                {
                                    data: {
                                        activityNo: a,
                                        pageSize: 1,
                                        pageNumber: 1
                                    }
                                }
                            )
                        ),
                        function (t) {
                            var a = (0, e.k)(t, 'result.list') || [];
                            that.s({
                                hasUnPaidOrder: a.length > 0
                            });
                        }
                    );
                }, e.q)
            );
        }),
        loadOrderList: (0, e._)(function () {
            var that = this;
            var { collectionActivityNo: a } = that.query;
            var r = 1 === that.pageNumber;
            return (0, e.G)(
                (0, e.o)(function () {
                    return (0, e.f)(
                        (0, e.b)(
                            t(
                                t({}, that._c()),
                                {},
                                {
                                    data: {
                                        activityNo: a,
                                        pageSize: 10,
                                        pageNumber: that.pageNumber++
                                    }
                                }
                            )
                        ),
                        function (t) {
                            var a = ((0, e.k)(t, 'result.list') || []).map(e.ec);
                            var o = {};
                            o.hasMore = !!a.length;
                            o.orderList = r ? a : (that.orderList || []).concat(a);
                            that.s(o);
                        }
                    );
                }, e.q)
            );
        }),
        _e() {
            var { activeTabKey: t } = this;
            this.s({
                hasMore: true
            });
            t === l.COUPON ? ((this.offset = 0), this.Y4()) : ((this.pageNumber = 1), this.loadOrderList());
        },
        Y4: (0, e._)(function () {
            var that = this;
            var { collectionActivityNo: r } = that.query;
            var { activeCouponStatus: o } = that;
            var n = 0 === that.offset;
            return (0, e.f)(
                (0, e.b)(
                    t(
                        t({}, i.q),
                        {},
                        {
                            data: {
                                activityNo: r,
                                size: 10,
                                offset: that.offset,
                                couponStatus: o
                            }
                        }
                    )
                ).catch(e.e),
                function (t) {
                    var i = (0, e.k)((t = t || {}), 'result.couponList') || [];
                    var r = (0, e.k)(t, 'result.offset') || [];
                    var s = (0, e.k)(t, 'result.hasMore') || false;
                    var u = i
                        .map((t) => that.formatCoupon(t, o))
                        .filter(
                            (t) =>
                                !(n ? [] : that.couponList).find((e) => {
                                    var { couponId: i } = e;
                                    return i === t.couponId;
                                })
                        );
                    that.s({
                        couponList: (n ? [] : that.couponList).concat(u),
                        hasMore: s
                    });
                    if (r) {
                        that.offset = r;
                    }
                }
            );
        }),
        _f: (0, e._)(function () {
            var that = this;
            var { organizer: i = {}, isCaptain: a } = that;
            var { collection_activity_no: r } = that.$query;
            return (0, e.f)((0, o.q)(a, i.userNo, r), function (e) {
                if (e) {
                    that.s({
                        vipInfo: e.vipEntryInfo,
                        pointMallInfo: e.pointMallEntryInfo
                    });
                }
            });
        }),
        selectEditRemark(t) {
            var { item: i, index: a } = (0, e.g)(t);
            this.s({
                selectIndex: a,
                selectItem: i
            });
            this._aR();
        },
        submitRemark: (0, e._)(function (t) {
            var that = this;
            var { remark: a } = t.detail;
            var { selectIndex: r, selectItem: o } = that;
            var { parentOrderSn: n } = o;
            return (0, e.f)(
                that._aS({
                    remark: a,
                    parentOrderSn: n
                }),
                function (t) {
                    if (t) {
                        that.updateListItem({
                            index: r,
                            payload: {
                                buyerMemo: a
                            }
                        });
                        that.updatePublicNumberGuide(e.bJ.INDEX_COMMENT_DIALOG);
                    }
                }
            );
        }),
        hideRemarkDialog() {
            this.s({
                selectIndex: -1
            });
            this._aT();
        },
        updatePublicNumberGuide(t) {
            this.s({
                dialogShow: true,
                publicNumber: t
            });
        },
        closeDialog() {
            this.s({
                dialogShow: false
            });
        },
        forwardToMyOrderList() {
            (0, e.O)({
                url: e.L.myOrderList
            });
        },
        onShareAppMessage(t) {
            var i = (0, e.g)(t, 'info');
            return e.gk.call(
                this,
                {},
                {
                    shareinfo: i
                }
            );
        },
        _g() {
            var {
                organizer: { userNo: t },
                vipInfo: i
            } = this;
            if (i.vipRuleStatus === s.V.OPEN && t) {
                (0, e.O)({
                    url: e.L.myMembershipCards,
                    params: {
                        group_owner_user_no: t
                    }
                });
            }
        },
        _h() {
            var {
                organizer: { userNo: t },
                pointMallInfo: i
            } = this;
            if (i.status === n.P.OPEN && t) {
                (0, e.T)({
                    pageName: 'ktt_point_mall',
                    params: {
                        owner_user_no: t
                    }
                });
            }
        },
        handleTabChange(t) {
            var { tabKey: i } = (0, e.g)(t);
            var { activeTabKey: a } = this;
            if (i !== a) {
                this.s({
                    activeTabKey: i
                });
                if (i !== l.COUPON) {
                    this._d();
                }
                this._e();
            }
        },
        _i(t) {
            var { couponStatus: i } = (0, e.g)(t);
            var { activeCouponStatus: a } = this;
            if (i !== a) {
                this.s({
                    activeCouponStatus: i
                });
                this._e();
            }
        },
        qO(t) {
            var { index: i } = (0, e.g)(t);
            var { orderList: a } = this;
            a.splice(i, 1);
            this.s({
                orderList: a
            });
        }
    }
});
</script>
<style>
.g7c {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
.g7c .g7d {
    background-color: #fff;
    margin-top: 24rpx;
}
.g7c .dy {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.g7c .dy .fo {
    align-items: center;
    display: flex;
}
.g7c .dy .h {
    border-radius: 12rpx;
    height: 80rpx;
    width: 80rpx;
}
.g7c .dy .a9l {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 40rpx;
    margin-left: 24rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 550rpx;
}
.g7c .chl {
    align-items: stretch;
    background-color: #fff;
    display: flex;
    height: 96rpx;
    width: 100%;
}
.g7c .chl .tab-item {
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    width: 50%;
}
.g7c .chl .tab-item,
.g7c .chl .tab-item .eje {
    align-items: center;
    height: 100%;
    justify-content: center;
    position: relative;
}
.g7c .chl .tab-item .eje {
    display: inline-flex;
}
.g7c .chl .tab-item.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.g7c .chl .tab-item.lz .eje::after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 100%;
}
.g7c .chl .tab-item .aku {
    background-color: #ff6722;
    border-radius: 50%;
    height: 18rpx;
    position: absolute;
    right: 60rpx;
    top: 20rpx;
    width: 18rpx;
}
.g7c .g7n {
    align-items: center;
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 20rpx 32rpx;
    width: 100%;
}
.g7c .g7n .g7o {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #9c9c9c;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
    width: 218rpx;
}
.g7c .g7n .g7o.lz {
    background-color: rgba(var(--theme-color-green-a), var(--theme-color-green-b), var(--theme-color-green-c), 0.08);
    color: var(--theme-color-green, #07c160);
}
.g7c .acj {
    padding: 24rpx 24rpx 0;
}
.g7c .a7y {
    padding: 0 24rpx;
}
.g7c .ads:not(:first-child) {
    padding-top: 24rpx;
}
.g7c .k0 {
    align-items: center;
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: center;
    padding-bottom: 40rpx;
    padding-top: 32rpx;
}
.g7c .k0 .d7t {
    display: flex;
    height: 300rpx;
    position: relative;
    width: 300rpx;
}
.g7c .cbl {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-direction: column;
    font-size: 24rpx;
    justify-content: center;
    padding-bottom: 10rpx;
}
.g7c .cbl.g7p {
    padding-top: 32rpx;
}
.g7c .cbl .g7q {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    justify-content: center;
    padding-bottom: 10rpx;
}
.g7c .cbl .g7q .cbm {
    color: #0076ff;
}
.g05 {
    margin-top: 24rpx;
}
.tt {
    height: 300rpx;
    position: relative;
    width: 300rpx;
}
.cbm {
    color: #0076ff;
}
</style>
