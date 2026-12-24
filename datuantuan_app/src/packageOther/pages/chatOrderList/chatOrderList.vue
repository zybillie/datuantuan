<template>
    <view>
        <r style="display: contents">
            <el usePlace title="订单列表"></el>
            <v class="t">
                <a src="/static/packageOther/pages/chatOrderList/wx/9199.png" vClass="ch"></a>
                请选择您要咨询的订单
            </v>
            <s @loadMore="loadMore" :hasMore="hasMore" noMoreBgColor="#fff" noMoreText="" :rootMargin="100">
                <v class="ads" :data-index="index" v-for="(item, index) in orderList" :key="index">
                    <v class="ef">
                        <v class="ek">{{ item.activityTitle }}</v>
                    </v>

                    <v :class="'vc ' + (item.showAllList ? 'fkn' : '')">
                        <v :class="'fko ' + (idx === 0 || (idx === 1 && !item.showAllList) ? 'ctp' : '')" v-for="(order, idx) in item.subOrderList" :key="idx">
                            <v class="adq">
                                <j externalClass="fj" :src="order.thumbUrl"></j>
                                <v class="adg">
                                    <v class="d0">{{ order.goodsName }}</v>
                                    <v class="ahc" v-if="order.spec">规格: {{ order.spec }}</v>
                                    <v class="a0g">
                                        <v class="ep">
                                            <text>¥</text>
                                            {{ formate.formatPrice(order.goodsPrice) }}
                                        </v>
                                        <v class="g5">+{{ order.goodsNumber }}件</v>
                                    </v>
                                </v>
                            </v>

                            <v class="fkp" v-if="idx === 0">
                                <v @tap.native="gotoOrder($event, { item })" class="cly" :data-item="item">查看订单</v>
                                <v @tap.native="copyOrderSn($event, { item })" class="cly" :data-item="item">复制订单编号</v>
                                <v @tap.native="handleSelectOrder($event, { item })" class="cly" :data-item="item" v-if="showSendOrder">发送订单</v>
                            </v>
                        </v>
                    </v>

                    <v @tap.native.stop.prevent="handleExpend($event, { index })" class="bn-" :data-index="index" v-if="item.subOrderList.length > 1 && !item.showAllList">展开</v>

                    <v @tap.native.stop.prevent="handleFlod($event, { index })" class="fkq" :data-index="index" v-if="item.showAllList">折叠</v>
                </v>
            </s>
        </r>
    </view>
</template>

