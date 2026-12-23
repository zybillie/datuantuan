<template>
    <view>
        <r style="display: contents">
            <el usePlace title="物流列表"></el>
            <v class="f4r">
                <v class="f4s" v-if="expressList.length > 0">
                    <v class="t">订单物流</v>
                    <s @loadMore="loadExpressList" :hasMore="expressHasMore" :loading="loading" noMoreText="" :rootMargin="100">
                        <v class="boo">
                            <v class="y_" v-for="(item, index) in expressList" :key="index">
                                <sc
                                    @modify="handleModifyExpress"
                                    @select="handleExpendTrack"
                                    :canEdit="canEdit"
                                    :hideTrace="hideTrace"
                                    :index="index"
                                    :item="item"
                                    :selectedKey="selectTrackKey"
                                    :showExpendBar="hasHotSellActs || !onlyOne"
                                    :showQuantity="expressList.length > 1"
                                ></sc>
                            </v>
                        </v>
                    </s>
                </v>
                <v class="fl" v-if="expressList.length > 0 && subOrderList.length > 0"></v>
                <v class="ft6" v-if="subOrderList.length > 0">
                    <v class="t" style="border-bottom: 2rpx solid rgba(0, 0, 0, 0.03)">商品物流</v>
                    <s @loadMore="loadSubOrderList" :hasMore="orderHasMore" :loading="loading" noMoreText="" :rootMargin="400">
                        <v class="abd">
                            <v class="ft7" v-for="(item, index) in subOrderList" :key="index">
                                <v class="adg">
                                    <v class="alb">
                                        <g :quality="100" :src="item.subOrderGoodsInfo.thumbUrl"></g>
                                    </v>
                                    <v class="a57">
                                        <v class="d0">{{ item.subOrderGoodsInfo.goodsName }}</v>
                                        <v class="a-o" v-if="item.subOrderGoodsInfo.goodsSpecification">{{ item.subOrderGoodsInfo.goodsSpecification }}</v>
                                        <v class="bn5">+{{ item.subOrderGoodsInfo.goodsNumber }}件</v>
                                    </v>
                                </v>

                                <v class="gsi">
                                    <v class="gsj" v-for="(track, index1) in item.trackInfoList" :key="index1">
                                        <sc
                                            @modify="handleModifyExpress"
                                            @select="handleExpendTrack"
                                            :canEdit="canEdit"
                                            :hideTrace="hideSubTrace"
                                            :index="index"
                                            :item="track"
                                            :selectedKey="selectTrackKey"
                                            :showExpendBar="activityFeedList.length > 0 || !onlyOne"
                                            :showQuantity="item.trackInfoList.length > 1"
                                        ></sc>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </s>
                </v>
                <f6 customLoad :TRACKING_INFO="TRACKING_INFO" :collectionActivityNo="activityNo" externalClass="f4t" id="hot-sell-block" :show="hasHotSellActs"></f6>
                <t v-if="!hasHotSellActs"></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var r = require('../../../c');
