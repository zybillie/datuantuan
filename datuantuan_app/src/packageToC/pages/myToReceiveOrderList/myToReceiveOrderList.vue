<template>
    <view>
        <r style="display: contents">
            <el usePlace title="待收货订单"></el>
            <v class="g5w" :style="'top: ' + kttHeader.navBarHeight + 'px'" v-if="captainInfo">
                <v class="g5x">
                    <a :src="captainInfo.avatar" vClass="h" v-if="captainInfo.avatar"></a>
                    <v class="j" v-if="captainInfo.nickname">{{ captainInfo.nickname }}</v>
                </v>
                <v class="gih">
                    <v @tap.native="toggleDateSelector" class="gii">
                        <v class="ek">{{ dateSelectorLabel }}</v>
                        <v class="aq2"></v>
                    </v>
                    <v @tap.native.stop.prevent="changeTimeSort" class="gij">
                        <v class="gik">下单时间</v>
                        <v :class="'dk8 ' + (applyTimeDescend ? 'c3z' : 'bsc')"></v>
                    </v>
                </v>
            </v>
            <block v-if="orderList.length">
                <s @loadMore="loadOrderList" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="loading" noMoreBgColor="#F0F0F0" :rootMargin="300">
                    <v class="ach">
                        <v class="ads" :data-index="index" v-for="(item, index) in orderList" :key="index">
                            <b2
                                toReceiveView
                                @remove="handleRemove"
                                @toggleSelect="Z6"
                                @update="updateOrderListItem"
                                :ignoreEmoji="$gray.orderListIgnoreEmoji"
                                :index="index"
                                :item="item"
                                :selected="selectMap[item.parentOrderSn]"
                                :showActivity="false"
                                :tracking="tracking"
                            ></b2>
                        </v>
                    </v>
                </s>
                <v class="ftc">
                    <t></t>
                </v>
                <v class="fe">
                    <e useNew :log="tracking.batchBtn">
                        <v @tap.native="handleSubmit" :class="'dnp ' + (selectTotal > 0 ? '' : 'b')">
                            批量确认收货
                            <text v-if="selectTotal > 0">(已选{{ selectTotal }})</text>
                        </v>
                    </e>
                    <t></t>
                </v>
            </block>
            <v class="tt" v-else-if="!hasMore">
                <bw hintText="暂无待收货订单" type="order"></bw>
            </v>
            <c3 id="orderReceiveModal"></c3>
            <rd @confirm="handleDateChange" @hide="toggleDateSelector" :defaultDateOptions="defaultDateOptions" :show="dateSelectorVisible"></rd>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var r = require('../../c');
