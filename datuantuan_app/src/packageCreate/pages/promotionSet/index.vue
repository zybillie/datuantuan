<template>
    <view>
        <r style="display: contents">
            <el usePlace :showHomeTip="false" title="创建团首单优惠"></el>
            <v class="ebe">
                <v class="ebf">
                    <mz></mz>
                    <v class="ebg">
                        <v @tap.native="changeExtraTrafficImprDialog" class="b91">
                            <v class="ebh">团首单优惠</v>
                            <v class="dms">
                                <v class="b0t"></v>
                                设置可得额外流量曝光
                                <v class="cqr"></v>
                            </v>
                        </v>
                        <v class="ebi">仅限新团员进入该团购时支持领取</v>
                    </v>
                    <v class="ebj">
                        <v class="ebn">
                            首单立减
                            <v class="d4h">(¥)</v>
                        </v>
                        <input
                            autoFocus
                            @blur="discountMoneyChange"
                            @input="discountMoneyChange"
                            class="ebl"
                            placeholder="请输入金额"
                            placeholderClass="c"
                            type="digit"
                            :value="couponAmount"
                        />
                    </v>
                    <v class="ebj">
                        <v class="ebn">可享优惠人数</v>
                        <input
                            @blur="discountPeopleChange"
                            @input="discountPeopleChange"
                            class="ebm"
                            placeholder="请输入人数"
                            placeholderClass="c"
                            type="number"
                            :value="couponTotalNum"
                        />
                    </v>
                    <v class="ebj">
                        <v class="ebn">优惠有效期</v>
                        <input
                            @blur="handleStandardBlur"
                            @input="L"
                            class="ebm"
                            :data-max="$gray.mallEventLimit.durationMax"
                            data-max-message="有效期最长为7天"
                            data-min="0"
                            data-min-message="有效期最短为1天"
                            data-path="duration"
                            data-range-min="1"
                            data-type="number"
                            :placeholder="'最长为' + $gray.mallEventLimit.durationMax + '天'"
                            placeholderClass="c"
                            type="number"
                            :value="duration"
                        />
                    </v>
                    <picker @change="handleUsefulChange" :range="usefulArr" rangeKey="text" :value="index">
                        <v class="ebo">
                            <v class="ebp">优惠使用范围</v>
                            <v :class="'ebq ' + (usefulArr[index] && usefulArr[index].text ? ' clv ebs' : 'ebr')">
                                {{ usefulArr[index] && usefulArr[index].text }}
                                <v class="asx"></v>
                            </v>
                        </v>
                    </picker>
                </v>
                <v class="ebt">
                    <v class="ebu"></v>
                    <v>设置新人首单优惠，领取范围更广，有助新人转化</v>
                    <v @tap.native="handleSet" class="ebv">去设置</v>
                </v>
            </v>
            <v class="tl">
                <v @tap.native="submit" class="btn">确认(预计成本{{ tools.stdFormatPrice(couponAmount * couponTotalNum * 100) }}元)</v>
            </v>
            <mg @close="changeExtraTrafficImprDialog" v-if="showExtraTrafficImprDialog"></mg>
        </r>
    </view>
</template>

