<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="hcc">
                <block v-if="backDialogType === 1">
                    <v class="t">
                        你已享受优惠
                        <text>{{ couponPriceYuan }}元</text>
                    </v>
                    <v class="dl">
                        <block v-if="participateCount > 10">{{ utils.getNumberContent(participateCount) }}人在抢，确定放弃付款吗?</block>
                        <block v-else>确定放弃付款吗?</block>
                    </v>
                    <v class="d4_" v-if="displayCouponList.length > 0">
                        <v class="akd" v-for="(item, index) in displayCouponList" :key="index">
                            <v class="bob">
                                <g mode="aspectFit" :src="item.displayImage"></g>
                                <text>{{ item.displayText }}</text>
                            </v>

                            <text class="ka">-¥{{ item.displayAmount }}</text>
                        </v>
                    </v>
                </block>
                <block v-else-if="backDialogType === 2">
                    <v class="t">
                        所买商品
                        <text>即将售罄</text>
                    </v>
                    <v class="dl">
                        <block v-if="participateCount > 10">{{ utils.getNumberContent(participateCount) }}人在抢，确定放弃付款吗?</block>
                        <block v-else>确定放弃付款吗?</block>
                    </v>
                    <v class="hcg">
                        <g src="https://promotion.pddpic.com/promo/ktt/wx/e74a.png.slim.png"></g>
                        <text>
                            <block v-if="isMulti">部分</block>
                            商品库存不足50
                        </text>
                    </v>
                </block>
                <block v-else-if="backDialogType === 3">
                    <v class="t">
                        该团购
                        <text>即将结束</text>
                    </v>
                    <v class="dl">
                        <block v-if="participateCount > 10">{{ utils.getNumberContent(participateCount) }}人在抢，确定放弃付款吗?</block>
                        <block v-else>确定放弃付款吗?</block>
                    </v>
                    <v class="dhv">
                        <g externalClass="hcd" src="https://promotion.pddpic.com/promo/ktt/wx/e10b.png.slim.png"></g>
                        <cx showHour :endTime="endTime" externalClass="kd" otherWrapperClass="kf" timeWrapperClass="ke"></cx>
                    </v>
                </block>
                <block v-else-if="backDialogType === 4">
                    <v class="t">所买商品有多人正在抢购</v>
                    <v class="dl">确定放弃付款吗?</v>
                    <v class="au1">
                        <block v-if="participateCount > 10">
                            <v class="hce">
                                <g externalClass="h" key="item" :src="item" v-for="(item, index) in defaultAvatarList" :key="index"></g>
                            </v>
                            <g externalClass="bag" src="https://promotion.pddpic.com/promo/ktt/wx/a5f0.png.slim.png"></g>
                            <v class="eq">
                                <text>{{ utils.getNumberContent(participateCount) }}</text>
                                人正在抢购
                            </v>
                        </block>
                        <block v-else>
                            <g externalClass="hcf" src="https://promotion.pddpic.com/promo/ktt/wx/a5f0.png.slim.png"></g>
                            <v class="eq">跟团火热进行中，请尽快支付</v>
                        </block>
                    </v>
                </block>
                <v @tap.native="close" class="eyx">继续支付</v>
                <v @tap.native="aeC" class="_">残忍放弃</v>
            </v>
        </c>
    </view>
</template>