var a = require('../../$/cq');
var s = {
    orderCardEle: 7884744,
    confirmReceiveBtn: 7884859,
    batchBtn: 7884863
};
(0, i.f_)({
    pageProperties: r.a6,
    behaviors: [i.Z, i.e9],
    data: {
        captainInfo: null,
        loading: false,
        hasMore: true,
        orderList: [],
        selectMap: {},
        selectTotal: 0,
        loadMoreError: false,
        tracking: s,
        $gray: {
            orderListIgnoreEmoji: false
        },
        dateSelectorLabel: '全部时间',
        defaultDateOptions: [a.D.CUSTOM, a.D.ALL, a.D.THREE_MONTHS, a.D.YESTERDAY, a.D.THIS_WEEK],
        dateSelectorVisible: false,
        applyTimeDescend: true,
        startTime: '',
        endTime: ''
    },
    initProperties: {
        pageIdentifier: null,
        listHelper: null,
        captainUserNo: '',
        pushTicket: ''
    },
    methods: {
        onSign() {
            var { owner_user_no: e = '', push_ticket: t = '' } = this.$query;
            this.captainUserNo = e;
            this.pushTicket = t;
            (0, i.g2)();
            this.reloadOrderList();
        },
        reloadOrderList() {
            this.pageIdentifier = null;
            this.loadOrderList();
        },
        toggleDateSelector() {
            this.s({
                dateSelectorVisible: !this.dateSelectorVisible
            });
        },
        handleDateChange(e) {
            var { startDate: t, endDate: r, isCustomDate: s, displayLabel: l, timeType: n } = (0, i.g)(e);
            this.s({
                dateSelectorLabel: s ? '自定义日期' : n === a.D.ALL ? '全部时间' : l,
                startTime: t,
                endTime: r
            });
            this.reloadOrderList();
        },
        changeTimeSort() {
            this.s({
                applyTimeDescend: !this.applyTimeDescend
            });
            this.reloadOrderList();
        },
        loadOrderList: (0, i._)(function () {
            var e;
            var a;
            var s;
            var l;
            var n;
            var that = this;
            var { loading: d, applyTimeDescend: c, startTime: p, endTime: u } = that;
            if (!d) {
                return (0, i.G)(
                    (0, i.o)(
                        function () {
                            var d = !that.pageIdentifier;
                            that.s({
                                loading: true
                            });
                            return (0, i.f)(
                                that.$baseRequest(
                                    t(
                                        t({}, r.a7),
                                        {},
                                        {
                                            data: {
                                                ownerUserNo: that.captainUserNo,
                                                ticket: that.pushTicket,
                                                pageSize: 20,
                                                pageNumber: 1,
                                                pageIdentifier: that.pageIdentifier,
                                                order: c ? 'asc' : 'desc',
                                                startDate: p,
                                                endDate: u
                                            }
                                        }
                                    )
                                ),
                                function (t) {
                                    var { list: r = [], hasNext: c = false, pageIdentifier: p } = (null == t ? void 0 : t.result) || {};
                                    var u = null === (e = that.getListHelper(d)) || void 0 === e ? void 0 : e.formatListData(r).map((e) => (0, i.ec)(e));
                                    var h = {
                                        orderList: (d ? [] : that.orderList).concat(u),
                                        hasMore: c,
                                        loading: false,
                                        loadMoreError: false
                                    };
                                    that.captainInfo ||
                                        (!(null === (a = null == r ? void 0 : r[0]) || void 0 === a ? void 0 : a.ownerAvatar) &&
                                            !(null === (s = null == r ? void 0 : r[0]) || void 0 === s ? void 0 : s.ownerNickName)) ||
                                        (h.captainInfo = {
                                            avatar: (null === (l = null == r ? void 0 : r[0]) || void 0 === l ? void 0 : l.ownerAvatar) || '',
                                            nickname: (null === (n = null == r ? void 0 : r[0]) || void 0 === n ? void 0 : n.ownerNickName) || ''
                                        });
                                    if (d) {
                                        h.selectMap = {};
                                        h.selectTotal = 0;
                                    }
                                    that.pageIdentifier = p || null;
                                    that.s(h);
                                }
                            );
                        },
                        function () {
                            that.s({
                                loading: false,
                                loadMoreError: true
                            });
                        }
                    )
                );
            }
        }),
        getListHelper(e) {
            if (void 0 === e) {
                e = false;
            }
            this.listHelper ||
                (this.listHelper = new i.ap({
                    uniqueKey: 'parentOrderSn'
                }));
            if (e) {
                this.listHelper.reset();
            }
            return this.listHelper;
        },
        Z6(t) {
            var { parentOrderSn: r } = (0, i.g)(t);
            var { selectMap: a, selectTotal: s } = this;
            var l = !a[r];
            if (l && s >= 20) {
                return this.$showToast({
                    title: '单次最多选择20笔订单'
                });
            }
            this.s(e(e({}, 'selectMap.' + r, l), 'selectTotal', s + (l ? 1 : -1)));
        },
        Z7(e, t) {
            if (void 0 === t) {
                t = false;
            }
            var { selectMap: i } = this;
            t
                ? this.s({
                      selectMap: {},
                      selectTotal: 0
                  })
                : (e.forEach((e) => {
                      delete i[e];
                  }),
                  this.s({
                      selectMap: i,
                      selectTotal: Object.values(i).filter((e) => e).length
                  }));
        },
        handleRemove(e) {
            var { index: t } = (0, i.g)(e);
            var { orderList: r } = this;
            var a = r[t];
            if (a) {
                this.Z7([a.parentOrderSn]);
                this.Z8([a.parentOrderSn]);
            }
        },
        Z8(e) {
            var { orderList: t } = this;
            this.s({
                orderList: t.filter((t) => -1 === e.indexOf(t.parentOrderSn))
            });
        },
        handleSubmit: (0, i._)(function () {
            var e;
            var a;
            var that = this;
            var { selectTotal: n, selectMap: o, orderList: d } = that;
            if (!n) {
                that.$click({
                    page_el_sn: s.batchBtn,
                    extParams: {
                        order_list: JSON.stringify([])
                    }
                });
                return that.$showToast({
                    title: '请选择订单'
                });
            }
            var c = Object.keys(o).filter((e) => !!o[e]);
            var p = d.filter((e) => c.indexOf(e.parentOrderSn) > -1);
            that.$click({
                page_el_sn: s.batchBtn,
                extParams: {
                    order_list: JSON.stringify(c)
                }
            });
            return (0,
            i.f)(null === (a = null === (e = that.zpSelectComponent('#orderReceiveModal')) || void 0 === e ? void 0 : e.showReceiveModal) || void 0 === a ? void 0 : a.call(e, p), function (e) {
                if (null == e ? void 0 : e.confirm) {
                    return (0, i.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, r.a8),
                                    {},
                                    {
                                        data: {
                                            parentOrderSnList: c,
                                            receiptChannel: i.ev.TO_RECEIVE_LIST
                                        }
                                    }
                                )
                            )
                            .catch(i.e),
                        function (e) {
                            if (null == e ? void 0 : e.success) {
                                that.$showToast({
                                    title: '收货成功'
                                });
                                that.Z7([], true);
                                that.Z8(c);
                            }
                        }
                    );
                }
            });
        })
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
.g5w,
page {
    width: 100%;
}
.g5w {
    background-color: #fff;
    overflow: hidden;
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 20;
}
.g5w .g5x {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 80rpx;
    justify-content: center;
    padding: 0 32rpx;
}
.g5w .h {
    border-radius: 8rpx;
    display: block;
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 12rpx;
    width: 48rpx;
}
.g5w .j {
    color: #151516;
    font-size: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g5w .gih {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 80rpx;
    width: 100%;
}
.g5w .gih .gii {
    align-items: center;
    display: flex;
    height: 100%;
    justify-content: center;
    overflow: hidden;
    padding: 0 32rpx;
    width: 50%;
}
.g5w .gih .gii .ek {
    color: #58595b;
    font-size: 28rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g5w .gih .gii .aq2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/55bf.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 8rpx;
    margin-left: 8rpx;
    width: 14rpx;
}
.g5w .gih .gij {
    align-items: center;
    display: flex;
    height: 100%;
    justify-content: center;
    padding: 0 32rpx;
    width: 50%;
}
.g5w .gih .gij .gik {
    color: #58595b;
    font-size: 28rpx;
}
.g5w .gih .gij .dk8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8046.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    margin-left: 8rpx;
    width: 14rpx;
}
.g5w .gih .gij .dk8.c3z {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9c89.png.slim.png');
}
.g5w .gih .gij .dk8.bsc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fb4a.png.slim.png');
}
.ach .ads {
    margin: 24rpx;
    overflow: hidden;
}
.ftc {
    padding-top: 138rpx;
}
.fe,
.ftc {
    width: 100%;
}
.fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 20;
}
.fe .dnp {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 100%;
}
.fe .dnp.b {
    opacity: 0.5;
}
.tt {
    flex-grow: 1;
    width: 100%;
}
</style>
