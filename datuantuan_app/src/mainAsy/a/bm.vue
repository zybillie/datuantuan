<template>
    <view>
        <c @close="handleClose" :showClose="false">
            <v class="dd">
                <v @tap.native="handleClose" class="g0"></v>
                <v class="a7d">
                    <v class="h a7h">
                        <a :src="bizToastData.feed.participantList[0].avatar || defaultAvatar[0]" vClass="a7e"></a>
                    </v>
                    <v class="h a7g">
                        <a :src="bizToastData.feed.participantList[1].avatar || defaultAvatar[1]" vClass="a7e"></a>
                    </v>
                    <v class="h a7f">
                        <a :src="bizToastData.feed.participantList[2].avatar || defaultAvatar[2]" vClass="a7e"></a>
                    </v>
                </v>
                <v class="a7i" v-if="bizToastData.feed.participateCount">{{ bizToastData.feed.participateCount }}人跟团成功</v>
                <v class="a7i" v-else-if="bizToastData.feed.visitCount">{{ bizToastData.feed.visitCount }}人正在浏览</v>
                <block v-if="!!bizToastData.order.discountAmount">
                    <v class="t">
                        订单待支付，已享优惠
                        <text class="a7j">{{ formate.formatPrice(bizToastData.order.discountAmount) }}元</text>
                    </v>
                    <v class="jz">
                        <cx :endTime="bizToastData.order.expireTime" externalClass="a7w"></cx>
                        后订单取消
                    </v>
                </block>
                <v class="t" v-else>
                    订单待支付,
                    <cx :endTime="bizToastData.order.expireTime" externalClass="a7v"></cx>
                    后取消
                </v>
                <v class="a7k a7l" v-if="bizToastData.order.subOrderList.length === 1">
                    <v class="a7s">
                        <a :src="bizToastData.order.subOrderList[0].thumbUrl || DEFAULT_GOODS_IMGS" vClass="a7t"></a>
                        <v class="a7u"></v>
                    </v>
                    <v class="a7m">
                        <v class="j2">{{ bizToastData.order.subOrderList[0].goodsName }}</v>
                        <v class="ahc">{{ bizToastData.order.subOrderList[0].goodsSpecification }}</v>
                        <v class="a7n" v-if="bizToastData.order.subOrderList[0].goodsNumber">
                            <text>共{{ bizToastData.order.subOrderList[0].goodsNumber }}件，需支付</text>
                            <text class="ep">¥{{ formate.formatPrice(bizToastData.order.orderAmount) }}</text>
                        </v>
                    </v>
                </v>
                <v class="a7k a7o" v-else>
                    <scroll-view scrollX class="goodsScroll">
                        <v class="a7q">
                            <v class="a7r" v-for="(item, index) in bizToastData.order.subOrderList" :key="index">
                                <v class="a7s">
                                    <a :src="item.thumbUrl || DEFAULT_GOODS_IMGS" vClass="a7t"></a>
                                    <v class="a7u"></v>
                                </v>

                                <v class="j2">{{ item.goodsName }}</v>

                                <v class="dj">+{{ item.goodsNumber }}件</v>
                            </v>
                        </v>
                    </scroll-view>
                    <v class="a7m">
                        <v :class="'a7n ' + (bizToastData.order.orderAmount > 99999 ? 'a7p' : '')">
                            ¥
                            <text class="ep">{{ formate.formatPrice(bizToastData.order.orderAmount) }}</text>
                        </v>
                        <v class="vz">
                            <v v-if="total">共{{ total }}件</v>
                        </v>
                    </v>
                </v>
                <v @tap.native="goToOrderDetail" class="btn">去支付</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import cx from '../../e/0/a';
