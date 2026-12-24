<template>
    <view>
        <c @close="closeDialog" :showClose="false">
            <v class="ci">
                <v @tap.native="closeDialog" class="bq"></v>
                <v class="cj">我的奖品({{ displayList.length }})</v>
                <scroll-view scrollY class="ck">
                    <block v-if="displayList && displayList.length">
                        <v class="cp" v-for="(item, index) in displayList" :key="index">
                            <v
                                :class="item.prizeStatus === PRIZE_STATUS.NORMAL ? 'cr' : 'cs'"
                                :style="index === displayList.length - 1 ? 'margin-bottom: 0rpx;' : ''"
                                v-if="item.prizeType === LW_PRIZE_TYPE.CUSTOM_PRIZE"
                            >
                                <v class="cx" v-if="item.prizeStatus === PRIZE_STATUS.EXPIRED"></v>
                                <v class="cv" v-if="item.prizeStatus === PRIZE_STATUS.USED"></v>
                                <v class="cz">
                                    <v class="c1">{{ item.titleText }}</v>
                                    <v class="b5">{{ item.discountText }}</v>
                                </v>
                                <v class="c7">
                                    <v class="c8">
                                        <v>兑奖微信:</v>
                                        <v class="c9">
                                            {{ item.redeemWxId }}
                                            <v @tap.native="k2($event, { wxId: item.redeemWxId })" class="b0" :data-wxId="item.redeemWxId">复制</v>
                                        </v>
                                    </v>
                                    <v class="c_">
                                        如何兑奖
                                        <v @tap.native.stop.prevent.capture="aeD($event, { index })" class="c-" :data-index="index"></v>
                                    </v>
                                    <v class="b8">{{ item.redeemDeadline }}</v>
                                </v>
                            </v>

                            <v
                                :class="item.isAfterSale && item.orderStatus ? 'cq' : 'co'"
                                :style="index === displayList.length - 1 ? 'margin-bottom: 0rpx;' : ''"
                                v-else-if="item.prizeType === LW_PRIZE_TYPE.PHYSICAL_PRIZE"
                            >
                                <v :class="item.isAfterSale ? 'cu' : 'ct'" v-if="item.orderStatus">{{ item.orderStatusText }}</v>
                                <v class="cz">
                                    <v class="c0">{{ item.titleText }}</v>
                                </v>
                                <v class="c2">
                                    <block v-if="item.prizeStatus === PHYSICAL_PRIZE_STATUS.LOGISTICS || item.prizeStatus === PHYSICAL_PRIZE_STATUS.SUCCESS">
                                        <v
                                            @tap.native.stop.prevent="k0($event, { currentIndex: index, currentPrize: item })"
                                            class="c5"
                                            :data-current-index="index"
                                            :data-current-prize="item"
                                        >
                                            {{ item.prizeStatus === PHYSICAL_PRIZE_STATUS.LOGISTICS ? '填写收货地址' : '查看奖品发放详情' }}
                                            <v class="c6"></v>
                                        </v>
                                        <v class="c3" v-if="item.prizeStatus === PHYSICAL_PRIZE_STATUS.LOGISTICS">请在截团前填写物流信息，方便团长及时发货</v>
                                    </block>
                                    <v class="c4" v-else>暂不可填写地址，请联系团长提供收货信息</v>
                                </v>
                            </v>

                            <v :class="item.prizeStatus === PRIZE_STATUS.NORMAL ? 'co' : 'cq'" :style="index === displayList.length - 1 ? 'margin-bottom: 0rpx;' : ''" v-else>
                                <v class="cx" v-if="item.prizeStatus === PRIZE_STATUS.EXPIRED"></v>
                                <v class="cw" v-if="item.prizeStatus === PRIZE_STATUS.USED"></v>
                                <v class="cz">
                                    <v class="b3">
                                        <v>¥</v>
                                        <v class="b4">{{ item.discountAmount }}</v>
                                    </v>
                                    <v class="b5">{{ item.discountText }}</v>
                                </v>
                                <v class="c7">
                                    <v class="b8">{{ item.timeText }}</v>
                                    <v class="b7">可在该团长的团购中使用</v>
                                </v>
                            </v>
                        </v>
                        <v @tap.native="aeF" class="da" v-if="showExplainTip">
                            优惠券说明
                            <v class="db"></v>
                        </v>
                    </block>
                    <v class="cl" v-else>
                        <v class="cm"></v>
                        <v class="cn">暂无奖品</v>
                    </v>
                </scroll-view>
            </v>
        </c>
        <i overDialog @confirm="aeE" confirmText="知道了" v-if="showRedeemMethodDialog">
            <v class="dc">
                <v class="t">微信兑奖流程</v>
                <v class="dd">
                    <v>
                        <v>第一步：复制微信号</v>
                        <v>第一步：添加团长微信</v>
                        <v>第三步：将保存的照片或截图发给团长</v>
                    </v>
                </v>
            </v>
        </i>
    </view>