<script>
import __wtu_imp_c from '../../../e/b4/e/a';
import cx from '../../../e/0/a';
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var o = require('../../../c');
(0, o.p)({
    p: {
        orderAmountVO: [
            3,
            {},
            function (o) {
                if (o && Object.keys(o).length > 0) {
                    this.aeB(o);
                }
            }
        ],
        mallCouponText: [0, ''],
        couponInfoText: [0, ''],
        vipInfoText: [0, ''],
        multiDiscountText: [0, ''],
        backDialogType: [1, 0],
        participateCount: [1, 0],
        isMulti: [2, false],
        endTime: [1, 0],
        defaultAvatarList: [4, []]
    },
    d: {
        displayCouponList: [],
        couponPriceYuan: ''
    },
    m: {
        aeB(o) {
            var p = [];
            var { couponInfoText: t, multiDiscountText: i, mallCouponText: n, vipInfoText: l } = this;
            ['mallCouponFullReductionPrice', 'mallMultiDiscountPrice', 'mallCouponPrice', 'mallCouponMemberPrice', 'platformCouponPrice'].forEach((e) => {
                if (o[e] > 0) {
                    var u = '';
                    var c = '';
                    var a = 0;
                    if ('mallCouponFullReductionPrice' === e) {
                        u = t || '满减优惠';
                        c = 'https://promotion.pddpic.com/promo/ktt/wx/084e.png.slim.png';
                        a = o.mallCouponFullReductionPriceYuan;
                    }
                    if ('mallMultiDiscountPrice' === e) {
                        u = i;
                        c = 'https://promotion.pddpic.com/promo/ktt/wx/a6a5.png.slim.png';
                        a = o.mallMultiDiscountPriceYuan;
                    }
                    if ('mallCouponPrice' === e) {
                        u = n;
                        c = 'https://promotion.pddpic.com/promo/ktt/wx/95a2.png.slim.png';
                        a = o.mallCouponPrice;
                    }
                    if ('mallCouponMemberPrice' === e) {
                        u = l;
                        c = 'https://promotion.pddpic.com/promo/ktt/wx/80cb.png.slim.png';
                        a = o.mallCouponMemberPriceYuan;
                    }
                    if ('platformCouponPrice' === e) {
                        u = '红包优惠';
                        c = 'https://promotion.pddpic.com/promo/ktt/wx/917b.png.slim.png';
                        a = o.platformCouponPriceYuan;
                    }
                    if (u) {
                        p.push({
                            displayText: u,
                            displayImage: c,
                            displayAmount: a
                        });
                    }
                }
            });
            this.s({
                displayCouponList: p,
                couponPriceYuan: o.couponPriceYuan
            });
        },
        close() {
            this.t('close');
        },
        aeC() {
            (0, o.dy)();
        }
    }
});
</script>
<style>
.hcc {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 48rpx 0 32rpx;
    width: 580rpx;
}
.hcc .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
}
.hcc .t text {
    color: #ff6722;
}
.hcc .dl {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-top: 24rpx;
}
.hcc .d4_ {
    background: rgba(255, 103, 34, 0.05);
    border: 2rpx solid rgba(255, 103, 34, 0.15);
    border-radius: 8rpx;
    margin-top: 40rpx;
    padding: 32rpx 24rpx;
    width: 500rpx;
}
.hcc .d4_ .akd {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 20rpx;
}
.hcc .d4_ .akd:last-of-type {
    margin-bottom: 0 !important;
}
.hcc .d4_ .akd .bob {
    align-items: center;
    display: flex;
}
.hcc .d4_ .akd .bob image {
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.hcc .d4_ .akd .bob text {
    color: #58595b;
    font-size: 28rpx;
}
.hcc .d4_ .akd .ka {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 28rpx;
    font-weight: 600;
}
.hcc .dhv {
    align-items: center;
    background: rgba(255, 103, 34, 0.05);
    border: 1px solid rgba(255, 103, 34, 0.15);
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    height: 180rpx;
    margin-top: 40rpx;
    padding-top: 32rpx;
    width: 500rpx;
}
.hcc .dhv .hcd {
    height: 26rpx;
    margin-bottom: 16rpx;
    width: 246rpx;
}
.hcc .dhv .kd,
.hcc .dhv .ke {
    align-items: center;
    display: flex;
    justify-content: center;
}
.hcc .dhv .ke {
    background: rgba(255, 103, 34, 0.08);
    border-radius: 8rpx;
    color: #ff6722;
    font-family: ktt-number;
    font-size: 40rpx;
    height: 74rpx;
    line-height: 1;
    width: 88rpx;
}
.hcc .dhv .kf {
    color: #ff7d2d;
    font-size: 48rpx;
    line-height: 1;
    text-align: center;
    width: 30rpx;
}
.hcc .au1 {
    background: rgba(255, 103, 34, 0.05);
    border: 1px solid rgba(255, 103, 34, 0.15);
    border-radius: 8rpx;
    height: 128rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 500rpx;
}
.hcc .au1,
.hcc .au1 .hce {
    align-items: center;
    display: flex;
}
.hcc .au1 .hce .h {
    border: 2rpx solid #fff;
    border-radius: 50%;
    height: 50rpx;
    width: 50rpx;
}
.hcc .au1 .hce .h:nth-of-type(2),
.hcc .au1 .hce .h:nth-of-type(3) {
    margin-left: -25rpx;
}
.hcc .au1 .bag,
.hcc .au1 .hcf {
    height: 36rpx;
    width: 36rpx;
}
.hcc .au1 .bag {
    margin-left: 11rpx;
}
.hcc .au1 .eq {
    color: #ff6722;
    font-size: 30rpx;
    line-height: 1;
    margin-left: 2rpx;
}
.hcc .au1 .eq text {
    font-weight: 700;
}
.hcc .hcg {
    background: rgba(255, 103, 34, 0.05);
    border: 2rpx solid rgba(255, 103, 34, 0.15);
    border-radius: 8rpx;
    height: 148rpx;
    margin-top: 40rpx;
    width: 500rpx;
}
.hcc .hcg image {
    display: block;
    height: 52rpx;
    margin-left: 24rpx;
    margin-top: 26rpx;
    width: 452rpx;
}
.hcc .hcg text {
    color: #ff6722;
    font-size: 30rpx;
    margin-left: 24rpx;
}
.hcc .eyx {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 40rpx;
    width: 500rpx;
}
.hcc ._ {
    color: var(--theme-color-green, #07c160);
    font-size: 30rpx;
    line-height: 58rpx;
    margin-top: 24rpx;
    padding: 0 40rpx;
}
</style>
