<template>
    <view>
        <v @tap.native="handleSelect" class="h7a">
            <v class="hx8 a04" v-if="item.supplyPurchaseStatus === SUPPLY_PURCHASE_STATUS.NOT_PURCHASED">待进货</v>
            <v class="hx8 yw" v-if="item.supplyPurchaseStatus === SUPPLY_PURCHASE_STATUS.PURCHASED">已进货</v>
            <v class="hx8 a04" v-if="item.purchaseStatusText">{{ item.purchaseStatusText }}</v>
            <v class="de-">
                <m :select="item.selected"></m>
            </v>
            <v :class="'adg ' + (item.disabled ? 'b' : '')">
                <v class="d0">{{ item.showGoodsName }}</v>
                <v class="h7b">
                    <v class="h7c">
                        <v class="h7d">
                            <text class="h7e">有效件数{{ item.validGoodsNumber }}件</text>
                            <text class="can-cancel-number">(可取消{{ item.availableCancelNumber }}件)</text>
                        </v>
                        <v class="h7f">
                            <text class="a-y">共{{ item.goodsNumber }}件</text>
                            <text v-if="item.needVerificationNumber > 0">，待核销{{ item.needVerificationNumber }}件</text>
                            <text v-else>已全部核销</text>
                            <text v-if="item.alreadyCancelNumber > 0">，已取消{{ item.alreadyCancelNumber }}件</text>
                        </v>
                    </v>
                    <v @tap.native.stop.prevent="Yg" class="h7g" v-if="canCancel">
                        <v class="gdd">取消数量</v>
                        <v :class="'h7h ' + (item.selected ? 'lz' : '')">
                            <xb @change="Yi" :max="item.maxChooseNumber" :min="item.minChooseNumber" :number="item.chooseNumber"></xb>
                        </v>
                    </v>
                </v>
                <v class="agm">
                    <v class="h7i">
                        <v class="h7j">
                            <text class="h7k">剩余可退￥{{ item.refundableGoodsAmountStr }}</text>
                            <text v-if="item.refundGoodsAmount > 0">(已退￥{{ item.refundGoodsAmountStr }})</text>
                        </v>
                        <v class="h7l">
                            <text class="bq9">商品总价￥{{ item.goodsAmountStr }}</text>
                            <text v-if="item.merchantDiscount > 0">，店铺优惠￥{{ item.merchantDiscountStr }}</text>
                            <text>，实收￥{{ item.realGoodsAmountStr }}(￥{{ item.goodsPriceExcludeMerchantDiscountStr }}/件)</text>
                        </v>
                    </v>
                    <v @tap.native.stop.prevent="Yh" class="h0r">
                        <v class="gdd">退款金额</v>
                        <v :class="'f12 ' + (item.selected ? 'lz' : '')">
                            <v class="ash">
                                <v class="lj">￥</v>
                                <v class="bz4" v-if="item.disabled">{{ item.refundAmountInput }}</v>
                                <f3
                                    customInput
                                    focus
                                    @blur="handleAmountBlur"
                                    @input="handleAmountInput"
                                    class="item-input"
                                    :inputValue="item.refundAmountInput"
                                    inputareaClass="h0s"
                                    placeholder="0"
                                    type="digit"
                                    v-else
                                ></f3>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import m from '../../../../e/b4/c/a';
