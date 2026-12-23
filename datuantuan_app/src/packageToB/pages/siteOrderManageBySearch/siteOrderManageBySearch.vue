<template>
    <view>
        <r style="display: contents">
            <v @touchend.native="$onPageViewTouchEnd" class="be5">
                <el usePlace title="自提点商品核销"></el>
                <v class="fwv">
                    <by
                        autoFocus
                        @onSearch="handleSearch"
                        inputClass="search-input"
                        placeholder="搜索收货人姓名/手机号查看订单"
                        placeholderStyle="color: #9c9c9c"
                        searchClass="aea"
                        :searchValue="searchValue"
                        :supportList="[ORDER_SEARCH_CONDITION.ALL, ORDER_SEARCH_CONDITION.PHONE, ORDER_SEARCH_CONDITION.NAME]"
                    ></by>
                </v>
                <block v-if="searchValue">
                    <v class="cgv">
                        <e
                            useNew
                            @tap.native="handleChangeNav($event, { elSn: TAB_BAR_TRACK[item], value: item })"
                            :data-el-sn="TAB_BAR_TRACK[item]"
                            :data-value="item"
                            :log="TAB_BAR_TRACK[item]"
                            observerClass="gta"
                            style="flex: 1"
                            v-for="(item, index) in navList"
                            :key="index"
                        >
                            <v :class="'cgw ' + (selectedNavKey === item ? 'cgx' : '')">
                                {{ orderNavInfo[item].name }}{{ selectedNavKey === item ? orderNavInfo[item].count : '' }}
                            </v>
                        </e>
                    </v>
                    <vb
                        @showSiteSelectPanel="showSiteSelectPanel"
                        @showTimePanel="showTimePanel"
                        :changeTimePanelVisible="changeTimePanelVisible"
                        :endDateStr="endDateStr"
                        :selectedSite="selectedSite"
                        :siteSelectPanelVisible="siteSelectPanelVisible"
                        :startDateStr="startDateStr"
                        :timeLabel="timeLabel"
                    ></vb>
                    <v class="list-container" v-if="firstLoaded && orderList.length > 0">
                        <v class="aj6">
                            <s @loadMore="loadListData" :hasMore="hasMore" :loading="loading" noMoreText="">
                                <v class="ach" v-for="(list, index) in orderList" :key="index">
                                    <in
                                        canForwardActivity
                                        isSiteCommission
                                        @onOrderInfoChange="handleOrderInfoChange"
                                        @onSelectChange="handleSelectChange"
                                        :controlInfo="tools.getSelectOrder(selectOrderMap, item.parentOrderSn)"
                                        :info="item"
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
                    <block v-if="orderList.length > 0">
                        <t :deltaHeight="164"></t>
                        <v class="ha">
                            <v class="cy6">
                                <e
                                    useNew
                                    @tap.native="handleShowConfirmDialog($event, { elSn: trackingData.submitBtn })"
                                    :data-el-sn="trackingData.submitBtn"
                                    :log="trackingData.submitBtn"
                                    observerClass="aa"
                                    style="flex: 1"
                                >
                                    确认核销({{ selectedNumber }}个商品)
                                </e>
                            </v>
                            <t></t>
                        </v>
                    </block>
                </block>
            </v>
            <io
                @onClose="handleCloseConfirmDialog"
                @onConfirm="handleSubmit"
                :hasGroupOrder="hasGroupOrder"
                :manageParentOrderList="manageParentOrderList"
                v-if="showConfirmDialog"
            ></io>
            <vc @change="Yt" @close="Ys" :selectedSiteNo="selectedSite.siteNo" :show="siteSelectPanelVisible"></vc>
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
var e = require('../../../@babel/runtime/a');
var t = require('../../../c');
var i = require('../../c');
var s = require('../../$/hi');
var a = {
    submitBtn: 8396183,
    tab_end: 8396186,
    tab_part: 8396185,
    tab_waiting: 8396184
};
(0, t.f_)({
    behaviors: [i.db],
    pageProperties: i.eb,
    data: {
        trackingData: a,
        TAB_BAR_TRACK: e(e(e({}, s.V.WAITING, a.tab_waiting), s.V.PART, a.tab_part), s.V.END, a.tab_end),
        ORDER_SEARCH_CONDITION: t.cG,
        selectedSite: {
            siteNo: '',
            siteName: ''
        },
        siteSelectPanelVisible: false
    },
    methods: {
        onSignIn() {
            var e;
            var { site_no: t, site_name: i } = this.$query || {};
            this.s({
                ready: true,
                selectedSite: {
                    siteNo: t,
                    siteName: i
                }
            });
            null === (e = this.e6) || void 0 === e || e.call(this);
            this.queryMyAdminPerm();
        },
        handleSearch(e) {
            var { value: i, type: s } = (0, t.g)(e);
            this.ix(i, s);
            if (i) {
                this.reloadList();
            }
        },
        showSiteSelectPanel() {
            this.s({
                siteSelectPanelVisible: true
            });
        },
        Ys() {
            this.s({
                siteSelectPanelVisible: false
            });
        },
        Yt(e) {
            var { siteInfo: i } = (0, t.g)(e);
            this.s({
                selectedSite: i
            });
            this.reloadList();
        },
        handleChangeTime(e) {
            var t;
            null === (t = this.onTimeChange) || void 0 === t || t.call(this, e);
            this.reloadList();
        },
        getExtraListParams() {
            var e;
            var { selectedSite: t } = this;
            return Object.assign(
                {
                    selfSiteNo: t.siteNo,
                    commissionType: 1
                },
                null === (e = this.e7) || void 0 === e ? void 0 : e.call(this)
            );
        },
        onSubmitSuccess() {
            setTimeout(() => {
                this.reloadList(false);
            }, 1000);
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
.fwv {
    position: relative;
}
.aea,
.fwv {
    background-color: #fff;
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
.list-container {
    margin: 24rpx 24rpx 0;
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
    padding: 24rpx 32rpx;
}
.ha .aa {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 36rpx;
    height: 90rpx !important;
    line-height: 90rpx;
}
</style>
