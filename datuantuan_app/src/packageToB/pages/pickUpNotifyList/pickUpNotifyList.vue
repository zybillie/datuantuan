<template>
    <view>
        <r style="display: contents">
            <el usePlace title="选择通知对象"></el>
            <v class="gl_">
                <v class="aw2">
                    <v @tap.native="openPickUpAddress" class="glq note-address" v-if="isMention">
                        <v class="t">自提点</v>
                        <v class="glr">
                            <v class="address-hint-text">{{ addressHintText }}</v>
                            <v class="d"></v>
                        </v>
                    </v>
                    <v @tap.native="showSelectGoodsPanel" class="glq note-people">
                        <v class="t">商品名称</v>
                        <v class="glr">
                            {{ goodsDisplayLabel }}
                            <v class="d"></v>
                        </v>
                    </v>
                    <v @tap.native="showSelectDateTime" class="glq note-datetime">
                        <v class="t">订单时间</v>
                        <v class="glr">
                            <v class="gls">{{ dateDisplayLabel }}</v>
                            <v class="d"></v>
                        </v>
                    </v>
                    <v @tap.native="showSelectOrderTypePanel" class="glq">
                        <v class="t">订单状态</v>
                        <v class="glr">
                            <v class="cqk">{{ buyersListMap[currentVerificationStatus].labelText }}</v>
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
                                :disabled="buyersListMap[currentVerificationStatus].loading"
                            ></switch>
                        </v>
                    </v>
                </v>
                <ty @onCheckboxChange="checkboxChange" @onLoadMore="getPickUpInformList" :buyersListMap="buyersListMap" :key="currentVerificationStatus"></ty>
            </v>
            <v class="tt" v-if="buyersListMap[currentVerificationStatus].hasLoad && buyersListMap[currentVerificationStatus].membersList.length === 0">
                <bw hintText="暂无数据"></bw>
            </v>
            <v class="bis"></v>
            <t></t>
            <v class="ha">
                <v class="dd">
                    <v @tap.native="handleSelectAll" class="c3w">
                        <v :class="'vr ' + (buyersListMap[currentVerificationStatus].selectAll ? 'lz' : '')"></v>
                        <text>全选</text>
                    </v>
                    <v @tap.native="handleSubmit" :class="'hk ' + (buyersListMap[currentVerificationStatus].curNoticeCount <= 0 ? 'c9p' : '')">
                        确定(已选{{ buyersListMap[currentVerificationStatus].curNoticeCount }}人)
                    </v>
                </v>
                <t></t>
            </v>
            <u7
                @close="closePickUpAddress"
                @submitAddress="submitAddress"
                :collectionNo="collectionNo"
                :selectAllSite="selectAllSite"
                :show="showPickUpAddress"
                :siteNoList="siteNoList"
                v-if="isMention && ready && collectionNo"
            ></u7>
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
                :selectedId="currentVerificationStatus"
                v-if="selectOrderStatusPanelVisible"
            ></tz>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var s = require('../../../c');
