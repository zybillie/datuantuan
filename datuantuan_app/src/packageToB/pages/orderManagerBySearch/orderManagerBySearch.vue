<template>
    <view>
        <r style="display: contents">
            <v @touchend.native="$onPageViewTouchEnd" class="be5">
                <el usePlace title="商品核销"></el>
                <v class="gs8" v-if="!isAll">
                    <v class="fwn" v-if="activityType === allActivityType.DISTRIBUTION || canShowExpressSelector">
                        <v @tap.native="openChangeOrderMask" class="tab-item" v-if="activityType === allActivityType.DISTRIBUTION">
                            <v class="btd">{{ selectActivity.label || '全部团长订单' }}</v>
                            <v class="aq2"></v>
                        </v>
                        <v @tap.native="openExpressSelector" class="tab-item" v-if="canShowExpressSelector">
                            <v class="btd">{{ selectExpress.displayName }}</v>
                            <v class="aq2"></v>
                        </v>
                    </v>
                    <v @tap.native="XW" class="gs9" v-if="isSiteCommission">
                        <v class="ge2">{{ selectExpress.siteName }}</v>
                        <v class="gs_"></v>
                    </v>
                    <v class="gs4" v-if="collectionNo">
                        <ur
                            :activityNo="collectionNo"
                            @allConfirm="XQ($event, { tagId: 'goodsSelectorComp' })"
                            @confirm="handleGoodsSelector($event, { tagId: 'goodsSelectorComp' })"
                            id="goodsSelectorComp"
                            :isSiteCommission="isSiteCommission"
                            :trackingData="trackingData.goodsSelector"
                        ></ur>
                    </v>
                </v>
                <v class="fwv">
                    <by @onSearch="handleSearch" inputClass="search-input" searchClass="aea" :searchValue="searchValue"></by>
                </v>
                <v class="cgv">
                    <v @tap.native="handleChangeNav($event, { value: item })" class="gta" :data-value="item" v-for="(item, index) in navList" :key="index">
                        <v :class="'cgw ' + (selectedNavKey === item ? 'cgx' : '')">
                            {{ orderNavInfo[item].name }}
                            <text v-if="selectedNavKey === item">{{ orderNavInfo[item].count }}</text>
                        </v>
                    </v>
                </v>
                <v class="cgy" v-if="isAll">
                    <v @tap.native="triggerExpressType" class="left">
                        <v class="r8">
                            <m :select="expressMention"></m>
                        </v>
                        <v class="d4">仅展示自提订单</v>
                        <v class="bc6"></v>
                    </v>
                    <v @tap.native="triggerOrderSort" class="right">
                        <v class="av9">
                            <b1
                                @showTimePanel="showTimePanel"
                                :changeTimePanelVisible="changeTimePanelVisible"
                                :endDateStr="endDateStr"
                                :filterList="['TIME']"
                                :startDateStr="startDateStr"
                                tabItemClass="giy"
                                tabsClass="gs-"
                                :timeLabel="timeLabel"
                            ></b1>
                        </v>
                        <v class="av9">
                            <v class="lj">下单时间</v>
                            <v class="ad6">
                                <v :class="'ad7 zt ' + (orderSort === 'asc' ? 'lz' : '')"></v>
                                <v :class="'ad7 x1 ' + (orderSort === 'desc' ? 'lz' : '')"></v>
                            </v>
                        </v>
                    </v>
                </v>
                <uy></uy>
                <v class="list-container" v-if="firstLoaded && orderList.length > 0">
                    <v class="aj6">
                        <s @loadMore="loadListData" :hasMore="hasMore" :loading="loading" noMoreText="">
                            <v class="ach" v-for="(list, index) in orderList" :key="index">
                                <in
                                    @onOrderInfoChange="handleOrderInfoChange"
                                    @onSelectChange="handleSelectChange"
                                    :canForwardActivity="isAll"
                                    :controlInfo="tools.getSelectOrder(selectOrderMap, item.parentOrderSn)"
                                    :info="item"
                                    :isSiteCommission="isSiteCommission"
                                    :item="item"
                                    v-for="(item, index1) in list"
                                    :key="index1"
                                ></in>
                            </v>
                        </s>
                    </v>
                </v>
                <v class="tt" v-else>
                    <bw hintText="暂无订单" type="order"></bw>
                </v>
                <t :deltaHeight="164"></t>
                <v class="ha">
                    <v class="cy6">
                        <block v-if="isAll">
                            <v @tap.native="handleShowConfirmDialog" class="d66">
                                <v class="e_">
                                    <v :class="'badge ' + (selectedNumber < 10 ? 'dij' : '')" v-if="selectedNumber">{{ selectedNumber }}</v>
                                </v>
                                <v class="qrcode-text">标记提货</v>
                            </v>
                            <v @tap.native="XU" class="awb">
                                <v class="cjw"></v>
                                <v class="qrcode-text">生成核销码</v>
                                <v @tap.native.stop.prevent="empty" class="q" v-if="bottomBubbleVisible">
                                    生成核销码后引导团员扫码核销
                                    <v @tap.native="XZ" class="g0"></v>
                                    <v class="ad7"></v>
                                </v>
                            </v>
                        </block>
                        <block v-else>
                            <v @tap.native="XU" class="d66" v-if="!isSiteCommission">
                                <v class="e_ bar"></v>
                                <v class="qrcode-text">生成核销码</v>
                            </v>
                            <v @tap.native="handleShowConfirmDialog" :class="'awb ' + (!isSiteCommission ? '' : 'gtb')">
                                {{ selectedNumber ? '确认核销(' + selectedNumber + '个商品)' : '请选择本次核销的商品' }}
                            </v>
                        </block>
                    </v>
                    <t></t>
                </v>
            </v>
            <ut
                showSiteCancelNumber
                :activityNo="collectionNo"
                @change="onAddressSiteChange"
                @close="closeChangeCommissionSiteDrawer"
                :selectAddress="selectExpress"
                :show="changeCommissionSiteDrawerVisible"
                v-if="isSiteCommission && !isAll"
            ></ut>
            <io
                @onClose="handleCloseConfirmDialog"
                @onConfirm="handleSubmit"
                :goodsInfoMap="goodsInfoMap"
                :hasGroupOrder="hasGroupOrder"
                :manageOrderInfo="manageOrderInfo"
                :manageParentOrderList="manageParentOrderList"
                :showActivity="isAll"
                v-if="showConfirmDialog"
            ></io>
            <uw :activityNo="collectionNo" @onClose="XR" @onConfirm="XS" v-if="showConfirmAllDialog"></uw>
            <ux :activityNo="collectionNo" @cancel="XV" :show="isShowCodeMenuPanel" v-if="ready"></ux>
            <us
                :activityNo="collectionNo"
                @changeActivityNo="changeActivityNo"
                @close="closeChangeOrderMask"
                :selectActivity="selectActivity"
                :show="showChangeOrderMask"
                v-if="activityType === allActivityType.DISTRIBUTION"
            ></us>
            <uo
                showSiteCancelNumber
                :activityNo="collectionNo"
                @change="onExpressChange($event, { tagId: 'expressSelectorComp' })"
                @close="closeExpressSelector($event, { tagId: 'expressSelectorComp' })"
                :expressList="expressList"
                :helpSellActivityNo="helpSellActivityNo"
                id="expressSelectorComp"
                :selectExpress="selectExpress"
                :show="showExpressSelector"
                v-if="canShowExpressSelector && collectionNo"
            ></uo>
            <b3
                @changeTime="handleChangeTime($event, { tagId: 'change-time-panel' })"
                @close="e8($event, { tagId: 'change-time-panel' })"
                id="change-time-panel"
                :show="changeTimePanelVisible"
            ></b3>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var s = require('../../../c');