</template>

<script>
import __wtu_imp_c from '../../e/b4/e/a';
import __wtu_imp_i from '../../e/cl/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
var r = require('../$/g4');
var i = require('../$/g5');
require('../../n/bh/a');
var t = {
    NORMAL: 0,
    EXPIRED: 1,
    USED: 2
};
(0, e.p)({
    p: {
        prizeList: [
            4,
            [],
            function (e) {
                if (e.length && this.currentIndex < 0) {
                    this.formatPrizeList(e);
                }
            }
        ],
        fromOrderChance: [2, false]
    },
    lifetimes: {
        detached() {
            e.J.cancel(209);
        }
    },
    d: {
        LW_PRIZE_TYPE: r.L,
        PRIZE_STATUS: t,
        PHYSICAL_PRIZE_STATUS: i.P,
        displayList: [],
        showExplainTip: false,
        currentIndex: -1,
        showRedeemMethodDialog: false
    },
    m: {
        formatPrizeList(i) {
            var o;
            var s = !!i.find((e) => e.prizeType === r.L.DISCOUNT_COUPON || e.prizeType === r.L.CASH_COUPON);
            o = i.map((i) => {
                var o;
                var s;
                var d;
                var a;
                var n;
                var c;
                var u;
                var p;
                var P;
                var m = e.N.price(i.couponPrize && i.couponPrize.minAmount, 100);
                var z = e.N.price(i.couponPrize && i.couponPrize.discountAmount, 100);
                var S = e.N.formatTime(Math.floor(i.couponPrize && i.couponPrize.endTime / 1000), 'YYYY/MM/dd hh:mm') + '后过期';
                if (i.prizeType === r.L.DISCOUNT_COUPON) {
                    (s = '满' + m + '可用'), (c = i.couponPrize.prizeStatus);
                } else {
                    i.prizeType === r.L.CASH_COUPON
                        ? ((s = '无门槛优惠券'), (c = i.couponPrize.prizeStatus))
                        : i.prizeType === r.L.PHYSICAL_PRIZE
                        ? ((o = i.goodsPrize && i.goodsPrize.goodsPrizeName),
                          (c = i.goodsPrize.prizeStatus),
                          (p = i.goodsPrize.orderAggregateStatus || ''),
                          (u = e.V[p] || ''),
                          (P = !(p === e.U.PAY || p === e.U.SHIP)))
                        : ((c = i.customPrize.prizeStatus),
                          (o = i.customPrize && i.customPrize.customPrizeName),
                          (s = '兑换码:' + (d = i.customPrize && i.customPrize.redeemCode)),
                          (a = e.N.formatTime(Math.floor(i.customPrize && i.customPrize.redeemDeadline / 1000), 'YYYY/MM/dd hh:mm') + '后过期'),
                          (n = i.customPrize && i.customPrize.redeemWxId));
                }
                return {
                    discountAmount: z,
                    titleText: o,
                    timeText: S,
                    prizeType: i.prizeType,
                    prizeStatus: c || t.NORMAL,
                    discountText: s,
                    redeemCode: d,
                    redeemDeadline: a,
                    redeemWxId: n,
                    recordSn: i.recordSn,
                    orderSn: i.goodsPrize && i.goodsPrize.orderSn,
                    collectionActivityNo: i.shadowActivityNo,
                    orderStatus: p,
                    orderStatusText: u,
                    isAfterSale: P
                };
            });
            this.s({
                displayList: o,
                showExplainTip: s
            });
        },
        k2(r) {
            var { wxid: i } = (0, e.g)(r);
            (0, e.P)({
                data: i
            });
        },
        closeDialog() {
            var e = {};
            if (this.fromOrderChance) {
                e.fromOrderChance = true;
            }
            this.t('close', e);
        },
        aeD() {
            this.s({
                showRedeemMethodDialog: true
            });
        },
        aeE() {
            this.s({
                showRedeemMethodDialog: false
            });
        },
        aeF() {
            (0, e.T)({
                pageName: 'ktt_point_rule',
                params: {
                    is_lw_coupon: true
                }
            });
        },
        k0(r) {
            var { currentPrize: t, currentIndex: o } = (0, e.g)(r);
            var s = e.L.orderDetail;
            if (t.prizeStatus === i.P.LOGISTICS) {
                s = e.L.logisticsInfo;
                this.s({
                    currentIndex: o
                });
                e.J.cancel(209);
                e.J.listen(209, (r) => {
                    var { currentIndex: t, displayList: o } = this;
                    o[t].orderSn = r.orderSn;
                    o[t].prizeStatus = i.P.SUCCESS;
                    o[t].orderStatus = e.U.PAY;
                    o[t].orderStatusText = e.V[e.U.PAY];
                    o[t].isAfterSale = false;
                    this.s({
                        displayList: o,
                        currentIndex: t
                    });
                });
            }
            (0, e.O)({
                url: s,
                params: {
                    lw_record_sn: t.recordSn,
                    order_sn: t.orderSn,
                    collection_activity_no: t.collectionActivityNo
                }
            });
        }
    }
});
</script>
<style>
.ci {
    background: #fff;
    border-radius: 16rpx;
    padding-bottom: 48rpx;
    position: relative;
    width: 590rpx;
}
.ci .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0dee.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.ci .cj {
    color: #151516;
    display: flex;
    font-size: 36rpx;
    font-weight: 500;
    justify-content: center;
    margin-bottom: 40rpx;
    padding-top: 42rpx;
}
.ci .ck {
    max-height: 1020rpx;
    max-height: 66vh;
    min-height: 300rpx;
    overflow: scroll;
    padding: 0rpx 32rpx;
}
.ci .ck,
.ci .ck .cl {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.ci .ck .cl {
    height: 560rpx;
}
.ci .ck .cl .cm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/eef7.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 144rpx;
    margin-top: -40rpx;
    width: 160rpx;
}
.ci .ck .cl .cn {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 44rpx;
}
.ci .ck .co {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9186.png.slim.png');
    background-size: 526rpx 164rpx;
    display: flex;
    height: 164rpx;
    margin: 24rpx 0rpx;
    width: 526rpx;
}
.ci .ck .co:nth-child(1) {
    margin-top: 0rpx;
}
.ci .ck .cp {
    position: relative;
}
.ci .ck .cp .cq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ad90.png.slim.png');
    background-size: 526rpx 164rpx;
    display: flex;
    height: 164rpx;
    margin: 24rpx 0rpx;
    width: 526rpx;
}
.ci .ck .cp .cq:nth-child(1) {
    margin-top: 0rpx;
}
.ci .ck .cp .cr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/372a.png.slim.png');
    background-size: 526rpx 220rpx;
    display: flex;
    height: 220rpx;
    margin: 24rpx 0rpx;
    width: 526rpx;
}
.ci .ck .cp .cr:nth-child(1) {
    margin-top: 0rpx;
}
.ci .ck .cp .cs {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3c40.png.slim.png');
    background-size: 526rpx 220rpx;
    display: flex;
    height: 220rpx;
    margin: 24rpx 0rpx;
    width: 526rpx;
}
.ci .ck .cp .cs:nth-child(1) {
    margin-top: 0rpx;
}
.ci .ck .cp .ct {
    background: rgba(255, 153, 0, 0.6);
}
.ci .ck .cp .ct,
.ci .ck .cp .cu {
    align-items: center;
    border-radius: 0rpx 10rpx 0rpx 10rpx;
    color: #fff;
    display: flex;
    font-size: 22rpx;
    height: 30rpx;
    justify-content: center;
    position: absolute;
    right: 0;
    width: 86rpx;
}
.ci .ck .cp .cu {
    background: rgba(0, 0, 0, 0.16);
}
.ci .ck .cp .cv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2819.png.slim.png');
}
.ci .ck .cp .cv,
.ci .ck .cp .cw {
    background-size: 86rpx 30rpx;
    height: 30rpx;
    position: absolute;
    right: 0;
    width: 86rpx;
}
.ci .ck .cp .cw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7351.png.slim.png');
}
.ci .ck .cp .cx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7926.png.slim.png');
    background-size: 86rpx 30rpx;
    height: 30rpx;
    position: absolute;
    right: 0;
    width: 86rpx;
}
.ci .ck .cp .cz {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 20rpx 0rpx;
    width: 212rpx;
}
.ci .ck .cp .cz .b3 {
    align-items: baseline;
    color: rgba(0, 0, 0, 0.64);
    display: flex;
    font-size: 36rpx;
    font-weight: 600;
    justify-content: center;
}
.ci .ck .cp .cz .b3 .b4 {
    font-size: 56rpx;
    margin-left: 4rpx;
}
.ci .ck .cp .cz .c0,
.ci .ck .cp .cz .c1 {
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    color: rgba(0, 0, 0, 0.64);
    display: -webkit-box;
    font-size: 32rpx;
    font-weight: 500;
    max-width: 134rpx;
    overflow: hidden;
    text-align: center;
}
.ci .ck .cp .cz .c1 {
    margin-bottom: 12rpx;
}
.ci .ck .cp .cz .b5 {
    color: rgba(0, 0, 0, 0.64);
    display: flex;
    font-size: 24rpx;
    justify-content: center;
}
.ci .ck .cp .c2 {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-left: 24rpx;
    width: 314rpx;
}
.ci .ck .cp .c2 .c3,
.ci .ck .cp .c2 .c4 {
    color: #58595b;
    font-size: 24rpx;
}
.ci .ck .cp .c2 .c4 {
    line-height: 32rpx;
    margin-right: 16rpx;
    margin-top: 8rpx;
}
.ci .ck .cp .c2 .c5 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    line-height: 28rpx;
}
.ci .ck .cp .c2 .c5 .c6 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/71ba.png.slim.png');
    background-size: 24rpx 48rpx;
    display: inline;
    height: 48rpx;
    width: 24rpx;
}
.ci .ck .cp .c7 {
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 10rpx;
    padding: 40rpx 0rpx 40rpx 24rpx;
    width: 314rpx;
}
.ci .ck .cp .c7 .b8 {
    font-weight: 400;
}
.ci .ck .cp .c7 .b7,
.ci .ck .cp .c7 .b8 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
}
.ci .ck .cp .c7 .b7 {
    margin-top: 16rpx;
}
.ci .ck .cp .c7 .c8 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
.ci .ck .cp .c7 .c8 .c9 {
    align-items: center;
    display: flex;
    font-size: 24rpx;
    margin-top: 6rpx;
}
.ci .ck .cp .c7 .c8 .c9 .b0 {
    align-items: center;
    border: 2rpx solid hsla(0, 0%, 61%, 0.5);
    border-radius: 4rpx;
    display: flex;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    line-height: 24rpx;
    margin-left: 8rpx;
    width: 64rpx;
}
.ci .ck .cp .c7 .c_ {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    margin-bottom: 18rpx;
    margin-top: 10rpx;
}
.ci .ck .cp .c7 .c_ .c- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4541.png.slim.png');
    background-position-y: center;
    background-repeat: no-repeat;
    background-size: 28rpx 28rpx;
    height: 28rpx;
    margin-left: 4rpx;
    width: 36rpx;
}
.ci .ck .da {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    height: 28rpx;
    justify-content: center;
    margin-top: 34rpx;
}
.ci .ck .da .db {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/eea1.png.slim.png');
    background-repeat: no-repeat;
    background-size: 28rpx 28rpx;
    height: 28rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.dc .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.dc .dd {
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    justify-content: center;
    line-height: 42rpx;
    margin-top: 20rpx;
    text-align: left;
}
</style>
