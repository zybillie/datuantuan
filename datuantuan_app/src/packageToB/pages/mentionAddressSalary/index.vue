<template>
    <view>
        <r style="display: contents">
            <el usePlace title="自提点佣金支出"></el>
            <v class="gm2">
                <v class="d_-" v-if="bonusPercentConfig">
                    <v class="d-a">本团购自提点佣金方式：{{ bonusPercentConfig }}%提成/单</v>
                </v>
                <v class="gm3">
                    <v class="cvu">
                        <v class="gm4">
                            {{ manageNum }}
                            <v class="gm5">人</v>
                        </v>
                        <v class="gm6">自提点管理员</v>
                    </v>
                    <v class="cvu">
                        <v class="gm4">
                            {{ orderTotalAmount }}
                            <v class="gm5">元</v>
                        </v>
                        <v class="gm6">订单总金额</v>
                    </v>
                    <v class="cvu">
                        <v class="gm4">
                            {{ bonusOut }}
                            <v class="gm5">元</v>
                        </v>
                        <v class="gm6">奖励支出</v>
                    </v>
                </v>
                <v class="gm8">
                    <v
                        @tap.native="handleClickFilterTab($event, { index })"
                        :class="'cp5 ' + (item.isSelected ? 'lz' : '')"
                        :data-index="index"
                        v-for="(item, index) in filterTabMapList"
                        :key="index"
                    >
                        <v class="d4">{{ item.label }}</v>

                        <v class="gm9">
                            <v :class="'aw7 ' + (item.isSelected && item.sortOrder === SORT_ORDER.INCREASE ? 'lz' : '')"></v>
                            <v :class="'aw6 ' + (item.isSelected && item.sortOrder === SORT_ORDER.DECREASE ? 'lz' : '')"></v>
                        </v>
                    </v>
                </v>
                <v class="gm_">
                    <s
                        @loadMore="getMentionCaptainList"
                        exClsNoMoreClass="b52"
                        :hasMore="hasMoreMentionCaptainList"
                        :loading="mentionCaptainListLoading"
                        :noMoreBgColor="'transparent'"
                        noMoreText="没有更多了～"
                    >
                        <v class="gm-" v-for="(item, index) in mentionCaptainList" :key="index">
                            <v class="a68">{{ item.siteName }}</v>

                            <v class="alu">
                                <v class="lj">当前自提点管理员：</v>
                                <g externalClass="bd9" :src="item.avatar"></g>
                                <v class="j2">{{ ownSellRecord.nickname }}</v>
                            </v>

                            <v class="bf0">
                                <v class="gna">
                                    <v class="ka">{{ item.orderCnt }}</v>
                                    <v class="gnb">订单数</v>
                                </v>
                                <v class="gna">
                                    <v class="ka">
                                        <v class="a4o">¥</v>
                                        {{ item.orderTotalAmount }}
                                    </v>
                                    <v class="gnb">订单总额</v>
                                </v>
                                <v
                                    @tap.native="nvToMentionAdminCommissionDetail($event, { siteNo: item.siteNo, userNo: item.userNo })"
                                    class="gna"
                                    :data-site-no="item.siteNo"
                                    :data-user-no="item.userNo"
                                >
                                    <v class="ka">
                                        <v class="a4o">¥</v>
                                        {{ item.bonusOut }}
                                    </v>
                                    <v class="gnb">
                                        佣金
                                        <v class="ajo">明细</v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </s>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var i = require('../../$/a5');
