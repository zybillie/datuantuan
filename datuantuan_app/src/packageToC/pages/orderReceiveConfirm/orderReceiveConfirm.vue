<template>
    <view>
        <r style="display: contents">
            <el usePlace title="订单收货确认"></el>
            <v class="b2r">
                <v class="a6g"></v>
                您的订单团长已核销，请确认是否已收货
            </v>
            <v class="g5w" v-if="captainInfo">
                <a :src="captainInfo.avatar" vClass="h" v-if="captainInfo.avatar"></a>
                <v class="j" v-if="captainInfo.nickname">{{ captainInfo.nickname }}</v>
            </v>
            <block v-if="mainOrderInfo.parentOrderSn || orderList.length">
                <v class="g68" v-if="mainOrderInfo && mainOrderInfo.parentOrderSn">
                    <r8 showOrderStatus @toggleSelect="Z6" :item="mainOrderInfo" :selected="selectMap[mainOrderInfo.parentOrderSn]"></r8>
                </v>
                <v class="g69" v-if="orderList.length">
                    团长还
                    <text class="yw">核销</text>
                    了其他订单，请确认是否收到货
                </v>
                <s
                    @loadMore="loadOrderList"
                    :hasMore="hasMore"
                    :loadMoreError="loadMoreError"
                    :loading="loading"
                    noMoreBgColor="transparent"
                    :rootMargin="300"
                    v-if="orderList.length > 0"
                >
                    <v class="ach">
                        <v class="ads" v-for="(item, index) in orderList" :key="index">
                            <r8 @toggleSelect="Z6" :item="item" :selected="selectMap[item.parentOrderSn]"></r8>
                        </v>
                    </v>
                </s>
                <v class="ftc">
                    <t></t>
                </v>
                <v class="fe">
                    <v @tap.native.stop.prevent="handleSelectAll" class="b-c">
                        <m :select="selectedAll"></m>
                        <v class="dl">选中前20条</v>
                    </v>
                    <v>
                        <e useNew :log="tracking.batchBtn">
                            <v @tap.native="handleSubmit" :class="'dnp ' + (selectTotal > 0 ? '' : 'b')">确认收货(已选{{ selectTotal }})</v>
                        </e>
                        <t></t>
                    </v>
                </v>
            </block>
            <c3 id="orderReceiveModal"></c3>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var r = require('../../../c');
