<template>
    <view>
        <r style="display: contents">
            <el usePlace title="明星团发货即将超时"></el>
            <v class="be5" v-if="orderList.length > 0 || starOrdertotal">
                <v class="bj3">
                    <v class="t">
                        <g src="https://promotion.pddpic.com/promo/ktt/wx/dc4c.png.slim.png"></g>
                        订单数：
                        <text>{{ starOrdertotal }}</text>
                    </v>
                    <v class="lq">
                        即将超过72小时发货，请尽快处理，
                        <text>避免逾期扣款</text>
                    </v>
                </v>
                <v class="aj6">
                    <v class="ub">
                        <s @loadMore="loadMoreOrderList" :hasMore="hasMore" :loading="isFetching" :noMoreText="orderList.length > 0 ? '没有更多了' : ''" :rootMargin="1000">
                            <b2
                                @updateListItem="updateListItem"
                                @updateListItemWithData="updateListItemWithData"
                                :index="index"
                                :item="item"
                                itemWrapClass="item-wrap"
                                v-for="(item, index) in orderList"
                                :key="index"
                            ></b2>
                        </s>
                    </v>
                </v>
            </v>
            <v class="tt" v-else-if="!hasMore && !isFetching">
                <bw hintText="当前暂无发货即将超时订单"></bw>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var r = require('../../../c');
var a = require('../../$/a5');
var i = require('../../c');
(0, a.p)({
    pageProperties: i.dw,
    mixins: [r.h9],
    data: {
        isFetching: false,
        hasMore: true,
        orderList: [],
        starOrdertotal: 0
    },
    pageNumber: 1,
    onLoad() {
        this.loadMoreOrderList();
        this.queryMyAdminPerm();
    },
    loadMoreOrderList: (0, r._)(function () {
        var e;
        var a;
        var that = this;
        if (!that.isFetching) {
            that.setData({
                isFetching: true
            });
            return (0, r.n)(
                (0, r.o)(function () {
                    return (0, r.f)(
                        that.$baseRequest(
                            t(
                                t({}, r.jJ),
                                {},
                                {
                                    data: {
                                        pageNumber: that.pageNumber,
                                        pageSize: 20
                                    }
                                }
                            )
                        ),
                        function (t) {
                            var n = ((null === (e = t.result) || void 0 === e ? void 0 : e.list) || []).map((e) => (0, r.cM)(e));
                            var s = (null === (a = null == t ? void 0 : t.result) || void 0 === a ? void 0 : a.total) || 0;
                            n.length > 0
                                ? (that.setData({
                                      hasMore: true,
                                      orderList: 1 === that.pageNumber ? n : that.orderList.concat(n),
                                      starOrdertotal: s
                                  }),
                                  that.pageNumber++)
                                : that.setData({
                                      hasMore: false
                                  });
                        }
                    );
                }, r.q),
                function () {
                    that.setData({
                        isFetching: false
                    });
                }
            );
        }
    }),
    fetchSingleOrderItem: (0, r._)(function (e) {
        var a = false;
        var that = this;
        var { parentOrderSn: s } = e;
        return (0, r.n)(
            (0, r.o)(function () {
                return (0, r.f)(
                    that.$baseRequest(
                        t(
                            t({}, i.F),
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
                            var i = (0, r.cM)(t);
                            a = true;
                            return i;
                        }
                    }
                );
            }, r.q),
            function (e) {
                return a ? e : {};
            }
        );
    }),
    updateListItem: (0, r._)(function (e) {
        var that = this;
        var { index: i } = e.detail;
        var { orderList: n } = that;
        var s = n[i];
        if (s) {
            return (0, r.f)(that.fetchSingleOrderItem(s).catch(r.e), function (e) {
                var r;
                r = that.orderList.map((r) => (r.parentOrderSn === s.parentOrderSn ? t(t({}, r), e || {}) : r));
                that.setData({
                    orderList: r
                });
            });
        }
    }),
    updateListItemWithData(a) {
        var { index: i, updateInfo: n } = (0, r.g)(a);
        var s = this.orderList[i];
        if (s) {
            this.setData(e({}, 'orderList[' + i + ']', t(t({}, s), n)));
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
.bj3 {
    background: #fff;
    padding: 32rpx;
}
.bj3 .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.bj3 .t image {
    height: 32rpx;
    margin-right: 16rpx;
    width: 30rpx;
}
.bj3 .t text {
    color: rgba(0, 0, 0, 0.7);
    font-family: ktt-number;
    font-size: 36rpx;
    font-weight: 400;
    line-height: 1;
}
.bj3 .lq {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.bj3 .lq text {
    color: #ff6722;
}
.aj6 .ub .item-wrap {
    border-radius: 16rpx;
    margin: 24rpx;
    overflow: hidden;
    width: calc(100vw - 2 * 24rpx);
}
</style>