var i = require('../../$/hi');
var t = require('../../c');
require('../../../n/bh/a');
(0, s.f_)({
    behaviors: [t.db],
    pageProperties: t.dc,
    initProperties: {
        defaultExpress: t.cS,
        goodsSelectorComp: null
    },
    data: {
        showConfirmAllDialog: false,
        qrCodeData: null,
        DEFAULT_HELP_SELL_ACTIVITY_LABEL: t.D,
        skuIdList: [],
        allConfirmTime: 0,
        isShowCodeMenuPanel: false,
        isMention: false,
        isAll: true,
        collectionNo: '',
        showChangeOrderMask: false,
        selectActivity: {},
        helpSellActivityNo: '',
        helpSellUserNo: '',
        activityType: 0,
        selectExpress: t.cS,
        allActivityType: s.cm,
        isSiteCommission: false,
        changeCommissionSiteDrawerVisible: false,
        hasGroupOrder: false,
        trackingData: t.d8,
        expressMention: true,
        orderSort: 'asc',
        bottomBubbleVisible: false
    },
    methods: {
        onSignIn() {
            var { collection_no: e, is_mention: s, activity_type: i, has_group_order: o, is_site_commission: r } = this.$query || {};
            var l = !e;
            this.defaultExpress = t.cS;
            this.s({
                ready: true,
                collectionNo: e,
                isMention: !!s,
                isAll: l,
                activityType: +i,
                hasGroupOrder: !!o,
                isSiteCommission: !!r
            });
            l || r || this.XP();
            this.XX({
                resetDate: !!l
            });
            this.queryMyAdminPerm();
            this.XY();
        },
        openChangeOrderMask() {
            this.s({
                showChangeOrderMask: true
            });
        },
        closeChangeOrderMask() {
            this.s({
                showChangeOrderMask: false
            });
        },
        XP: (0, s._)(function () {
            var that = this;
            var { collectionNo: o } = that;
            if (o) {
                return (0, s.G)(
                    (0, s.o)(function () {
                        return (0, s.f)(
                            (0, t.c)({
                                data: {
                                    activity_no: o,
                                    filter_help_sell: 0
                                }
                            }),
                            function (o) {
                                var { expressStatsList: r = [] } = o || {};
                                if (r && r.length > 0) {
                                    var l = 1 === r.length && r[0].expressType === s.bE.mention;
                                    var a = r.length > 1 || l;
                                    if (l) {
                                        that.defaultExpress = e(
                                            e({}, t.cS),
                                            {},
                                            {
                                                displayName: '全部自提点'
                                            }
                                        );
                                    }
                                    that.s({
                                        expressList: r,
                                        selectExpress: that.defaultExpress,
                                        canShowExpressSelector: a
                                    });
                                }
                            }
                        );
                    }, s.q)
                );
            }
        }),
        openExpressSelector() {
            this.s({
                showExpressSelector: true
            });
        },
        onExpressChange(e) {
            var s = e.detail;
            this.s(
                {
                    selectExpress: s,
                    skuIdList: []
                },
                () => {
                    this.XX({
                        searchShowLoading: false,
                        clearSearchValue: true
                    });
                }
            );
        },
        closeExpressSelector() {
            this.s({
                showExpressSelector: false
            });
        },
        changeActivityNo(e) {
            var { item: i } = (0, s.g)(e);
            var { activityNo: t, helpSellUserNo: o } = i;
            this.s(
                {
                    selectActivity: i,
                    helpSellActivityNo: t || '',
                    helpSellUserNo: o || '',
                    skuIdList: []
                },
                () => {
                    this.XX({
                        searchShowLoading: false,
                        clearSearchValue: true
                    });
                }
            );
            this.closeChangeOrderMask();
        },
        onPullDownRefresh() {
            this.s({
                helpSellActivityNo: '',
                helpSellUserNo: '',
                selectActivity: {},
                selectExpress: this.defaultExpress,
                selectedNavKey: i.V.WAITING
            });
            this.XX({
                clearSearchValue: true,
                resetDate: this.isAll
            });
            setTimeout(() => {
                uni.stopPullDownRefresh();
            });
        },
        handleSearch(e) {
            var { value: i, type: t } = (0, s.g)(e);
            this.ix(i, t);
            this.XX();
        },
        XQ(e) {
            this.$click({
                page_el_sn: t.d8.verifyAllBtn
            });
            var { allConfirmTime: s } = e.detail;
            this.s({
                showConfirmAllDialog: true,
                allConfirmTime: s
            });
        },
        XR() {
            this.s({
                showConfirmAllDialog: false
            });
        },
        XS: (0, s._)(function () {
            var that = this;
            return (0, s.o)(
                function () {
                    that.$showLoading({
                        mask: true
                    });
                    return (0, s.f)(
                        that.$baseRequest(
                            e(
                                e({}, t.dd),
                                {},
                                {
                                    data: {
                                        activityNo: that.collectionNo,
                                        verifyTime: that.allConfirmTime || Date.now()
                                    }
                                }
                            )
                        ),
                        function (e) {
                            that.$hideLoading();
                            var { errorCode: s } = e || {};
                            if (1000000 !== s) {
                                throw e;
                            }
                            that.XR();
                            that.$showToast({
                                title: '核销完成'
                            });
                            that.onSubmitSuccess();
                        }
                    );
                },
                function (e) {
                    that.$hideLoading();
                    that.$showToast({
                        title: e.errorMsg || '系统错误'
                    });
                }
            );
        }),
        XT(e) {
            if (void 0 === e) {
                e = {};
            }
            if (this.collectionNo) {
                this.goodsSelectorComp || (this.goodsSelectorComp = this.zpSelectComponent('#goodsSelectorComp'));
                var { collectionNo: s, selectExpress: i, helpSellActivityNo: t, helpSellUserNo: o } = this;
                this.s({
                    skuIdList: []
                });
                this.goodsSelectorComp.fetchGoodsData({
                    activityNo: s,
                    selectExpress: i,
                    helpSellActivityNo: t,
                    helpSellUserNo: o,
                    config: e
                });
            }
        },
        handleGoodsSelector(e) {
            var { skuIdList: i, needFetch: t } = (0, s.g)(e);
            this.s({
                skuIdList: i
            });
            this.ix();
            if (t) {
                this.reloadList();
            }
        },
        XU() {
            this.s({
                isShowCodeMenuPanel: true
            });
        },
        XV() {
            this.s({
                isShowCodeMenuPanel: false
            });
        },
        XW() {
            this.s({
                changeCommissionSiteDrawerVisible: true
            });
        },
        closeChangeCommissionSiteDrawer() {
            this.s({
                changeCommissionSiteDrawerVisible: false
            });
        },
        onAddressSiteChange(e) {
            var { site: s } = e.detail;
            this.s(
                {
                    selectExpress: s,
                    skuIdList: []
                },
                () => {
                    this.XX({
                        searchShowLoading: false,
                        clearSearchValue: true
                    });
                }
            );
        },
        handleChangeTime(e) {
            var s;
            null === (s = this.onTimeChange) || void 0 === s || s.call(this, e);
            this.reloadList();
        },
        XX: (0, s._)(function (e) {
            var i;
            var t;
            var { searchShowLoading: o = true, clearSearchValue: r = false, resetDate: l = false } = void 0 === e ? {} : e;
            var that = this;
            if (r) {
                that.ix();
            }
            null === (i = that.XT) || void 0 === i || i.call(that);
            return (0, s.d)(
                function () {
                    if (l) {
                        return (0, s.a8)(null === (t = that.e6) || void 0 === t ? void 0 : t.call(that));
                    }
                },
                function () {
                    that.reloadList(o);
                }
            );
        }),
        getExtraListParams() {
            var e;
            var {
                selectExpress: i,
                skuIdList: t,
                collectionNo: o,
                helpSellUserNo: r,
                helpSellActivityNo: l,
                isSiteCommission: a,
                isAll: n,
                expressMention: h,
                orderSort: c
            } = this;
            var d = {
                activityNo: o,
                expressType: i.expressType,
                selfSiteNo: i.siteNo,
                skuIdList: t,
                commissionType: a ? 1 : null
            };
            if (r && l) {
                Object.assign(d, {
                    helpSellActivityNo: l,
                    helpSellUserNo: r
                });
            }
            if (n) {
                Object.assign(d, null === (e = this.e7) || void 0 === e ? void 0 : e.call(this), {
                    expressType: h ? s.bE.mention : d.expressType,
                    orderSort: c
                });
            }
            return d;
        },
        onSubmitSuccess() {
            setTimeout(() => {
                this.XX({
                    searchShowLoading: false
                });
            }, 1000);
        },
        triggerExpressType() {
            this.s({
                expressMention: !this.expressMention
            });
            this.reloadList(true);
        },
        triggerOrderSort() {
            this.s({
                orderSort: 'asc' === this.orderSort ? 'desc' : 'asc'
            });
            this.reloadList(true);
        },
        XY() {
            if (this.isAll) {
                s.w.getStorageSync('hide_order_manage_bubble') ||
                    this.s({
                        bottomBubbleVisible: true
                    });
            }
        },
        empty() {},
        XZ() {
            s.w.setStorageSync('hide_order_manage_bubble', true);
            this.s({
                bottomBubbleVisible: false
            });
        }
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
.be5 {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.gs8 .gs9 {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
    line-height: 1;
}
.gs8 .gs9 .ge2 {
    max-width: 470rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gs8 .gs9 .gs_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6897.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.fwv {
    position: relative;
}
.aea,
.fwv {
    background-color: #fff;
}
.cgy {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 22rpx 32rpx;
}
.cgy,
.cgy .left {
    align-items: center;
    display: flex;
}
.cgy .left .r8 {
    padding-right: 8rpx;
}
.cgy .left .d4 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
.cgy .left .bc6 {
    background-color: rgba(0, 0, 0, 0.08);
    height: 26rpx;
    margin-left: 32rpx;
    width: 1px;
}
.cgy .right,
.cgy .right .av9 {
    align-items: center;
    display: flex;
}
.cgy .right .av9:not(:first-child) {
    margin-left: 64rpx;
}
.cgy .right .gs- {
    border: none;
}
.cgy .right .gs- .giy {
    height: auto;
    padding: 0;
    width: auto;
}
.cgy .right .lj {
    color: #07c160;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-right: 8rpx;
}
.cgy .right .ad6 .ad7 {
    border-color: transparent;
    border-style: solid;
    border-width: 8rpx 7rpx;
}
.cgy .right .ad6 .ad7.zt {
    border-bottom-color: #ccc;
    border-top: none;
    margin-bottom: 4rpx;
}
.cgy .right .ad6 .ad7.zt.lz {
    border-bottom-color: var(--theme-color-green, #07c160);
}
.cgy .right .ad6 .ad7.x1 {
    border-bottom: none;
    border-top-color: #ccc;
}
.cgy .right .ad6 .ad7.x1.lz {
    border-top-color: var(--theme-color-green, #07c160);
}
.cgv {
    background-color: #fff;
    box-shadow: 0 1px 0 0#f4f4f4;
    justify-content: space-around;
    position: relative;
    text-align: center;
}
.cgv,
.cgv .gta {
    align-items: center;
    display: flex;
}
.cgv .gta {
    flex: 1;
    justify-content: center;
}
.cgv .gta .cgw {
    height: 90rpx;
    line-height: 90rpx;
}
.cgv .gta .cgw.cgx {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.cgv .gta .cgw.cgx::after {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 3rpx;
    bottom: 0;
    content: '';
    height: 2px;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 100%;
}
.cgv .gta .cgw text {
    font-size: 24rpx;
}
.list-container {
    margin: 16rpx 24rpx 0;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    height: auto;
    left: 0;
    position: fixed;
    right: 0;
    text-align: center;
}
.ha .cy6 {
    display: flex;
    padding: 24rpx 24rpx 24rpx 0;
}
.ha .awb {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    position: relative;
    width: 544rpx;
}
.ha .awb.gtb {
    margin-left: 24rpx;
    width: 702rpx;
}
.ha .awb .cjw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/02ec.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    height: 34rpx;
    margin-right: 8rpx;
    transform: translateY(-1px);
    width: 34rpx;
}
.ha .awb .q {
    align-items: center;
    background: #333;
    border-radius: 6rpx 8rpx;
    color: #fff;
    display: flex;
    flex-wrap: nowrap;
    font-size: 24rpx;
    height: 40rpx;
    left: 50%;
    line-height: 24rpx;
    padding: 8rpx;
    position: absolute;
    text-align: center;
    top: 0;
    transform: translate(-50%, calc(-100% - 14rpx));
    white-space: nowrap;
}
.ha .awb .q .g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7c29.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    flex-shrink: 0;
    height: 28rpx;
    padding-left: 4rpx;
    width: 28rpx;
}
.ha .awb .q .ad7 {
    border-color: #333 transparent transparent;
    border-style: solid;
    border-width: 9rpx 12rpx;
    bottom: 0;
    left: 50%;
    position: absolute;
    transform: translate(-50%, 15rpx);
}
.d66 {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    font-size: 22rpx;
    justify-content: center;
    line-height: 1;
}
.d66 .e_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c2d6.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    height: 52rpx;
    margin-bottom: 4rpx;
    position: relative;
    width: 52rpx;
}
.d66 .e_.bar {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1445.png.slim.png');
}
.d66 .e_ .badge {
    align-items: center;
    background: #fa5151;
    border: 2rpx solid #fff;
    border-radius: 20rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 40rpx;
    justify-content: center;
    line-height: 1;
    min-width: 40rpx;
    padding: 0 10rpx;
    position: absolute;
    right: 18rpx;
    top: 16rpx;
    transform: translate(100%, -100%);
}
.d66 .e_ .badge.dij {
    padding: 0;
    width: 40rpx;
}
.fwn {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    height: 98rpx;
}
.fwn,
.fwn .tab-item {
    display: flex;
    justify-content: center;
}
.fwn .tab-item {
    align-items: center;
    flex-shrink: 0;
    padding: 32rpx;
    width: 50%;
}
.fwn .tab-item .aq2 {
    flex-shrink: 0;
}
.fwn .btd {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.aq2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cba0.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.gs4 {
    background: #fff;
    width: 100%;
}
</style>
