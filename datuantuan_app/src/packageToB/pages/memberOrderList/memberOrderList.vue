<template>
    <view>
        <r style="display: contents">
            <el usePlace title="跟团记录"></el>
            <v>
                <v class="fo">
                    <v class="czs">
                        <j externalClass="bb8" :src="avatar"></j>
                        <v class="g4">{{ nickname }}</v>
                    </v>
                    <v class="gmx">
                        <v class="cvu">
                            <v class="gmy">{{ visitCnt }}</v>
                            <v class="gmz">查看次数</v>
                        </v>
                        <v class="cvu">
                            <v class="gmy">{{ orderCnt }}</v>
                            <v class="gmz">跟团记录</v>
                        </v>
                        <v class="cvu">
                            <v class="gmy">
                                <text class="acl">¥</text>
                                <text>{{ orderAmtStr }}</text>
                            </v>
                            <v class="gmz">支付金额</v>
                        </v>
                    </v>
                </v>
                <v class="ach" v-if="orderList && orderList.length > 0">
                    <s @loadMore="loadOrderList" :hasMore="hasMore" noMoreBgColor="#f5f5f5" noMoreText="没有更多了～" :rootMargin="400" v-if="orderList.length">
                        <b2 @goToActivity="goToActivity" :index="index" :item="item" :wxAvatar="avatar" :wxNickname="nickname" v-for="(item, index) in orderList" :key="index"></b2>
                    </s>
                </v>
                <v class="tz" v-else-if="!pageLoading">
                    <g externalClass="t0" :src="imgUtil.getCDNImgURL('wx/75b8')"></g>
                    <v class="t1">暂无订单</v>
                </v>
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
    pageProperties: a.b4,
    pageNumber: 1,
    data: {
        OrderStatus: {
            DOING: 1,
            PAID: 4,
            REFUNDING: 6,
            REFUNDED: 8,
            FULFILL: 10,
            CANCEL: 20,
            PROCESSING: 40,
            DONE: 50
        },
        AFTER_SALES_STATUS: a.b5,
        pageLoading: true,
        avatar: '',
        nickname: '',
        visitCnt: 0,
        orderCnt: 0,
        orderAmtStr: 0,
        hasMore: true,
        orderList: []
    },
    onLoad(e) {
        if (void 0 === e) {
            e = {};
        }
        var r = decodeURIComponent(e.follower_user_no || '');
        this.query = {
            followerUserNo: r
        };
        this.initData();
    },
    initData: (0, r._)(function () {
        var that = this;
        that.setData({
            pageLoading: true
        });
        that.$showLoading({
            title: '加载中'
        });
        that.pageNumber = 1;
        return (0, r.f)(
            that.loadFollowerInfo().catch((e) => {}),
            function () {
                return (0, r.f)(
                    that.loadOrderList().catch((e) => {}),
                    function () {
                        that.setData({
                            pageLoading: false
                        });
                        that.$hideLoading();
                    }
                );
            }
        );
    }),
    loadFollowerInfo: (0, r._)(function () {
        var that = this;
        var { followerUserNo: o } = that.query;
        return (0, r.f)(
            (0, r.b)(
                e(
                    e({}, a.b6),
                    {},
                    {
                        data: {
                            user_no: o
                        }
                    }
                )
            ).catch(() => false),
            function (e) {
                if (e && e.memberInfo) {
                    var { avatar: a, nickname: o, visitCnt: i, orderCnt: n, orderAmt: s } = e.memberInfo;
                    that.setData({
                        avatar: a || '',
                        nickname: o || '',
                        visitCnt: i || 0,
                        orderCnt: n || 0,
                        orderAmtStr: r.N.price(s || 0, 100)
                    });
                }
            }
        );
    }),
    loadOrderList: (0, r._)(function () {
        var that = this;
        var { followerUserNo: o } = that.query;
        var i = 1 === that.pageNumber;
        return (0, r.f)(
            (0, r.b)(
                e(
                    e({}, a.b7),
                    {},
                    {
                        data: {
                            user_no: o,
                            page_number: that.pageNumber++,
                            page_size: 10
                        }
                    }
                )
            ).catch(
                () => (
                    that.setData({
                        hasMore: false
                    }),
                    false
                )
            ),
            function (e) {
                if (e && e.result) {
                    var a = (e.result || []).map(r.cM);
                    if (a.length) {
                        that.setData({
                            orderList: (i ? [] : that.orderList).concat(a)
                        });
                    } else {
                        that.setData({
                            hasMore: false
                        });
                    }
                }
            }
        );
    }),
    formatAddressInfo(e) {
        var r = '';
        if (e) {
            var { provinceName: t = '', cityName: a = '', districtName: o = '', shippingAddress: i = '' } = e;
            r = '' + t + a + o + i;
        }
        return r;
    },
    goToActivity(e) {
        var { followerUserNo: t } = this.query;
        var { collectionActivityNo: a, displayType: o } = (0, r.g)(e);
        if (a) {
            (0, r.bK)(a, {
                isSelf: (0, r.cf)(t),
                displayType: o
            });
        }
    }
});
</script>
<style>
page {
    background-color: #f5f5f5;
    padding-bottom: env(safe-area-inset-bottom);
}
.fo {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.fo .czs {
    align-items: center;
    bottom: 24rpx;
    display: flex;
    padding: 32rpx 32rpx 0;
    width: 100%;
}
.fo .czs .bb8 {
    border-radius: 8rpx;
    height: 120rpx;
    margin-right: 24rpx;
    overflow: hidden;
    width: 120rpx;
}
.fo .czs .g4 {
    color: #151516;
    font-size: 38rpx;
    font-weight: 700;
    line-height: 1;
}
.fo .gmx {
    align-items: stretch;
    display: flex;
    padding: 48rpx 0;
    width: 100%;
}
.fo .gmx .cvu {
    flex-grow: 1;
}
.fo .gmx .cvu .gmy {
    color: #151516;
    font-size: 44rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 16rpx;
    text-align: center;
}
.fo .gmx .cvu .gmy .acl {
    font-size: 32rpx;
    line-height: 1;
}
.fo .gmx .cvu .gmz {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    text-align: center;
}
.ach {
    padding-bottom: 24rpx;
}
.tz {
    padding-top: 322rpx;
}
.tz .t0 {
    display: block;
    height: 160rpx;
    margin: 0 auto 60rpx;
    width: 160rpx;
}
.tz .t1 {
    color: #9c9c9c;
    text-align: center;
}
</style>
