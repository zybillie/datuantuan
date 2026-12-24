<template>
    <view>
        <v class="h1r">
            <v class="fo">
                <v class="awl">
                    <v class="h1t">跟团号：</v>
                    <v class="h1u">{{ item.participateNo }}</v>
                    <v class="c2f" v-if="item.helpSellNickName">
                        (
                        <v class="e7_">{{ item.helpSellNickName }}</v>
                        的帮卖订单)
                    </v>
                </v>
                <v class="awm">
                    <c0 :status="item.aggregateStatus"></c0>
                </v>
            </v>
            <e useNew @onImpr="handleImpr">
                <v class="fjl">
                    <v class="fqc">
                        <j externalClass="g3" mode="aspectFill" :src="item.avatar"></j>
                    </v>
                    <v class="fpf">{{ item.nickName }}</v>
                    <v @tap.native.stop.prevent="n8" class="ef">
                        <v class="ek">{{ item.activityTitle }}</v>
                        <v class="ev"></v>
                    </v>
                </v>
            </e>
            <v class="alz">
                <scroll-view enableFlex scrollX class="amb" v-if="item.subOrderList && item.subOrderList.length > 1">
                    <v class="amd" v-for="(order, index) in item.subOrderList" :key="index">
                        <v class="alb">
                            <j externalClass="fj" mode="aspectFill" :src="order.thumbUrl"></j>
                        </v>

                        <v class="ai0">
                            <text>{{ order.goodsName }}</text>
                            <text v-if="order.goodsSpecification">({{ order.goodsSpecification || '' }})</text>
                        </v>
                    </v>
                    <v class="amc"></v>
                </scroll-view>
                <v class="ama" v-else>
                    <v class="alb">
                        <j externalClass="fj" mode="aspectFill" :src="item.subOrderList[0].thumbUrl"></j>
                    </v>
                    <v class="ai0">
                        <text>{{ item.subOrderList[0].goodsName }}</text>
                        <text v-if="item.subOrderList[0].goodsSpecification">({{ item.subOrderList[0].goodsSpecification || '' }})</text>
                    </v>
                </v>
                <v class="al1">
                    <v class="al2">￥{{ item.payAmountStr }}</v>
                </v>
            </v>
            <v class="f2x">
                <v class="h14">
                    <v @tap.native.stop.prevent="handleAfterSales" class="h15 btn">{{ isExpress ? '去发货' : '去处理' }}</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import __wtu_imp_e from '../../../../e/b1/b';
import c0 from '../../../../e/c0/a';
import a from '../../../../e/bv/e';
var r = require('../../../../c');
var e = 6833018;
var s = 6833016;
(0, r.p)({
    p: {
        isExpress: Boolean,
        item: [3, {}]
    },
    d: {},
    lifetimes: {},
    m: {
        handleImpr() {
            var { isExpress: r } = this;
            this.$impr({
                page_el_sn: r ? e : s
            });
        },
        n8() {
            var { isExpress: e } = this;
            var { activityNo: s } = this.item;
            this.$click({
                page_el_sn: e ? 6833467 : 6833468
            });
            (0, r.bK)(s);
        },
        handleAfterSales() {
            var { item: a, isExpress: i } = this;
            this.$click({
                page_el_sn: i ? e : s
            });
            (0, r.O)(
                i
                    ? {
                          url: r.L.orderDetailB,
                          params: {
                              order_sn: a.parentOrderSn
                          }
                      }
                    : {
                          url: r.L.orderAfterSales,
                          params: {
                              order_sn: a.parentOrderSn,
                              is_b: 1
                          }
                      }
            );
            this.t('forward');
        }
    }
});
</script>
<style>
.h1r {
    background: #fff;
    padding: 36rpx 24rpx;
}
.h1r .fo {
    color: #151516;
    font-size: 32rpx;
    justify-content: space-between;
    white-space: nowrap;
}
.h1r .fo,
.h1r .fo .awl {
    align-items: center;
    display: flex;
    overflow: hidden;
}
.h1r .fo .awl {
    color: #9c9c9c;
}
.h1r .fo .awl .h1t {
    color: #151516;
    font-weight: 700;
}
.h1r .fo .awl .h1u {
    color: #ff6722;
    font-family: ktt-number;
    font-weight: 400;
    margin-right: 6rpx;
}
.h1r .fo .awl .c2f {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    overflow: hidden;
    white-space: nowrap;
}
.h1r .fo .awl .e7_ {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.h1r .fo .awm {
    flex-shrink: 0;
    margin-left: 12rpx;
}
.h1r .fjl {
    align-items: center;
    display: flex;
    overflow: hidden;
    padding: 24rpx 0;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.h1r .fjl .fqc {
    border-radius: 8rpx;
    flex-shrink: 0;
    margin-right: 12rpx;
    overflow: hidden;
}
.h1r .fjl .fqc,
.h1r .fjl .fqc .g3 {
    height: 64rpx;
    width: 64rpx;
}
.h1r .fjl .fpf {
    color: #151516;
    flex-grow: 1;
    flex-shrink: 0;
    font-size: 32rpx;
    margin-right: 12rpx;
    min-width: 180rpx;
}
.h1r .fjl .ef,
.h1r .fjl .fpf {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.h1r .fjl .ef {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    justify-content: space-between;
}
.h1r .fjl .ef .ek {
    color: #151519;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.h1r .fjl .ef .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    flex-shrink: 0;
    height: 26rpx;
    width: 26rpx;
}
.h1r .alz {
    line-height: 1;
    position: relative;
}
.h1r .alz .al1 {
    align-items: center;
    background: hsla(0, 0%, 100%, 0.96);
    bottom: 0;
    display: flex;
    justify-content: flex-end;
    position: absolute;
    right: 0;
    text-align: right;
    top: 0;
    width: 146rpx;
}
.h1r .alz .al1 .al2 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
}
.h1r .alz .alb {
    border-radius: 8rpx;
    overflow: hidden;
    position: relative;
}
.h1r .alz .alb,
.h1r .alz .alb image {
    height: 132rpx;
    width: 132rpx;
}
.h1r .alz .ama {
    align-items: center;
    display: flex;
}
.h1r .alz .ama .ai0 {
    color: #151516;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-left: 16rpx;
    max-height: 80rpx;
    max-width: 338rpx;
    overflow: hidden;
    text-overflow: ellipsis;
}
.h1r .alz .amb {
    display: flex;
    height: 202rpx;
}
.h1r .alz .amb .amc {
    padding-right: 190rpx;
}
.h1r .alz .amb .amd {
    height: 202rpx;
    margin-right: 16rpx;
    width: 132rpx;
}
.h1r .alz .amb .ai0 {
    color: #151516;
    font-size: 26rpx;
    line-height: 38rpx;
    margin-top: 4rpx;
    overflow: hidden;
    position: relative;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
    word-break: break-all;
}
.h1r .f2x {
    font-size: 28rpx;
    line-height: 1;
    margin-top: 32rpx;
}
.h1r .f2x .h14 {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
.h1r .f2x .btn {
    border-radius: 6rpx;
    color: #151516;
    margin-right: 16rpx;
    overflow: hidden;
    padding: 16rpx 20rpx;
}
.h1r .f2x .btn:last-child {
    margin-right: 0;
}
.h1r .f2x .h15 {
    background: var(--theme-color-green, #07c160);
    color: #fff;
}
</style>