import __wtu_imp_a from '../../e/bv/e';
var r = require('../../c');
(0, r.p)({
    d: {
        DEFAULT_GOODS_IMGS: r.ar
    },
    p: {
        bizToastData: [
            3,
            {},
            function (r) {
                var a;
                var t;
                if ((null === (t = null === (a = null == r ? void 0 : r.order) || void 0 === a ? void 0 : a.subOrderList) || void 0 === t ? void 0 : t.length) > 0) {
                    var e = r.order.subOrderList.reduce((r, a) => r + a.goodsNumber, 0);
                    this.s({
                        total: e
                    });
                }
            }
        ]
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
            for (var a = new Set(); a.size < 3 && a.size < r.fb.length; ) {
                var t = Math.floor(Math.random() * r.fb.length);
                a.add(r.fb[t]);
            }
            this.s({
                defaultAvatar: [...a]
            });
        }
    },
    m: {
        handleClose() {
            this.t('close');
        },
        goToOrderDetail() {
            var a;
            var t;
            this.handleClose();
            if (null === (t = null === (a = this.bizToastData) || void 0 === a ? void 0 : a.order) || void 0 === t ? void 0 : t.parentOrderSn) {
                var e = {
                    order_sn: this.bizToastData.order.parentOrderSn
                };
                (0, r.O)({
                    url: r.L.toPayOrderDetail,
                    params: e
                });
            }
        }
    }
});
</script>
<style>
.dd {
    background: #fff;
    border-radius: 16rpx;
    padding-bottom: 40rpx;
    padding-top: 56rpx;
    position: relative;
    width: 580rpx;
}
.a7d {
    left: 207rpx;
    position: absolute;
    top: -40rpx;
    width: 166rpx;
    z-index: 1;
}
.a7d .h {
    border: 4rpx solid #fff;
    border-radius: 50%;
    height: 82rpx;
    overflow: hidden;
    width: 82rpx;
}
.a7d .a7e {
    border-radius: 50%;
    display: block;
    height: 100%;
    width: 100%;
}
.a7d .a7f {
    right: 0;
    z-index: 1;
}
.a7d .a7f,
.a7d .a7g {
    position: absolute;
    top: 0;
}
.a7d .a7g {
    right: 42rpx;
    z-index: 2;
}
.a7d .a7h {
    left: 0;
    position: absolute;
    top: 0;
    z-index: 3;
}
.a7i {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
    min-height: 28rpx;
}
.a7i,
.t {
    text-align: center;
}
.t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
    margin-top: 40rpx;
    white-space: nowrap;
}
.jz {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 24rpx;
    text-align: center;
}
.a7j {
    color: #ff6722;
}
.a7k {
    margin: 40rpx auto 0;
}
.a7l {
    background: #f7f7f7;
    border-radius: 8rpx;
    display: flex;
    height: 144rpx;
    padding: 12rpx;
    width: 500rpx;
}
.a7l .a7m {
    padding-left: 12rpx;
    position: relative;
}
.a7l .a7m .j2 {
    color: #151516;
    font-size: 28rpx;
    line-height: 36rpx;
}
.a7l .a7m .ahc,
.a7l .a7m .j2 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 340rpx;
    word-break: break-all;
}
.a7l .a7m .ahc {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 8rpx;
}
.a7l .a7m .a7n {
    bottom: 4rpx;
    color: #58595b;
    font-size: 24rpx;
    left: 12rpx;
    line-height: 1;
    position: absolute;
}
.a7l .a7m .ep {
    color: #ff6722;
    font-family: sjzt;
    font-size: 28rpx;
}
.a7o {
    background: #f7f7f7;
    border-radius: 8rpx;
    height: 212rpx;
    padding-right: 140rpx;
    position: relative;
    width: 500rpx;
}
.a7o .a7m {
    bottom: 0;
    opacity: 0.95;
    position: absolute;
    right: 0;
    text-align: center;
    top: 0;
    width: 140rpx;
}
.a7o .a7m .vz {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 10rpx;
}
.a7o .a7m .a7n {
    color: #ff6722;
    font-family: sjzt;
    font-size: 26rpx;
    font-weight: 700;
    margin-top: 70rpx;
}
.a7o .a7m .ep {
    font-family: sjzt;
    font-size: 30rpx;
}
.a7o .a7m .a7p {
    font-size: 22rpx;
}
.a7o .a7m .a7p .ep {
    font-size: 26rpx;
}
.a7o .a7q {
    display: flex;
    flex-wrap: nowrap;
    justify-content: flex-start;
    padding-left: 12rpx;
}
.a7o .a7r {
    flex-shrink: 0;
    margin-right: 12rpx;
    padding-top: 12rpx;
    width: 120rpx;
}
.a7o .dj {
    color: #58595b;
    font-weight: 400;
    line-height: 24rpx;
}
.a7o .dj,
.a7o .j2 {
    font-size: 24rpx;
    margin-top: 8rpx;
    text-align: center;
}
.a7o .j2 {
    color: #151516;
    height: 32rpx;
    line-height: 32rpx;
    overflow: hidden;
    word-break: break-all;
}
.a7o .ahc {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    text-align: center;
}
.a7s {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 120rpx;
    overflow: hidden;
    position: relative;
    width: 120rpx;
}
.a7t {
    height: 100%;
    width: 100%;
}
.a7u {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 120rpx;
    overflow: hidden;
    right: 0;
    top: 0;
    width: 120rpx;
}
.a7u,
.g0 {
    position: absolute;
}
.g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f14b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.btn {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin: 40rpx auto 0;
    text-align: center;
    width: 500rpx;
}
.a7v {
    font-size: 34rpx !important;
}
.a7v,
.a7w {
    color: #ff6722;
}
</style>