var t = require('../../$/a5');
var a = require('../../c');
(0, t.p)({
    pageProperties: a.cc,
    data: {
        loading: false,
        expressList: [],
        subOrderList: [],
        selectTrackKey: '',
        expressHasMore: false,
        orderHasMore: false,
        canEdit: false,
        onlyOne: false,
        orderSn: '',
        afterSalesBizSn: '',
        isB: false,
        hideTrace: false,
        hideSubTrace: false,
        activityNo: '',
        hasHotSellActs: false,
        TRACKING_INFO: {
            HOT_FEED_ITEM_CLICK: 5458607,
            HOT_FEED_ITEM_IMPR: 5458606
        }
    },
    expressPageNumber: 1,
    orderPageNumber: 1,
    allowHotSell: false,
    onSignIn() {
        var { is_b: e, order_sn: r, collection_activity_no: t, after_sales_biz_sn: a } = this.$query;
        this.allowHotSell = !a && !e && !!t;
        this.setData({
            orderSn: r,
            afterSalesBizSn: a,
            isB: !!e,
            activityNo: t
        });
        this.initData(true);
        if (e && r) {
            this.initOrderInfo();
        }
    },
    initOrderInfo: (0, r._)(function () {
        var that = this;
        var { orderSn: t } = that;
        return (0, r.G)(
            (0, r.o)(function () {
                return (0, r.f)(
                    (0, a.c6)({
                        noErrorToast: true,
                        data: {
                            parentOrderSn: t
                        }
                    }),
                    function (r) {
                        if (null == r ? void 0 : r.activityNo) {
                            that.setData({
                                canEdit: true,
                                activityNo: r.activityNo
                            });
                        }
                    }
                );
            }, r.q)
        );
    }),
    initData: (0, r._)(function (e) {
        if (void 0 === e) {
            e = false;
        }
        var that = this;
        that.expressPageNumber = 1;
        that.orderPageNumber = 1;
        return (0, r.d)(
            function () {
                if (!e) {
                    return (0, r.a8)(
                        that.$setDataAsync({
                            expressList: [],
                            subOrderList: [],
                            selectTrackKey: ''
                        })
                    );
                }
            },
            function () {
                Promise.all([that.loadExpressList(), that.loadSubOrderList(), e && that.initHotFeeds()]).then((e) => {
                    var [, , r] = e;
                    var { expressList: a, subOrderList: s } = that;
                    var i = {
                        hasHotSellActs: r
                    };
                    if (r) {
                        that.setData(i);
                    } else {
                        if (0 === a.length && 1 === s.length) {
                            if (s[0].trackInfoList && 1 === s[0].trackInfoList.length) {
                                var o = s[0].trackInfoList[0];
                                i.onlyOne = true;
                                i.selectTrackKey = o.expressTraceList ? o.randomKey : '';
                            }
                        } else if (1 === a.length && 0 === s.length) {
                            var n = a[0];
                            i.onlyOne = true;
                            i.selectTrackKey = n.expressTraceList ? n.randomKey : '';
                        }
                        that.setData(i);
                    }
                });
            }
        );
    }),
    initHotFeeds: (0, r._)(function () {
        var e;
        var t;
        if (this.allowHotSell) {
            return (0, r.f)(
                null === (t = null === (e = this.zpSelectComponent('#hot-sell-block')) || void 0 === e ? void 0 : e.reloadHotFeeds) || void 0 === t ? void 0 : t.call(e),
                function (e) {
                    var { hasHotSellActs: r } = e || {};
                    return !!r;
                }
            );
        }
    }),
    loadExpressList: (0, r._)(function () {
        var that = this;
        that.setData({
            loading: true
        });
        var { orderSn: s, afterSalesBizSn: i, isB: o } = that;
        var n = that.expressPageNumber;
        var d = 1 === n;
        var l = {
            url: ''
        };
        var c = {};
        i
            ? ((l = o ? a.cd : a.ce),
              (c = {
                  afterSalesBizSn: i,
                  parentOrderSn: i
              }))
            : ((l = o ? a.cf : a.cg),
              (c = {
                  parentOrderSn: s
              }));
        return (0, r.f)(
            that
                .$baseRequest(
                    e(
                        e({}, l),
                        {},
                        {
                            data: e(
                                e({}, c),
                                {},
                                {
                                    pageNumber: n,
                                    pageSize: 10
                                }
                            )
                        }
                    )
                )
                .catch(r.e),
            function (a) {
                var s = (0, r.k)(a, 'result.trackInfoList') || [];
                var l = (0, r.k)(a, 'result.logisticTraceShowStatus') || 0;
                var c = {
                    loading: false
                };
                if (d) {
                    c.hideTrace = !!l;
                }
                (s = s.map((r, t) =>
                    ((r, t, a) => {
                        var s = 'express-' + Date.now() + t;
                        return e(
                            e({}, r),
                            {},
                            a
                                ? {
                                      randomKey: s,
                                      courier: '',
                                      courierMobile: '',
                                      verifyCode: '',
                                      deliverAddress: ''
                                  }
                                : {
                                      randomKey: s
                                  }
                        );
                    })(r, 10 * n + t, o)
                )).length > 0
                    ? ((c.expressList = d ? s : that.expressList.concat(s)), (c.expressHasMore = !i), that.expressPageNumber++)
                    : (c.expressHasMore = false);
                that.setData(c);
            }
        );
    }),
    loadSubOrderList() {
        var { orderSn: t, isB: s } = this;
        if (!t) {
            return Promise.resolve([]);
        }
        this.setData({
            loading: true
        });
        var i = this.orderPageNumber;
        var o = 1 === i;
        var n = s ? a.ch : a.ci;
        return this.$baseRequest(
            e(
                e({}, n),
                {},
                {
                    data: {
                        parentOrderSn: t,
                        pageNumber: i,
                        pageSize: 10
                    }
                }
            )
        ).then((t) => {
            var a = (0, r.k)(t, 'result.subOrderTrackInfoList') || [];
            var n = (0, r.k)(t, 'result.logisticTraceShowStatus') || 0;
            if (o) {
                this.setData({
                    hideSubTrace: !!n
                });
            }
            (a = a.map((r, t) =>
                ((r, t, a) => {
                    var s = 'sub-order-' + Date.now() + t;
                    r.trackInfoList = (r.trackInfoList || []).map((r, t) =>
                        e(
                            e({}, r),
                            {},
                            a
                                ? {
                                      randomKey: s + '-' + t,
                                      courier: '',
                                      courierMobile: '',
                                      verifyCode: '',
                                      deliverAddress: ''
                                  }
                                : {
                                      randomKey: s + '-' + t
                                  }
                        )
                    );
                    return e(
                        e({}, r),
                        {},
                        {
                            randomKey: s
                        }
                    );
                })(r, 10 * i + t, s)
            )).length > 0
                ? (this.setData({
                      subOrderList: o ? a : this.subOrderList.concat(a),
                      orderHasMore: true
                  }),
                  this.orderPageNumber++)
                : this.setData({
                      orderHasMore: false
                  });
            this.setData({
                loading: false
            });
        });
    },
    handleModifyExpress(e) {
        var { item: t } = (0, r.g)(e);
        var { orderSn: a, activityNo: s } = this;
        var { logisticsBizSn: i, shippingCompany: o, trackNo: n } = t || {};
        var d = {
            activityNo: s,
            shippingNo: n,
            shippingCompany: o,
            isModify: true,
            logisticsBizSn: i
        };
        r.J.trigger('onForwardAddExpress', d);
        (0, r.O)({
            url: r.L.addExpress,
            params: {
                order_sn: a
            }
        });
        this.$addNextShowCallback(() => {
            this.initData();
        });
    },
    handleExpendTrack(e) {
        var { key: t } = (0, r.g)(e);
        var { selectTrackKey: a } = this;
        t !== a
            ? this.setData({
                  selectTrackKey: t
              })
            : this.setData({
                  selectTrackKey: ''
              });
    }
});
</script>
<style>
.f4r .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    padding: 0 32rpx;
    position: relative;
}
.f4r .f4s .boo,
.f4r .t {
    background-color: #fff;
}
.f4r .f4s .boo .y_ {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.f4r .fl {
    height: 16rpx;
    width: 100%;
}
.f4r .ft6 .abd .ft7 {
    background-color: #fff;
    width: 100%;
}
.f4r .ft6 .abd .ft7 .adg {
    display: flex;
    padding: 24rpx;
    position: relative;
}
.f4r .ft6 .abd .ft7 .adg:after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 1px;
    left: 24rpx;
    position: absolute;
    right: 0;
}
.f4r .ft6 .abd .ft7 .adg .alb {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 108rpx;
    margin-right: 24rpx;
    overflow: hidden;
    width: 108rpx;
}
.f4r .ft6 .abd .ft7 .adg .alb image {
    display: block;
    height: 108rpx;
    width: 108rpx;
}
.f4r .ft6 .abd .ft7 .adg .d0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 28rpx;
    line-height: 36rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.f4r .ft6 .abd .ft7 .adg .a-o {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 12rpx;
}
.f4r .ft6 .abd .ft7 .adg .bn5 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.f4r .ft6 .abd .ft7 .gsi .gsj {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
}
.f4r .ft6 .abd .ft7 .gsi:last-child {
    border-bottom: none;
}
.f4r .ft6 .abd :last-child {
    margin-bottom: 0;
}
.f4r .f4t {
    margin-top: 24rpx;
}
</style>