<script>
var r = require('../../../@babel/runtime/w');
var e = require('../../../c');
var t = require('../../$/a5');
var o = require('../../c');
(0, t.p)({
    pageProperties: o.a4,
    data: {
        orderList: [],
        hasMore: false,
        showSendOrder: false
    },
    orderListPage: 1,
    mainUserNo: '',
    orderScene: '',
    onSignIn() {
        this.judgeJumpOrderRoute() || (this.initQuery(), (this.loadMore = (0, e.bM)(this.loadMore)), this.loadMore());
    },
    initQuery() {
        var { chat_scene: r = '1', main_user_no: e = '', order_scene: t = '' } = this.$query;
        this.mainUserNo = decodeURIComponent(e);
        this.orderScene = t;
        this.setData({
            showSendOrder: 1 === parseFloat(r)
        });
    },
    copyOrderSn(r) {
        var { item: t } = (0, e.g)(r);
        (0, e.P)({
            data: '订单编号：' + t.parentOrderSn
        });
    },
    judgeJumpOrderRoute() {
        var { order_sn: r } = this.$query;
        var { chat_order_user_no: t } = this.$query;
        if (r) {
            var o = this.$getCurrentUserNo();
            t = decodeURIComponent(t);
            (0, e.dz)({
                url: t === o ? e.L.orderDetail : e.L.orderDetailB,
                params: {
                    order_sn: r
                }
            });
            return true;
        }
    },
    loadMore: (0, e._)(function () {
        var that = this;
        var { user_no: s } = that.$query;
        if (!(s = decodeURIComponent(s))) {
            that.$error({
                msg: 'chatOrderList lack params'
            });
            return that.$showToast({
                title: '缺少关键参数',
                icon: 'none'
            });
        }
        var a = {
            page: that.orderListPage,
            size: 20,
            user_type: o.G,
            host_user_no: s,
            visitor_user_no: s
        };
        if (that.mainUserNo) {
            a.main_user_no = that.mainUserNo;
        }
        if (that.orderScene) {
            a.scene = that.orderScene;
        }
        return (0, e.o)(function () {
            return (0, e.f)(
                that.$baseRequest(
                    r(
                        r({}, o.$),
                        {},
                        {
                            data: a
                        }
                    )
                ),
                function (r) {
                    var { result: e, success: o } = r;
                    if (!e) {
                        throw new Error('empty result');
                    }
                    var s = that.orderList.concat(e.parentOrderList || []);
                    if (o) {
                        that.setData({
                            orderList: s,
                            hasMore: (e.parentOrderList || []).length > 0
                        });
                        that.orderListPage += 1;
                    }
                }
            );
        }, e.q);
    }),
    gotoOrder(r) {
        var { item: t } = (0, e.g)(r);
        (0, e.O)({
            url: e.L.orderDetail,
            params: {
                order_sn: t.parentOrderSn
            }
        });
    },
    handleSelectOrder(r) {
        var { item: t } = (0, e.g)(r);
        var { ownerUserInfo: o, parentOrderSn: s, orderAmount: a, subOrderList: i = [], activityTitle: n, ownerContactCode: d } = t;
        var u = (0, e.k)(i, '0.thumbUrl') || e.ar[0];
        e.gr.call(this, {
            toUserNo: null == o ? void 0 : o.userNo,
            contactUrl: d,
            contactUrlParams: {
                o: s
            },
            enterpriseExtParams: e.jg.call(this, {
                orderSn: s,
                orderAmountStr: e.N.price(a, 100),
                thumbUrl: u,
                activityTitle: n
            })
        });
    },
    handleExpend(r) {
        var { index: t } = (0, e.g)(r);
        var { orderList: o } = this;
        o[t].showAllList = true;
        this.setData({
            orderList: o
        });
    },
    handleFlod(r) {
        var { index: t } = (0, e.g)(r);
        var { orderList: o } = this;
        if (o[t].showAllList) {
            o[t].showAllList = false;
            this.setData({
                orderList: o
            });
        }
    }
});
</script>
<style>
.t {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    color: #151516;
    display: flex;
    font-size: 36rpx;
    font-weight: 700;
    height: 108rpx;
    padding-left: 32rpx;
}
.t .ch {
    height: 48rpx;
    width: 48rpx;
}
.ads {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    margin-top: 32rpx;
}
.ads .ef {
    align-items: center;
    display: flex;
    margin-bottom: 6rpx;
    padding: 32rpx 32rpx 0;
}
.ads .ef .ek {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 582rpx;
}
.ads .vc {
    height: 282rpx;
    overflow: hidden;
    padding-left: 32rpx;
}
.ads .fkn {
    height: auto;
    overflow: auto;
}
.ads .fko {
    border-top: 1px solid rgba(0, 0, 0, 0.04);
}
.ads .fkp {
    color: #151516;
    display: flex;
    flex-direction: row;
    font-size: 24rpx;
    justify-content: flex-end;
    margin: 24rpx 0;
    width: 100%;
}
.ads .fkp .cly {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 4px;
    color: #07c160;
    display: flex;
    height: 48rpx;
    justify-content: center;
    margin-right: 24rpx;
    padding: 0 12rpx;
    position: relative;
}
.ads .fkp .cly:not(:last-of-type) {
    border: 1px solid rgba(0, 0, 0, 0.24);
    color: #151516;
}
.ads .adq {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    display: flex;
    padding: 32rpx 0;
}
.ads .adq:last-of-type {
    border-bottom: none;
}
.ads .adq .fj {
    border-radius: 4rpx;
    height: 120rpx;
    width: 120rpx;
}
.ads .adq .adg {
    line-height: 1;
    margin-left: 16rpx;
    width: 550rpx;
}
.ads .adq .adg .d0 {
    color: #151516;
    font-size: 30rpx;
}
.ads .adq .adg .ahc,
.ads .adq .adg .d0 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}
.ads .adq .adg .ahc {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.ads .adq .adg .a0g {
    align-items: center;
    display: flex;
    height: 32rpx;
    justify-content: space-between;
    margin-top: 16rpx;
    width: 100%;
}
.ads .adq .adg .a0g .ep {
    color: #ff6722;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.ads .adq .adg .a0g .ep text {
    font-size: 24rpx;
    line-height: 24rpx;
}
.ads .adq .adg .a0g .g5 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
.ads .ctp {
    border: none;
}
.ads .bn-,
.ads .fkq {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 28rpx;
    padding-bottom: 32rpx;
    text-align: center;
}
.ads .bn-::after,
.ads .fkq::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: inline-block;
    height: 20rpx;
    margin-left: 4rpx;
    width: 28rpx;
}
.ads .bn-::after {
    transform: rotate(90deg);
}
.ads .fkq::after {
    transform: rotate(-90deg);
}
.ads:first-of-type {
    margin-top: 0;
}
</style>
