<template>
    <view>
        <r style="display: contents">
            <el usePlace title="选择通知对象"></el>
            <v class="glp">
                <v class="aw2">
                    <v @tap.native="showSelectGoodsPanel" class="glq note-people">
                        <v class="t">商品名称</v>
                        <v class="glr">
                            <v class="cqk">{{ goodsDisplayLabel }}</v>
                            <v class="d"></v>
                        </v>
                    </v>
                    <v @tap.native="showSelectDateTime" class="glq note-datetime">
                        <v class="t">订单时间</v>
                        <v class="glr">
                            <v class="cqk">{{ dateDisplayLabel }}</v>
                            <v class="d"></v>
                        </v>
                    </v>
                    <v @tap.native="showSelectOrderTypePanel" class="glq">
                        <v class="t">订单状态</v>
                        <v class="glr">
                            <v class="cqk">{{ buyersListMap[shipStatus].labelText }}</v>
                            <v class="d"></v>
                        </v>
                    </v>
                    <v class="glq" v-if="isJoinOrderRecordExist">
                        <v class="glu">
                            <v class="t">过滤拼团未成功的订单</v>
                            <v class="m2">开启后，拼团未成功的团员不会显示在通知对象中</v>
                        </v>
                        <v class="glv">
                            <switch
                                @change="onSwitchFilterGroupBuyOrder"
                                :checked="filterGroupingOrder"
                                class="deu"
                                color="#07C160"
                                :disabled="buyersListMap[shipStatus].loading"
                            ></switch>
                        </v>
                    </v>
                </v>
                <ty @onCheckboxChange="checkboxChange" @onLoadMore="getDeliveryInformList" :buyersListMap="buyersListMap" :key="shipStatus"></ty>
            </v>
            <v class="tt" v-if="buyersListMap[shipStatus].hasLoad && buyersListMap[shipStatus].membersList.length === 0">
                <bw hintText="暂无数据"></bw>
            </v>
            <v class="bis"></v>
            <t></t>
            <v class="ha">
                <v class="dd">
                    <v @tap.native="handleSelectAll" class="c3w">
                        <v :class="'vr ' + (buyersListMap[shipStatus].selectAll ? 'lz' : '')"></v>
                        <text>全选</text>
                    </v>
                    <v @tap.native="handleSubmit" :class="'hk ' + (buyersListMap[shipStatus].curNoticeCount <= 0 ? 'c9p' : '')">
                        确定(已选{{ buyersListMap[shipStatus].curNoticeCount }}人)
                    </v>
                </v>
                <t></t>
            </v>
            <tx :allOrderSelectedTimeData="allOrderSelectedTimeData" @hide="hideDateTimeContainer" @submit="confirmDateTimeContainer" :show="showDateTimeContainer"></tx>
            <t0
                @close="hideSelectGoodsPanel"
                @handleSearchGoods="handleSearchGoods"
                @handleSelect="handleGoodsSelect"
                @handleSelectAllGoods="handleSelectAllGoods"
                @handleSubmit="selectedGoodsSubmit"
                @handleTapSelectAllShowGoods="handleTapSelectAllShowGoods"
                :goodsSearchInput="goodsSearchInput"
                :selectAllGoods="selectAllGoods"
                :selectAllShowGoods="selectAllShowGoods"
                :selectedGoodsList="goodsList"
                :show="showGoodsListPanle"
                :showGoodsIdMap="showGoodsIdMap"
            ></t0>
            <tz
                @onClose="hideSelectOrderTypePanel"
                @onSelect="handleSelectOrderStatus"
                :list="ORDER_STATUS_KEY_LIST"
                :selectedId="shipStatus"
                v-if="selectOrderStatusPanelVisible"
            ></tz>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var a = require('../../../c');