<script>
var t = require('../../$/a5');
var o = require('../../../c');
var i = require('../../c');
require('../../../n/bh/a');
(0, t.p)({
    pageProperties: {
        page_sn: i.dJ.page_sn,
        page_name: i.dJ.page_name
    },
    mixins: [o.hm],
    pageNumber: 1,
    data: {
        collectionActivityNo: '',
        index: 0,
        usefulArr: i.dC,
        $gray: {
            mallEventLimit: {
                couponMinAmount: 100,
                couponMaxAmount: 999900,
                couponMaxTotalNum: 99999,
                couponMinTotalNum: 1,
                durationMax: 7
            }
        },
        couponAmount: '',
        couponTotalNum: '',
        duration: '',
        limitObj: {
            couponMaxAmount: 99999999,
            couponMinAmount: 0,
            couponMaxTotalNum: 999999999,
            couponMinTotalNum: 0
        }
    },
    onLoad(t) {
        this.query = t;
        this.limitObj = this.$gray.mallEventLimit;
        this.unsubscribeResetPromotion = o.J.listen(17, this.resetData.bind(this));
    },
    onUnload() {
        if (this.unsubscribeResetPromotion) {
            this.unsubscribeResetPromotion();
        }
    },
    discountPeopleChange(t) {
        var i = (0, o.g)(t, 'value');
        this.setData({
            couponTotalNum: i
        });
    },
    discountMoneyChange(t) {
        var i = (0, o.g)(t, 'value');
        var n = String(i);
        var a = n.indexOf('.');
        var u = '';
        if (a >= 0) {
            u = n.slice(a + 1);
        }
        if (u.length > 2) {
            (0, o.h)({
                title: '小数点后最多输入两位',
                icon: 'none'
            });
            this.setData({
                couponAmount: this.couponAmount
            });
        } else {
            this.setData({
                couponAmount: i
            });
        }
    },
    verifyContent() {
        var { couponTotalNum: t, duration: i } = this;
        var { couponAmount: n } = this;
        var a = '';
        if ('' === (n *= 100)) {
            a = '请输入立减金额！';
        } else {
            '' === t
                ? (a = '请输入可享优惠人数！')
                : '' === i
                ? (a = '请输入优惠有效期！')
                : n > this.limitObj.couponMaxAmount
                ? (a = '填写金额超过上限' + o.N.price(this.limitObj.couponMaxAmount, 100) + '元！')
                : n < this.limitObj.couponMinAmount
                ? (a = '填写金额低于下限' + o.N.price(this.limitObj.couponMinAmount, 100) + '元！')
                : t > this.limitObj.couponMaxTotalNum
                ? (a = '填写人数超过上限' + this.limitObj.couponMaxTotalNum + '！')
                : t < this.limitObj.couponMinTotalNum && (a = '填写人数低于下限' + this.limitObj.couponMinTotalNum + '！');
        }
        return (
            !a ||
            ((0, o.h)({
                title: a,
                icon: 'none'
            }),
            false)
        );
    },
    resetData(t) {
        var {
            data: { usableRange: o, duration: i, couponTotalNum: n, couponAmountDesc: a }
        } = void 0 === t ? {} : t;
        this.setData({
            couponAmount: a,
            couponTotalNum: n,
            duration: i,
            index: o
        });
    },
    handleUsefulChange(t) {
        this.setData({
            index: t.detail.value
        });
    },
    submit() {
        var { couponTotalNum: t, couponAmount: i, duration: n, index: a, usefulArr: u } = this;
        if (this.verifyContent()) {
            (0, o.y)({
                page_el_sn: 3768184
            });
            var e = {
                couponAmount: Math.round(100 * parseFloat(i, 10)),
                couponTotalNum: t,
                duration: n,
                usableRange: u[a].index,
                isReset: true
            };
            o.J.trigger(66, e);
            (0, o.hC)({
                target: o.L.createChain
            });
        }
    },
    handleSet() {
        this.$click({
            page_el_sn: 5957942
        });
        (0, o.O)({
            url: o.L.newFirstDiscount
        });
    },
    changeExtraTrafficImprDialog() {
        this.setData({
            showExtraTrafficImprDialog: !this.showExtraTrafficImprDialog
        });
    }
});
</script>
<style>
.c {
    color: #9c9c9c;
}
.ebe {
    background: #f0f0f0;
    color: #151516;
    font-size: 32rpx;
    font-weight: 400;
}
.ebe .ebf {
    background: #fff;
}
.ebe .ebf .ebg {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 28rpx 32rpx 32rpx;
}
.ebe .ebf .ebg .b91 {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.ebe .ebf .ebg .b91 .dms {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
}
.ebe .ebf .ebg .b91 .dms .b0t {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/de4b.png.slim.png');
    height: 26rpx;
    margin-right: 2rpx;
    width: 24rpx;
}
.ebe .ebf .ebg .b91 .dms .b0t,
.ebe .ebf .ebg .b91 .dms .cqr {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.ebe .ebf .ebg .b91 .dms .cqr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ab4e.png.slim.png');
    height: 34rpx;
    margin-left: 4rpx;
    width: 34rpx;
}
.ebe .ebf .ebg .ebh {
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
}
.ebe .ebf .ebg .ebi {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.ebe .ebf .ebj {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: row;
    height: 96rpx;
    justify-content: space-between;
    line-height: 96rpx;
    margin-left: 32rpx;
}
.ebe .ebf .ebj .ebl {
    color: #ff6722;
}
.ebe .ebf .ebj .ebl,
.ebe .ebf .ebj .ebm {
    flex: 1 1 auto;
    font-size: 32rpx;
    font-weight: 400;
}
.ebe .ebf .ebj .ebm {
    color: #58595b;
}
.ebe .ebf .ebj .ebn {
    display: flex;
    flex-basis: 236rpx;
    flex-shrink: 0;
}
.ebe .ebf .ebj .ebn .d4h {
    font-size: 24rpx;
    height: 24rpx;
    line-height: 24rpx;
    padding-top: 38rpx;
}
.ebe .ebf .ebo {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 96rpx;
    justify-content: space-between;
    line-height: 96rpx;
    padding: 0rpx 32rpx;
}
.ebe .ebf .ebo .ebp {
    flex-shrink: 0;
}
.ebe .ebf .ebo .ebq {
    align-items: center;
    display: flex;
    flex-direction: row;
    font-size: 30rpx;
    font-weight: 400;
    justify-content: flex-end;
}
.ebe .ebf .ebo .ebr {
    color: #9c9c9c;
}
.ebe .ebf .ebo .ebr.clv,
.ebe .ebf .ebo .ebs {
    color: #58595b;
}
.ebe .ebf .ebo .asx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/44ef.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    position: relative;
    width: 24rpx;
}
.ebt {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 28rpx;
    margin-top: 28rpx;
    padding-left: 32rpx;
}
.ebt .ebu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4083.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.ebt .ebv {
    color: var(--theme-color-green, #07c160);
    margin-left: 8rpx;
}
.tl {
    background: #fff;
    border-top: 2rpx solid #f5f5f5;
    bottom: 0;
    left: 0;
    padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
    position: fixed;
    width: 100%;
    z-index: 102;
}
.tl .btn {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 36rpx;
    height: 90rpx;
    justify-content: center;
    margin: 24rpx auto 0;
    width: 702rpx;
}
</style>