var a = require('../../c');
var i = {
    batchBtn: 8711588
};
(0, r.f_)({
    pageProperties: a.ad,
    data: {
        captainInfo: null,
        mainOrderInfo: {},
        total: 0,
        loading: false,
        hasMore: true,
        orderList: [],
        selectMap: {},
        selectTotal: 0,
        loadMoreError: false,
        tracking: i,
        selectedAll: false
    },
    initProperties: {
        orderSn: '',
        pageIdentifier: null,
        listHelper: null
    },
    methods: {
        onSign() {
            var { order_sn: e = '' } = this.$query;
            this.orderSn = e;
            this._a();
            this.reloadOrderList();
        },
        _a: (0, r._)(function () {
            var e;
            var a;
            var that = this;
            that.$showLoading();
            return (0, r.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, r.fy),
                            {},
                            {
                                noErrorToast: false,
                                convertRequestToSnake: true,
                                data: {
                                    parentOrderSn: that.orderSn
                                }
                            }
                        )
                    )
                    .catch(r.e),
                function (t) {
                    that.$hideLoading();
                    if (null === (e = null == t ? void 0 : t.result) || void 0 === e ? void 0 : e.order) {
                        var n = (0, r.ec)(null === (a = null == t ? void 0 : t.result) || void 0 === a ? void 0 : a.order);
                        that.captainInfo || that._b(n);
                        that.s({
                            mainOrderInfo: n
                        });
                    }
                }
            );
        }),
        reloadOrderList() {
            this.pageIdentifier = null;
            this.loadOrderList();
        },
        loadOrderList: (0, r._)(function () {
            var e;
            var that = this;
            var { loading: n } = that;
            if (!n) {
                return (0, r.G)(
                    (0, r.o)(
                        function () {
                            var n = !that.pageIdentifier;
                            that.s({
                                loading: true
                            });
                            return (0, r.f)(
                                that.$baseRequest(
                                    t(
                                        t({}, a.ae),
                                        {},
                                        {
                                            data: {
                                                parentOrderSn: that.orderSn,
                                                pageSize: 20,
                                                pageNumber: 1,
                                                pageIdentifier: that.pageIdentifier
                                            }
                                        }
                                    )
                                ),
                                function (t) {
                                    var { list: a = [], hasNext: l = false, pageIdentifier: s = '', total: o = 0 } = (null == t ? void 0 : t.result) || {};
                                    var d =
                                        null === (e = that.getListHelper(n)) || void 0 === e
                                            ? void 0
                                            : e
                                                  .formatListData(a)
                                                  .filter((e) => e.parentOrderSn !== that.orderSn)
                                                  .map((e) => (0, r.ec)(e));
                                    var c = {
                                        orderList: (n ? [] : that.orderList).concat(d),
                                        hasMore: l && s,
                                        loading: false,
                                        loadMoreError: false
                                    };
                                    if (n) {
                                        c.selectMap = {};
                                        c.selectTotal = 0;
                                    }
                                    if (n || o > 0) {
                                        c.total = o;
                                    }
                                    that.pageIdentifier = s || null;
                                    that.captainInfo || that._b(null == d ? void 0 : d[0]);
                                    that.s(c);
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
                (this.listHelper = new r.ap({
                    uniqueKey: 'parentOrderSn'
                }));
            if (e) {
                this.listHelper.reset();
            }
            return this.listHelper;
        },
        _b(e) {
            if ((null == e ? void 0 : e.ownerAvatar) || (null == e ? void 0 : e.ownerNickName)) {
                this.s({
                    captainInfo: {
                        avatar: e.ownerAvatar || '',
                        nickname: e.ownerNickName || ''
                    }
                });
            }
        },
        Z6(t) {
            var { parentOrderSn: a } = (0, r.g)(t);
            var { selectMap: i, selectTotal: n } = this;
            var l = !i[a];
            if (l && n >= 20) {
                return this.$showToast({
                    title: '单次最多选择20笔订单'
                });
            }
            this.s(e(e(e({}, 'selectMap.' + a, l), 'selectTotal', n + (l ? 1 : -1)), 'selectedAll', false));
        },
        Z7(e, t) {
            if (void 0 === t) {
                t = false;
            }
            var { selectMap: r } = this;
            t
                ? this.s({
                      selectMap: {},
                      selectTotal: 0
                  })
                : (e.forEach((e) => {
                      delete r[e];
                  }),
                  this.s({
                      selectMap: r,
                      selectTotal: Object.values(r).filter((e) => e).length
                  }));
        },
        Z8(e) {
            var { orderList: t } = this;
            this.s({
                orderList: t.filter((t) => -1 === e.indexOf(t.parentOrderSn))
            });
        },
        handleSubmit: (0, r._)(function () {
            var e;
            var n;
            var that = this;
            var { selectTotal: s, selectMap: o, orderList: d, mainOrderInfo: c } = that;
            if (!s) {
                that.$click({
                    page_el_sn: i.batchBtn,
                    extParams: {
                        order_list: JSON.stringify([])
                    }
                });
                return that.$showToast({
                    title: '请选择订单'
                });
            }
            if (s > 20) {
                return that.$showToast({
                    title: '单次最多选择20笔订单'
                });
            }
            var u = Object.keys(o).filter((e) => !!o[e]);
            var p = u.indexOf(that.orderSn) > -1;
            var f = (p ? [c] : []).concat(d.filter((e) => u.indexOf(e.parentOrderSn) > -1));
            that.$click({
                page_el_sn: i.batchBtn,
                extParams: {
                    order_list: JSON.stringify(u)
                }
            });
            return (0,
            r.f)(null === (n = null === (e = that.zpSelectComponent('#orderReceiveModal')) || void 0 === e ? void 0 : e.showReceiveModal) || void 0 === n ? void 0 : n.call(e, f), function (e) {
                if (null == e ? void 0 : e.confirm) {
                    return (0, r.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, a.a8),
                                    {},
                                    {
                                        data: {
                                            parentOrderSnList: u,
                                            receiptChannel: r.ev.VERIFY_MSG
                                        }
                                    }
                                )
                            )
                            .catch(r.e),
                        function (e) {
                            if (null == e ? void 0 : e.success) {
                                that.$showToast({
                                    title: '收货成功'
                                });
                                that.Z7([], true);
                                if (p) {
                                    that._a();
                                }
                                that.Z8(u);
                                that.s({
                                    selectedAll: false
                                });
                            }
                        }
                    );
                }
            });
        }),
        handleSelectAll() {
            var { selectMap: e, mainOrderInfo: t, orderList: a } = this;
            var i = Object.assign({}, e);
            var n = 0;
            this.selectedAll
                ? ((i[t.parentOrderSn] = false),
                  a.map((e) => {
                      i[e.parentOrderSn] = false;
                  }))
                : ((0, r.eo)(t) && ((i[t.parentOrderSn] = true), ++n),
                  a.map((e, a) => {
                      (0, r.eo)(t)
                          ? (a < 19 && ((i[e.parentOrderSn] = true), ++n), a >= 19 && (i[e.parentOrderSn] = false))
                          : (a < 20 && ((i[e.parentOrderSn] = true), ++n), a >= 20 && (i[e.parentOrderSn] = false));
                  }));
            this.s({
                selectedAll: !this.selectedAll,
                selectTotal: n,
                selectMap: i
            });
        }
    }
});
</script>
<style>
.b2r {
    align-items: center;
    background-color: #ecfff5;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 1;
    padding: 0 24rpx;
}
.b2r .a6g {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cc6e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 38rpx;
    margin-right: 12rpx;
    width: 38rpx;
}
.g5w {
    align-items: center;
    display: flex;
    overflow: hidden;
    padding: 24rpx;
    width: 100%;
}
.g5w .h {
    border-radius: 8rpx;
    display: block;
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 16rpx;
    width: 48rpx;
}
.g5w .j {
    color: #151516;
    font-size: 28rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g68 {
    padding: 0 24rpx;
}
.g69 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    padding: 40rpx 24rpx 24rpx;
}
.g69 .yw {
    color: var(--theme-color-green, #07c160);
}
.ach .ads {
    padding: 0 24rpx;
}
.ach .ads:not(:last-child) {
    margin-bottom: 16rpx;
}
.ftc {
    padding-top: 138rpx;
}
.fe,
.ftc {
    width: 100%;
}
.fe {
    align-items: center;
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    display: flex;
    justify-content: space-between;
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
    width: 456rpx;
}
.fe .dnp.b {
    opacity: 0.3;
}
.fe .b-c {
    align-items: center;
    display: flex;
}
.fe .b-c .dl {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
    margin-left: 16rpx;
    margin-right: 48rpx;
}
</style>
