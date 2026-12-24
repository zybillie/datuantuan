<template>
    <view>
        <c @close="close" closeType="act">
            <v class="h7m">
                <v class="cj">
                    <v class="t">
                        <v v-if="hasVoucherUsed">该订单券码已核销</v>
                        <block v-if="canCancel">
                            是否取消
                            <text class="aqw">{{ totalCancelNumber }}</text>
                            件商品并退款
                            <text class="aqw">￥{{ totalRefundAmount }}</text>
                        </block>
                        <block v-else>
                            是否确定退款
                            <text class="aqw">￥{{ totalRefundAmount }}</text>
                        </block>
                    </v>
                    <v class="gr" v-if="hasSupplyPurchasedOrder">
                        已进货
                        <text class="aqw">{{ purchasedGoodsNumber }}</text>
                        件，退款可能
                        <text class="aqw">造成资金损失</text>
                        ，建议先向商家申请退款后再给团员退款
                    </v>
                    <v class="gr" v-else-if="canCancel">
                        商品取消后将归还库存
                        <text v-if="!hasVoucherUsed">，无法核销</text>
                    </v>
                </v>
                <scroll-view scrollY class="arz">
                    <v class="abd">
                        <v class="h7n" v-for="(item, index) in refundList" :key="index">
                            <v class="d0">{{ item.showGoodsName }}</v>

                            <v class="adg">
                                <v class="fzd" v-if="item.supplyPurchaseStatus === SUPPLY_PURCHASE_STATUS.PURCHASED">
                                    <v class="hx8">已进货</v>
                                </v>
                                <v class="operation-info">
                                    <text class="cancel-number" v-if="canCancel">
                                        取消
                                        <text class="aqw">{{ item.chooseNumber }}</text>
                                        件，
                                    </text>
                                    <text>
                                        退款
                                        <text class="aqw">￥{{ item.refundAmountInput }}</text>
                                    </text>
                                </v>
                            </v>
                        </v>
                        <v class="h7n" v-if="freightItem.selected">
                            <v class="d0">运费</v>
                            <v class="adg">
                                <text>
                                    退款
                                    <text class="aqw">￥{{ freightItem.canRefundAmountStr }}</text>
                                </text>
                            </v>
                        </v>
                    </v>
                </scroll-view>
                <v class="z" v-if="hasSupplyPurchasedOrder">
                    <v @tap.native="confirm" class="u6 btn">仍要退款</v>
                    <v @tap.native="supplyPurchase" class="lm btn">向商家申请退款</v>
                </v>
                <v class="z" v-else>
                    <v @tap.native="close" class="u6 btn">取消</v>
                    <v @tap.native="confirm" class="lm btn">确定</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    p: {
        refundList: [4, []],
        canCancel: [2, false],
        totalRefundAmount: [0, ''],
        freightItem: [3, {}],
        hasVoucherUsed: [2, false]
    },
    d: {
        refundList: [],
        SUPPLY_PURCHASE_STATUS: e.jI,
        hasSupplyPurchasedOrder: false
    },
    attached() {
        var { refundList: s } = this;
        var r = s.filter((e) => e.selected);
        var t = r.reduce((e, s) => e + s.chooseNumber, 0);
        var u = r.filter((s) => s.supplyPurchaseStatus === e.jI.PURCHASED);
        if (u.length > 0) {
            this.s({
                hasSupplyPurchasedOrder: true,
                purchasedGoodsNumber: u.reduce((e, s) => e + s.chooseNumber, 0)
            });
        }
        this.s({
            refundList: r,
            totalCancelNumber: t
        });
    },
    m: {
        close() {
            this.t('close');
        },
        confirm() {
            this.t('confirm');
        },
        supplyPurchase() {
            this.t('supplyPurchase');
        }
    }
});
</script>
<style>
.h7m {
    background: #fff;
    border-radius: 20rpx;
    line-height: 1;
    overflow: hidden;
    width: 622rpx;
}
.h7m .aqw {
    color: #ff6722;
}
.h7m .cj {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 56rpx 32rpx 28rpx;
    text-align: center;
}
.h7m .cj .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 42rpx;
}
.h7m .cj .gr {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 18rpx;
}
.h7m .arz {
    max-height: 400rpx;
    min-height: 100rpx;
}
.h7m .abd {
    color: #58595b;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 0 32rpx;
}
.h7m .h7n {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 20rpx 0;
}
.h7m .h7n .d0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    flex-shrink: 0;
    margin-right: 32rpx;
    max-width: 300rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.h7m .h7n .adg {
    text-align: right;
}
.h7m .h7n .fzd {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 10rpx;
}
.h7m .h7n .fzd .hx8 {
    background-color: rgba(255, 103, 34, 0.12);
    border-radius: 4rpx;
    color: #ff6722;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    padding: 0 8rpx;
}
.h7m .h7n:first-child {
    border-top: none;
}
.h7m .z {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    display: flex;
    font-size: 34rpx;
}
.h7m .z .btn {
    align-items: center;
    display: flex;
    flex: 1;
    height: 112rpx;
    justify-content: center;
}
.h7m .z .lm {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
</style>
