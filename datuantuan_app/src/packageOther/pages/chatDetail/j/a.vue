<template>
    <view>
        <p slow @close="close" :show="showOrderListDialog" title="请选择您要核对的订单">
            <v class="hv7" slot="body">
                <v class="ach" v-if="orderList.length > 0">
                    <scroll-view scrollY @scroll="handleScroll" :scrollTop="listScrollTop" style="height: 816rpx">
                        <s @loadMore="loadMore" :hasMore="hasMore" noMoreBgColor="#fff" noMoreText="" :rootMargin="100">
                            <v class="ads" :data-index="index" v-for="(item, index) in orderList" :key="index">
                                <v class="ef">
                                    <text class="ek">{{ item.activityTitle }}</text>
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
                                                        {{ tools.stdFormatPrice(order.goodsPrice) }}
                                                    </v>
                                                    <v class="g5">+{{ order.goodsNumber }}件</v>
                                                </v>
                                            </v>
                                        </v>

                                        <v class="fkp" v-if="idx === 0">
                                            <v @tap.native="gotoOrder($event, { item })" class="cly" :data-item="item">查看订单</v>
                                            <v @tap.native="or($event, { item })" class="cly" :data-item="item">复制订单</v>
                                            <v @tap.native="handleSelectOrder($event, { item })" class="cly" :data-item="item">发送订单</v>
                                        </v>
                                    </v>
                                </v>

                                <v
                                    @tap.native.stop.prevent="handleExpend($event, { index })"
                                    class="bn-"
                                    :data-index="index"
                                    v-if="item.subOrderList.length > 1 && !item.showAllList"
                                >
                                    展开
                                </v>

                                <v @tap.native.stop.prevent="handleFlod($event, { index })" class="fkq" :data-index="index" v-if="item.showAllList">折叠</v>
                            </v>
                        </s>
                        <v class="hv6"></v>
                    </scroll-view>
                </v>
                <v class="bov" v-else>
                    <v class="c8m">
                        <v class="bl4"></v>
                        <v class="hv5">暂无订单</v>
                    </v>
                </v>
            </v>
        </p>
        <wh @close="ox" :isB="isB" :orderSn="selectedItem.parentOrderSn" v-if="copyOrderPanelVisible"></wh>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import s from '../../../../e/b4/h/b';
import wh from '../../../../mainAsy/a/cb';
import j from '../../../../e/b6/b';
import a from '../../../../e/bv/e';
var r = require('../../../../c');
(0, r.p)({
    p: {
        orderList: [4, []],
        hasMore: [2, true],
        showOrderListDialog: [2, false],
        isB: [2, false]
    },
    d: {
        listScrollTop: 0,
        selectedItem: {},
        copyOrderPanelVisible: false
    },
    m: {
        handleExpend(s) {
            var { index: e } = (0, r.g)(s);
            var { orderList: t } = this;
            t[e].showAllList = true;
            this.s({
                orderList: t
            });
            this.listScrollTop = this.scrollTop || 0;
        },
        handleFlod(s) {
            var { index: e } = (0, r.g)(s);
            var { orderList: t } = this;
            if (t[e].showAllList) {
                t[e].showAllList = false;
                this.s({
                    orderList: t,
                    listScrollTop: this.listScrollTop
                });
            }
        },
        or(s) {
            var { item: e } = (0, r.g)(s);
            this.s({
                copyOrderPanelVisible: true
            });
            this.s({
                selectedItem: e
            });
        },
        ox(r) {
            this.s({
                copyOrderPanelVisible: false
            });
        },
        gotoOrder(s) {
            var { item: e } = (0, r.g)(s);
            var t = r.L.orderDetailB;
            this.isB || (t = r.L.orderDetail);
            (0, r.O)({
                url: t,
                params: {
                    order_sn: e.parentOrderSn
                }
            });
        },
        handleScroll(r) {
            var { scrollTop: s } = r.detail;
            this.scrollTop = s;
        },
        handleSelectOrder(s) {
            var { item: e } = (0, r.g)(s);
            this.close();
            this.t('setOrderInfo', {
                data: e
            });
        },
        loadMore() {
            this.t('loadMore');
        },
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.hv7 {
    width: 750rpx;
}
.hv7 .ach {
    background: #fff;
    height: 816rpx;
    overflow: scroll;
    padding: 0 0 24rpx;
    width: 100%;
}
.hv7 .ach .ads {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    margin-top: 32rpx;
}
.hv7 .ach .ads .ef {
    align-items: center;
    display: flex;
    margin-bottom: 6rpx;
    padding-left: 32rpx;
}
.hv7 .ach .ads .ef .ek {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 582rpx;
}
.hv7 .ach .ads .vc {
    height: 264rpx;
    overflow: hidden;
    padding-left: 32rpx;
}
.hv7 .ach .ads .fkn {
    height: auto;
    overflow: auto;
}
.hv7 .ach .ads .fko {
    border-top: 1px solid rgba(0, 0, 0, 0.04);
}
.hv7 .ach .ads .fkp {
    color: #151516;
    display: flex;
    flex-direction: row;
    font-size: 24rpx;
    justify-content: flex-end;
    margin-bottom: 32rpx;
    width: 100%;
}
.hv7 .ach .ads .fkp .cly {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 6rpx;
    color: #151516;
    display: flex;
    height: 48rpx;
    justify-content: center;
    margin-right: 24rpx;
    position: relative;
    width: 144rpx;
}
.hv7 .ach .ads .adq {
    align-items: center;
    display: flex;
    padding: 32rpx 0;
}
.hv7 .ach .ads .adq .fj {
    border-radius: 4rpx;
    height: 120rpx;
    width: 120rpx;
}
.hv7 .ach .ads .adq .adg {
    margin-left: 16rpx;
    width: 550rpx;
}
.hv7 .ach .ads .adq .adg .d0 {
    color: #151516;
    font-size: 28rpx;
    line-height: 32rpx;
}
.hv7 .ach .ads .adq .adg .ahc,
.hv7 .ach .ads .adq .adg .d0 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}
.hv7 .ach .ads .adq .adg .ahc {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 28rpx;
    margin-top: 14rpx;
}
.hv7 .ach .ads .adq .adg .a0g {
    align-items: center;
    display: flex;
    height: 32rpx;
    justify-content: space-between;
    margin-top: 16rpx;
    width: 100%;
}
.hv7 .ach .ads .adq .adg .a0g .ep {
    color: #ff6722;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.hv7 .ach .ads .adq .adg .a0g .ep text {
    font-size: 24rpx;
    line-height: 24rpx;
}
.hv7 .ach .ads .adq .adg .a0g .g5 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
.hv7 .ach .ads .ctp {
    border: none;
}
.hv7 .ach .ads .bn-,
.hv7 .ach .ads .fkq {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 28rpx;
    padding-bottom: 32rpx;
    text-align: center;
}
.hv7 .ach .ads .bn-::after,
.hv7 .ach .ads .fkq::after {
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
.hv7 .ach .ads .bn-::after {
    transform: rotate(90deg);
}
.hv7 .ach .ads .fkq::after {
    transform: rotate(-90deg);
}
.hv7 .bov {
    align-items: center;
    background: #fff;
    display: flex;
    height: 710rpx;
    justify-content: center;
    width: 100%;
}
.hv7 .bov .c8m {
    text-align: center;
}
.hv7 .bov .c8m .bl4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c98a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 216rpx;
    width: 284rpx;
}
.hv7 .bov .c8m .hv5 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
@media only screen and (min-device-height: 812px) {
    .hv6 {
        height: 64rpx !important;
    }
}
</style>