var s = require('../../$/a5');
var i = require('../../c');
var r = i.aE.reduce(
    (e, a) =>
        Object.assign(
            e,
            t({}, a.id, {
                membersList: [],
                banMembersList: [],
                curNoticeCount: 0,
                maxNoticeCount: 0,
                pageNumber: 1,
                loading: false,
                hasMore: true,
                hasLoad: false,
                selectAll: false,
                labelText: a.text,
                fetchParams: a.fetchParams
            })
        ),
    {}
);
(0, s.p)({
    mixins: [i.aF],
    pageProperties: i.aG,
    data: {
        ORDER_STATUS_KEY_LIST: i.aE,
        trackingInfo: {
            SELECT_GOODS: 3714191,
            SELECT_DATE: 3714192,
            SELECT_ALL_MEMBERS: 3714193,
            CONFIRM: 3714194
        },
        collectionNo: 0,
        shipStatus: i.aE[0].id,
        noticeChannel: i.aH.SERVICE,
        startOrderTime: null,
        endOrderTime: null,
        expressType: null,
        showDateTimeContainer: false,
        dateDisplayLabel: '全部日期',
        showGoodsListPanle: false,
        goodsList: [],
        showGoodsIdMap: null,
        goodsSearchInput: '',
        goodsDisplayLabel: '全部',
        selectAllShowGoods: true,
        selectAllGoods: true,
        buyersListMap: (0, a.dB)(r),
        allOrderSelectedTimeData: {},
        GROUP_STATUS: i.G,
        filterGroupingOrder: false,
        isJoinOrderRecordExist: false
    },
    onLoad(e) {
        var { collectionNo: t, expressType: a, noticeChannel: s } = e || {};
        this.setData(
            {
                collectionNo: t,
                expressType: parseInt(a, 10),
                noticeChannel: parseInt(s, 10)
            },
            () => {
                this.initData();
            }
        );
    },
    onLoadNoLogin() {
        this.getDeliveryInformList = (0, a.t)(this.getDeliveryInformList);
    },
    onUnload() {
        a.J.cancel(170);
    },
    checkboxChange(e) {
        var { detail: t = {} } = void 0 === e ? {} : e;
        var { index: a, checked: s } = t;
        var { buyersListMap: i, shipStatus: r } = this;
        i[r].membersList[a].checked = !s;
        if (s) {
            i[r].curNoticeCount = i[r].curNoticeCount - 1;
            i[r].banMembersList.push(i[r].membersList[a]);
        } else {
            i[r].curNoticeCount = i[r].curNoticeCount + 1;
            var o = i[r].banMembersList.filter((e) => e !== i[r].membersList[a]);
            i[r].banMembersList = o;
        }
        i[r].selectAll = i[r].curNoticeCount === i[r].maxNoticeCount;
        this.setData({
            buyersListMap: this.buyersListMap
        });
    },
    handleSelectAll: (0, a._)(function () {
        var { buyersListMap: e, shipStatus: t, trackingInfo: s } = this;
        var i = e[t].membersList;
        if (!(i.length <= 0)) {
            (0, a.y)({
                page_el_sn: s.SELECT_ALL_MEMBERS
            });
            var r = !e[t].selectAll;
            i.forEach((e) => {
                if (e.noticeCount < e.maxNoticeCount) {
                    e.checked = r;
                }
            });
            e[t].banMembersList = [];
            e[t].selectAll = r;
            e[t].curNoticeCount = r ? e[t].maxNoticeCount : 0;
            this.setData({
                buyersListMap: e
            });
            return (0, a.f)();
        }
        (0, a.h)({
            title: '暂无团员可选择',
            icon: 'none'
        });
    }),
    initData() {
        a.J.listen(170, (a) => {
            var { allHadSelectedData: s } = a;
            if (s.hasSelected) {
                var { goodsList: i } = a.allHadSelectedData;
                var r = i.reduce((e, a) => Object.assign(e, t({}, a.skuId, true)), {});
                this.setData(
                    e(
                        e({}, a.allHadSelectedData),
                        {},
                        {
                            showGoodsIdMap: r
                        }
                    )
                );
            } else {
                this.getDeliveryInformList();
                this.getGoodsList();
            }
        });
        this.initGroupBuyStatus();
    },
    getDeliveryInformList: (0, a._)(function () {
        var that = this;
        return (0, a.o)(
            function () {
                var {
                    collectionNo: s,
                    noticeChannel: r,
                    startOrderTime: o,
                    endOrderTime: l,
                    expressType: n,
                    shipStatus: d,
                    goodsList: c,
                    buyersListMap: u,
                    filterGroupingOrder: h = false
                } = that;
                if (!u[d].loading && u[d].hasMore) {
                    u[d].loading = true;
                    that.setData({
                        buyersListMap: u
                    });
                    (0, a.i)({
                        mask: true
                    });
                    var m = c.filter((e) => !!e.isGoodsSelected);
                    var L = u[d].fetchParams;
                    return (0, a.f)(
                        that.$baseRequest(
                            e(
                                e({}, i.aI),
                                {},
                                {
                                    data: e(
                                        {
                                            page: u[d].pageNumber,
                                            size: 40,
                                            startOrderTime: o,
                                            endOrderTime: l,
                                            activityNo: s,
                                            noticeChannel: r,
                                            expressType: n,
                                            filterGroupingOrder: h,
                                            goodsIds: m.length === c.length ? [] : m.map((e) => e.goodsId)
                                        },
                                        L
                                    )
                                }
                            )
                        ),
                        function (e) {
                            var { result: s = {} } = e;
                            var { orderInformList: i } = s;
                            var r = u[d].hasLoad;
                            var o = s.canNoticeCount;
                            var l = r ? u[d].selectAll : i.length > 0;
                            var n = r ? u[d].curNoticeCount : o;
                            var c = i.map((e) => that.formatOrderInform(e, l));
                            var h = u[d].membersList.concat(c);
                            Object.assign(u[d], {
                                membersList: h,
                                banMembersList: u[d].banMembersList || [],
                                curNoticeCount: n,
                                maxNoticeCount: o,
                                pageNumber: u[d].pageNumber + 1,
                                loading: false,
                                hasMore: 40 === i.length,
                                hasLoad: true,
                                selectAll: l
                            });
                            that.setData({
                                buyersListMap: u
                            });
                            (0, a.j)();
                        }
                    );
                }
            },
            function () {
                (0, a.j)(true);
                var { buyersListMap: e, shipStatus: s } = that;
                e[s].loading = false;
                that.setData({
                    buyersListMap: e
                });
            }
        );
    }),
    confirmDateTimeContainer(e) {
        var { dateDisplayLabel: t, realStartDateStamp: s, realEndDateStamp: i } = e.detail;
        this.setData(
            {
                allOrderSelectedTimeData: e.detail,
                showDateTimeContainer: false,
                dateDisplayLabel: t,
                startOrderTime: s,
                endOrderTime: i,
                buyersListMap: (0, a.dB)(r)
            },
            () => {
                this.getDeliveryInformList();
            }
        );
    },
    handleSelectOrderStatus(e) {
        this.hideSelectOrderTypePanel();
        var t = e.detail;
        var { buyersListMap: a } = this;
        this.setData(
            {
                shipStatus: t
            },
            () => {
                a[t].hasLoad || this.getDeliveryInformList();
            }
        );
    },
    selectedGoodsSubmit() {
        this.checkSelectedList() ||
            this.setData(
                {
                    buyersListMap: (0, a.dB)(r)
                },
                () => {
                    this.getDeliveryInformList();
                    this.hideSelectGoodsPanel();
                    this.getSelectedGoodsCellText();
                }
            );
    },
    handleSubmit() {
        var {
            buyersListMap: e,
            shipStatus: t,
            goodsDisplayLabel: s,
            goodsList: i,
            dateDisplayLabel: r,
            selectAllGoods: o,
            startOrderTime: l,
            endOrderTime: n,
            allOrderSelectedTimeData: d,
            trackingInfo: c,
            filterGroupingOrder: u = false
        } = this;
        if (!(e[t].curNoticeCount > 0)) {
            return (0, a.h)({
                title: '请选择通知对象',
                icon: 'none'
            });
        }
        (0, a.y)({
            page_el_sn: c.CONFIRM
        });
        var h = i.filter((e) => !!e.isGoodsSelected);
        var m = {
            buyersListMap: e,
            shipStatus: t,
            goodsDisplayLabel: s,
            goodsList: i,
            dateDisplayLabel: r,
            selectAllGoods: o,
            startOrderTime: l,
            endOrderTime: n,
            hadSelectedGoodsList: h,
            allOrderSelectedTimeData: d,
            filterGroupingOrder: u,
            orderStatusParams: e[t].fetchParams
        };
        a.J.trigger(150, {
            allHadSelectedData: m
        });
        (0, a.dy)();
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
.glp .aw2 {
    background-color: #fff;
    color: #151516;
    margin-bottom: 24rpx;
    overflow: hidden;
}
.glp .aw2 .glq {
    align-items: center;
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.glp .aw2 .glq:not(:last-child) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.glp .aw2 .glq .t {
    color: #151516;
    font-size: 32rpx;
}
.glp .aw2 .glq .glr {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
}
.glp .aw2 .glq .glr .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/38ae.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.glp .aw2 .glu .t {
    line-height: 1;
}
.glp .aw2 .glu .m2 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    padding-top: 14rpx;
}
.ha {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    padding: 24rpx 32rpx;
    position: fixed;
    width: 100%;
}
.ha .dd {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.ha .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d38b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 36rpx;
    width: 36rpx;
}
.ha .vr.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b744.png.slim.png');
}
.ha .c3w {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
}
.ha .c3w text {
    margin-left: 12rpx;
}
.ha .hk {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 422rpx;
}
.ha .c9p {
    background: rgba(7, 193, 96, 0.3);
}
.bis {
    height: 134rpx;
    width: 100%;
}
</style>