var i = require('../../$/a5');
var a = require('../../c');
var r = a.aE.reduce(
    (e, s) =>
        Object.assign(
            e,
            t({}, s.id, {
                membersList: [],
                banMembersList: [],
                curNoticeCount: 0,
                maxNoticeCount: 0,
                pageNo: 1,
                loading: false,
                hasMore: true,
                hasLoad: false,
                selectAll: false,
                labelText: s.text,
                fetchParams: s.fetchParams
            })
        ),
    {}
);
(0, i.p)({
    mixins: [a.aF],
    pageProperties: a.dA,
    data: {
        ORDER_STATUS_KEY_LIST: a.aE,
        expressType: null,
        EXPRESS_TYPE: s.bE,
        trackingInfo: {
            SELECT_SITE: 3714297,
            SELECT_GOODS: 3714298,
            SELECT_DATE: 3714299,
            SELECT_ALL_MEMBERS: 3714300,
            CONFIRM: 3714301
        },
        currentVerificationStatus: a.aE[0].id,
        noticeChannel: 1,
        collectionNo: '',
        isMention: false,
        showPickUpAddress: false,
        showDateTimeContainer: false,
        showGoodsListPanle: false,
        informMembersPageSize: 40,
        goodsList: [],
        showGoodsIdMap: null,
        goodsSearchInput: '',
        goodsDisplayLabel: '全部',
        selectAllShowGoods: true,
        selectAllGoods: true,
        siteNoList: [],
        selectAllSite: true,
        addressHintText: '全部',
        dateDisplayLabel: '全部日期',
        startOrderTime: null,
        endOrderTime: null,
        buyersListMap: (0, s.dB)(r),
        allOrderSelectedTimeData: {},
        GROUP_STATUS: a.G,
        filterGroupingOrder: false,
        isJoinOrderRecordExist: false
    },
    onLoad(e) {
        var { collectionNo: t, expressType: i, noticeChannel: a, is_site_commission: r } = e || {};
        this.setData(
            {
                noticeChannel: a,
                collectionNo: t,
                expressType: parseInt(i, 10),
                isSiteCommission: !!parseInt(r)
            },
            () => {
                if (this.expressType === s.bE.mention) {
                    this.setData({
                        isMention: true
                    });
                }
                this.initData();
            }
        );
    },
    onLoadNoLogin() {
        this.getPickUpInformList = (0, s.t)(this.getPickUpInformList);
    },
    onUnload() {
        s.J.cancel(170);
    },
    initData() {
        var that = this;
        s.J.listen(170, function (s) {
            if (void 0 === s) {
                s = {};
            }
            var { allHadSelectedData: a } = s;
            if (a.hasSelected) {
                var { goodsList: r } = s.allHadSelectedData;
                var o = r.reduce((e, s) => Object.assign(e, t({}, s.skuId, true)), {});
                that.setData(
                    e(
                        e({}, s.allHadSelectedData),
                        {},
                        {
                            ready: true,
                            showGoodsIdMap: o
                        }
                    )
                );
            } else {
                that.setData({
                    ready: true
                });
                that.getPickUpInformList();
                that.getGoodsList();
            }
        });
        this.initGroupBuyStatus();
    },
    confirmDateTimeContainer(e) {
        var { dateDisplayLabel: t, realStartDateStamp: i, realEndDateStamp: a } = e.detail;
        this.setData(
            {
                allOrderSelectedTimeData: e.detail,
                showDateTimeContainer: false,
                dateDisplayLabel: t,
                startOrderTime: i,
                endOrderTime: a,
                buyersListMap: (0, s.dB)(r)
            },
            () => {
                this.getPickUpInformList();
            }
        );
    },
    handleSubmit: (0, s.t)(
        (0, s._)(function (e) {
            var {
                buyersListMap: t,
                currentVerificationStatus: i,
                goodsDisplayLabel: a,
                goodsList: r,
                dateDisplayLabel: o,
                addressHintText: n,
                selectAllGoods: l,
                startOrderTime: d,
                endOrderTime: c,
                selectAllSite: u,
                allOrderSelectedTimeData: m,
                trackingInfo: h,
                siteNoList: L,
                filterGroupingOrder: p = false
            } = this;
            var S = r.filter((e) => !!e.isGoodsSelected);
            var b = t[i].fetchParams;
            if (!(t[i].curNoticeCount <= 0)) {
                (0, s.y)({
                    page_el_sn: h.CONFIRM
                });
                var g = {
                    buyersListMap: t,
                    currentVerificationStatus: i,
                    goodsDisplayLabel: a,
                    goodsList: r,
                    dateDisplayLabel: o,
                    addressHintText: n,
                    siteNoList: L,
                    selectAllGoods: l,
                    startOrderTime: d,
                    endOrderTime: c,
                    hadSelectedGoodsList: S,
                    selectAllSite: u,
                    allOrderSelectedTimeData: m,
                    filterGroupingOrder: p,
                    orderStatusParams: b
                };
                s.J.trigger(150, {
                    allHadSelectedData: g
                });
                (0, s.dy)();
                return (0, s.f)();
            }
            this.showToast({
                title: '请选择发送对象'
            });
        }),
        2000
    ),
    openPickUpAddress() {
        (0, s.y)({
            page_el_sn: this.trackingInfo.SELECT_SITE
        });
        this.setData({
            showPickUpAddress: true
        });
    },
    closePickUpAddress() {
        this.setData({
            showPickUpAddress: false
        });
    },
    getHadSelectedAddressText(e, t, s) {
        if (void 0 === s) {
            s = '';
        }
        var i = '';
        if (t) i = '全部';
        else if (s) {
            var a = s.slice(0, 8);
            i = e.length > 1 ? a + '等' + e.length + '个自提点' : '' + a;
        } else {
            i = e.length + '个自提点';
        }
        this.setData({
            addressHintText: i
        });
    },
    getPickUpInformList: (0, s._)(function () {
        var that = this;
        return (0, s.o)(
            function () {
                var {
                    noticeChannel: i,
                    expressType: r,
                    startOrderTime: o,
                    endOrderTime: n,
                    collectionNo: l,
                    siteNoList: d,
                    goodsList: c,
                    currentVerificationStatus: u,
                    buyersListMap: m,
                    informMembersPageSize: h,
                    selectAllSite: L,
                    filterGroupingOrder: p = false
                } = that;
                if (!m[u].loading && m[u].hasMore) {
                    m[u].loading = true;
                    that.setData({
                        buyersListMap: m
                    });
                    (0, s.i)({
                        mask: true
                    });
                    var S = c.filter((e) => !!e.isGoodsSelected).map((e) => e.goodsId);
                    var b = m[u].fetchParams;
                    return (0, s.f)(
                        that.$baseRequest(
                            e(
                                e({}, a.aI),
                                {},
                                {
                                    data: e(
                                        {
                                            page: m[u].pageNo,
                                            size: h,
                                            startOrderTime: o,
                                            endOrderTime: n,
                                            activityNo: l,
                                            siteNoList: L ? [] : d,
                                            noticeChannel: +i,
                                            expressType: r,
                                            filterGroupingOrder: p,
                                            goodsIds: S.length === c.length ? [] : S
                                        },
                                        b
                                    )
                                }
                            )
                        ),
                        function (e) {
                            var { result: i = {} } = e;
                            var { orderInformList: a } = i;
                            var r = m[u].hasLoad;
                            var o = i.canNoticeCount;
                            var n = r ? m[u].selectAll : a.length > 0;
                            var l = r ? m[u].curNoticeCount : o;
                            var d = a.map((e) => that.formatOrderInform(e, n));
                            var c = m[u].membersList.concat(d);
                            Object.assign(m[u], {
                                membersList: c,
                                banMembersList: m[u].banMembersList || [],
                                curNoticeCount: l,
                                maxNoticeCount: o,
                                pageNo: m[u].pageNo + 1,
                                loading: false,
                                hasMore: a.length === h,
                                hasLoad: true,
                                selectAll: n
                            });
                            that.setData({
                                buyersListMap: m
                            });
                            (0, s.j)();
                        }
                    );
                }
            },
            function () {
                (0, s.j)(true);
                var { buyersListMap: e, currentVerificationStatus: i } = that;
                e[i].loading = false;
                that.setData({
                    buyersListMap: e
                });
            }
        );
    }),
    submitAddress(e) {
        var { selectSiteList: t, selectAllSite: i, firstSiteName: a } = (0, s.g)(e);
        this.setData(
            {
                selectAllSite: i,
                siteNoList: t,
                buyersListMap: (0, s.dB)(r)
            },
            () => {
                this.getPickUpInformList();
                this.closePickUpAddress();
                this.getHadSelectedAddressText(t, i, a);
            }
        );
    },
    selectedGoodsSubmit() {
        this.checkSelectedList() ||
            this.setData(
                {
                    buyersListMap: (0, s.dB)(r)
                },
                () => {
                    this.hideSelectGoodsPanel();
                    this.getSelectedGoodsCellText();
                    this.getPickUpInformList();
                }
            );
    },
    formatData: (e) => e.map((e) => ((e.checked = e.parentOrderSn && e.noticeCount < e.maxNoticeCount), e)),
    handleSelectOrderStatus(e) {
        this.hideSelectOrderTypePanel();
        var t = e.detail;
        var { buyersListMap: s } = this;
        this.setData(
            {
                currentVerificationStatus: t
            },
            () => {
                s[t].hasLoad || this.getPickUpInformList();
            }
        );
    },
    checkboxChange(e) {
        var { detail: t = {} } = void 0 === e ? {} : e;
        var { index: s, checked: i } = t;
        var { currentVerificationStatus: a, buyersListMap: r } = this;
        r[a].membersList[s].checked = !i;
        if (i) {
            r[a].curNoticeCount = r[a].curNoticeCount - 1;
            r[a].banMembersList.push(r[a].membersList[s]);
        } else {
            r[a].curNoticeCount = r[a].curNoticeCount + 1;
            var o = r[a].banMembersList.filter((e) => e !== r[a].membersList[s]);
            r[a].banMembersList = o;
        }
        var n = r[a].curNoticeCount === r[a].maxNoticeCount;
        r[a].selectAll = n;
        this.setData({
            buyersListMap: this.buyersListMap
        });
    },
    handleSelectAll() {
        var { currentVerificationStatus: e, buyersListMap: t, trackingInfo: i } = this;
        if (t[e].membersList.length <= 0) {
            (0, s.h)({
                title: '暂无团员可选择',
                icon: 'none'
            });
        } else {
            (0, s.y)({
                page_el_sn: i.SELECT_ALL_MEMBERS
            });
            var a = !t[e].selectAll;
            t[e].membersList.forEach((e) => {
                if (e.noticeCount < e.maxNoticeCount) {
                    e.checked = a;
                }
            });
            t[e].banMembersList = [];
            t[e].selectAll = a;
            t[e].curNoticeCount = a ? t[e].maxNoticeCount : 0;
            this.setData({
                buyersListMap: t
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
}
.gl_,
.tt {
    position: relative;
}
.gl_ .aw2 {
    background-color: #fff;
    color: #151516;
    margin-bottom: 24rpx;
    overflow: hidden;
}
.gl_ .aw2 .glq {
    align-items: center;
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.gl_ .aw2 .glq:not(:last-child) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.gl_ .aw2 .glq .t {
    color: #151516;
    font-size: 32rpx;
}
.gl_ .aw2 .glq .glr {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
}
.gl_ .aw2 .glq .glr .gls {
    max-width: 300rpx;
}
.gl_ .aw2 .glq .glr .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/38ae.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.gl_ .aw2 .glu .t {
    line-height: 1;
}
.gl_ .aw2 .glu .m2 {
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