import xb from '../c/a';
import f3 from '../../../$/de';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var a = require('../../../c');
require('../../../../n/bh/a');
var n = /^[0-9]+([.]{1}[0-9]{0,2}){0,1}$/;
(0, t.p)({
    p: {
        item: [3, {}],
        index: [1, 0],
        canCancel: [2, false]
    },
    d: {
        emailValue: '',
        SUPPLY_PURCHASE_STATUS: t.jI
    },
    m: {
        move() {},
        T1(t) {
            if (void 0 === t) {
                t = {};
            }
            var { item: a, index: n } = this;
            a.disabled ||
                this.t('change', {
                    index: n,
                    value: e(e({}, a), t)
                });
        },
        Yg() {
            var { item: e } = this;
            if (e.disabled) {
                (0, t.h)({
                    title: '该商品您已全部取消',
                    icon: 'none'
                });
            }
        },
        Yh() {
            var { item: e, canCancel: a } = this;
            if (e.disabled && a) {
                (0, t.h)({
                    title: '请前往仅退款处理',
                    icon: 'none'
                });
            }
        },
        handleSelect() {
            var { item: e } = this;
            this.T1({
                selected: !e.selected
            });
        },
        Yi(e) {
            var { number: n } = (0, t.g)(e);
            var { refundableGoodsAmount: i, goodsPriceExcludeMerchantDiscount: u } = this.item;
            var d = u * n;
            if (d > i) {
                d = i;
            }
            this.T1({
                selected: true,
                chooseNumber: n,
                refundAmountValue: d,
                refundAmountInput: (0, a.di)(d)
            });
        },
        handleAmountInput(e) {
            var { value: a } = (0, t.g)(e);
            this.T1({
                refundAmountInput: a
            });
        },
        handleAmountBlur(e) {
            var { value: n } = (0, t.g)(e);
            var { refundableGoodsAmount: i } = this.item;
            var u = n;
            if (this.validateNumberInput(n)) {
                if ((u = Math.round(100 * parseFloat(u))) > i) {
                    u = i;
                    (0, t.h)({
                        title: '输入退款金额超出范围',
                        icon: 'none'
                    });
                }
            } else {
                u = 0;
                (0, t.h)({
                    title: '请输入正确的金额数',
                    icon: 'none'
                });
            }
            (0, t.aB)({
                name: 'changeAmountBlur',
                msg: 'amountInputBlur',
                data: {
                    value: n,
                    finalAmount: u,
                    subOrder: this.item
                }
            });
            this.T1({
                selected: true,
                refundAmountValue: u,
                refundAmountInput: (0, a.di)(u)
            });
        },
        validateNumberInput(e) {
            var t = e.split('.');
            var a = t.length > 2 || (t[0].length > 1 && 0 === t[0].indexOf('0'));
            return !(!n.test(parseFloat(e) + '') || parseFloat(e) < 0.01 || a);
        }
    }
});
</script>
<style>
.h7a {
    background: #fff;
    display: flex;
    margin-bottom: 24rpx;
    min-height: 100rpx;
    overflow: hidden;
    padding: 32rpx;
    position: relative;
    width: 100%;
}
.h7a .hx8 {
    border-bottom-left-radius: 4rpx;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    padding: 0 8rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.h7a .hx8.a04 {
    background-color: rgba(255, 103, 34, 0.12);
    color: #ff6722;
}
.h7a .hx8.yw {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.h7a .de- {
    margin-right: 24rpx;
    padding-top: 4rpx;
}
.h7a .adg {
    color: #58595b;
    flex: 1;
    font-size: 24rpx;
    overflow: hidden;
}
.h7a .adg.b {
    opacity: 0.5;
}
.h7a .adg .d0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    line-height: 44rpx;
    margin-bottom: 26rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.h7a .adg .h7b {
    display: flex;
    justify-content: space-between;
    line-height: 1;
    margin-bottom: 32rpx;
    padding-bottom: 24rpx;
    position: relative;
}
.h7a .adg .h7b::after {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    left: 0;
    position: absolute;
    width: 658rpx;
}
.h7a .adg .h7b .h7c {
    width: 370rpx;
}
.h7a .adg .h7b .h7d .h7e {
    color: #151516;
    font-size: 28rpx;
}
.h7a .adg .h7b .h7f {
    line-height: 32rpx;
    margin-top: 12rpx;
}
.h7a .adg .h7b .h7g .gdd {
    margin-bottom: 8rpx;
}
.h7a .adg .h7b .h7g .h7h {
    color: #151516;
}
.h7a .adg .h7b .h7g .h7h.lz {
    color: #ff6722;
}
.h7a .adg .agm {
    display: flex;
    justify-content: space-between;
    line-height: 1;
    position: relative;
}
.h7a .adg .agm .h7i {
    width: 370rpx;
}
.h7a .adg .agm .h7j .h7k {
    color: #151516;
    font-size: 28rpx;
}
.h7a .adg .agm .h7l {
    line-height: 32rpx;
    margin-top: 12rpx;
}
.h7a .adg .agm .h0r .gdd {
    margin-bottom: 8rpx;
}
.h7a .adg .agm .h0r .f12 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-weight: 700;
    height: 52rpx;
    padding: 0 24rpx;
    width: 188rpx;
}
.h7a .adg .agm .h0r .f12.lz {
    color: #ff6722;
}
.h7a .adg .agm .h0r .f12 .ash {
    align-items: center;
    display: flex;
}
.h7a .adg .agm .h0r .f12 .ash .lj {
    font-size: 24rpx;
    padding-top: 2rpx;
}
.h0s,
.h7a .adg .agm .h0r .f12 .ash .bz4 {
    font-size: 28rpx;
    height: 40rpx;
    line-height: 40rpx;
}
.h0s {
    font-weight: 700;
    width: 120rpx;
}
</style>