require('../../../n/bh/a');
var e = require('../../c');
var n = (t) => t;
var a = {
    INCREASE: 1,
    DECREASE: 2
};
var o = [
    {
        label: '订单金额',
        type: 1,
        sortOrder: a.DECREASE,
        isSelected: true
    },
    {
        label: '订单数量',
        type: 2,
        sortOrder: a.DECREASE,
        isSelected: false
    }
];
(0, i.p)({
    pageNum: 1,
    pageSize: 999999,
    pageProperties: e.bl,
    data: {
        SORT_ORDER: a,
        filterTabMapList: (0, t.dB)(o),
        mentionCaptainList: [],
        hasMoreMentionCaptainList: true,
        mentionCaptainListLoading: false,
        curDimension: o[0].type,
        curSortOrder: o[0].sortOrder,
        collectionActivityNo: ''
    },
    onLoad(t) {
        var { manage_num: i = 0, order_total_amount: e = 0, bonus_out: n = 0, bonus_percent_config: a = '', collection_activity_no: o = '' } = this.$query;
        this.setData({
            manageNum: i,
            orderTotalAmount: e,
            bonusOut: n,
            bonusPercentConfig: a,
            collectionActivityNo: o
        });
        this.getMentionCaptainList().catch((t) => {});
    },
    onUnload() {
        t.J.cancel(158);
    },
    handleClickFilterTab(i) {
        var { index: e } = (0, t.g)(i);
        this.changeSortOrderOrDimension(e);
        this.setData({
            hasMoreMentionCaptainList: true
        });
        this.pageNum = 1;
        this.getMentionCaptainList();
    },
    changeSortOrderOrDimension(t) {
        var { filterTabMapList: i } = this;
        i.forEach((i, e) => {
            if (e === t) {
                if (i.isSelected) {
                    i.sortOrder = i.sortOrder === a.DECREASE ? a.INCREASE : a.DECREASE;
                }
                i.isSelected = true;
            } else {
                i.isSelected = false;
            }
        });
        this.setData({
            filterTabMapList: i,
            curDimension: i[t].type,
            curSortOrder: i[t].sortOrder
        });
    },
    getMentionCaptainList: (0, t._)(function () {
        var that = this;
        var { mentionCaptainListLoading: a, hasMoreMentionCaptainList: o, curDimension: r, curSortOrder: s, mentionCaptainList: c = [], collectionActivityNo: l } = that;
        if (!a && o) {
            that.setData({
                mentionCaptainListLoading: true
            });
            return (0, t.G)(
                (0, t.o)(
                    function () {
                        return (0, t.f)(
                            (0, e.bn)({
                                data: {
                                    activityNo: l,
                                    sortByColumn: r,
                                    sortType: s
                                }
                            }),
                            function (t) {
                                var { list: e } = t;
                                var a = e.map(n);
                                var o = {};
                                1 === that.pageNum ? (o.mentionCaptainList = a) : (o.mentionCaptainList = c.concat(a));
                                a.length < that.pageSize ? (o.hasMoreMentionCaptainList = false) : (that.pageNum++, (o.hasMoreMentionCaptainList = true));
                                o.mentionCaptainListLoading = false;
                                that.setData(o);
                            }
                        );
                    },
                    function () {
                        that.setData({
                            mentionCaptainListLoading: false
                        });
                    }
                )
            );
        }
    }),
    nvToMentionAdminCommissionDetail(i) {
        var { userNo: n, siteNo: a } = (0, t.g)(i);
        (0, t.O)({
            url: t.L.commissionDetail,
            params: {
                user_no: n,
                site_no: a,
                collection_activity_no: this.collectionActivityNo,
                sense_type: e.bm.MENTION
            }
        });
    }
});
</script>
<style>
.gm2 .d_- {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.gm2 .d_- .d-a {
    color: #ff7300;
    font-size: 28rpx;
    line-height: 28rpx;
    max-width: 646rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.gm3 {
    background-color: #fff;
    height: 164rpx;
    justify-content: space-around;
    margin-bottom: 24rpx;
}
.gm3,
.gm3 .cvu {
    align-items: center;
    display: flex;
}
.gm3 .cvu {
    flex: 1;
    flex-direction: column;
    justify-content: flex-start;
    line-height: 1;
}
.gm3 .cvu .gm4 {
    color: #ff6722;
    font-size: 40rpx;
    font-weight: 700;
}
.gm3 .cvu .gm4 .gm5 {
    display: inline-block;
    font-size: 24rpx;
    margin-left: -10rpx;
}
.gm3 .cvu .gm6 {
    color: #9c9c9c;
    font-size: 28rpx;
    padding-top: 20rpx;
}
.gm8 {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 92rpx;
}
.gm8,
.gm8 .cp5 {
    align-items: center;
    display: flex;
}
.gm8 .cp5 {
    flex: 1;
    justify-content: center;
}
.gm8 .cp5:not(:last-child) {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
}
.gm8 .cp5 .d4 {
    color: #58595b;
    font-size: 28rpx;
}
.gm8 .cp5 .gm9 {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 20rpx;
    justify-content: space-between;
    margin-left: 8rpx;
}
.gm8 .cp5 .gm9 .aw7 {
    border-color: transparent transparent #ccc;
    border-style: solid;
    border-width: 0 7rpx 8rpx;
    height: 0;
    width: 0;
}
.gm8 .cp5 .gm9 .aw7.lz {
    border-color: transparent transparent var(--theme-color-green, #07c160);
}
.gm8 .cp5 .gm9 .aw6 {
    border-color: #ccc transparent transparent;
    border-style: solid;
    border-width: 8rpx 7rpx 0;
    height: 0;
    width: 0;
}
.gm8 .cp5 .gm9 .aw6.lz {
    border-color: var(--theme-color-green, #07c160) transparent transparent;
}
.gm8 .cp5.lz .d4 {
    color: var(--theme-color-green, #07c160);
}
.gm_ {
    background-color: #fff;
    padding: 32rpx 32rpx 0;
}
.gm_ .b52 {
    padding: 48rpx 0 !important;
}
.gm_ .gm- {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
}
.gm_ .gm-:not(:first-child) {
    margin-top: 24rpx;
}
.gm_ .gm- .a68 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 28rpx;
    font-size: 30rpx;
    height: 94rpx;
    line-height: 94rpx;
    max-width: 600rpx;
    overflow: hidden;
    padding: 0 30rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.gm_ .gm- .alu {
    align-items: center;
    display: flex;
    padding: 32rpx 32rpx 0;
}
.gm_ .gm- .alu .lj {
    color: #58595b;
    flex: none;
    font-size: 28rpx;
    line-height: 28rpx;
}
.gm_ .gm- .alu .bd9 {
    border-radius: 4rpx;
    flex: none;
    height: 48rpx;
    margin-right: 12rpx;
    width: 48rpx;
}
.gm_ .gm- .alu .j2 {
    color: #58595b;
    flex: none;
    font-size: 28rpx;
    line-height: 28rpx;
    max-width: 336rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gm_ .gm- .bf0 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 32rpx 0;
}
.gm_ .gm- .bf0 .gna {
    align-items: center;
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: center;
}
.gm_ .gm- .bf0 .gna .ka {
    color: #151516;
    font-size: 26rpx;
    line-height: 1;
}
.gm_ .gm- .bf0 .gna .ka .a4o {
    display: inline-block;
    font-size: 26rpx;
    line-height: 26rpx;
}
.gm_ .gm- .bf0 .gna .gnb {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.gm_ .gm- .bf0 .gna .gnb .ajo {
    border: 1px solid rgba(7, 193, 96, 0.4);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 22rpx;
    margin-left: 8rpx;
    padding: 6rpx 8rpx;
}
</style>
