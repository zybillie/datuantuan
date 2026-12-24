<template>
    <view>
        <v :class="'akd item-class __' + style + ' ' + (showCountDown ? 'a8l' : '') + ' ' + (item.status !== COUPON_STATUS.UNUSED ? 'b' : '')">
            <v class="a7- item-left-class">
                <v class="a8b" :style="'font-size: ' + fontSize + 'rpx;'">
                    <text class="a8m" :style="'font-size: ' + subFontSize + 'rpx;'">¥</text>
                    {{ item.couponAmountYuan }}
                </v>
                <v class="a8c">{{ item.couponTitle }}</v>
            </v>
            <v class="a8d item-right-class">
                <v class="a8e item-content-class">
                    <v class="a8f" v-if="item.ownerAvatar">
                        <g externalClass="m4" mode="aspectFill" resizeWidth="66" :src="item.ownerAvatar"></g>
                        <v class="a8g" v-if="item.couponSubTitle">{{ item.couponSubTitle }}</v>
                    </v>
                    <v class="a8h" v-else-if="item.couponSubTitle">{{ item.couponSubTitle }}</v>
                    <v class="a8i" v-if="item.couponContent">{{ item.couponContent }}</v>
                    <cx :customTexts="[{ showTime: true }]" :endTime="item.effectiveTimeEnd" externalClass="akk" v-if="showCountDown">
                        <text slot="preText" style="font-size: 20rpx; margin-right: 4rpx">仅剩</text>
                    </cx>
                    <v class="akl" v-else>{{ item.timeRangeStr }}</v>
                </v>
                <v class="a8j">
                    <slot name="right"></slot>
                </v>
                <v class="ako a8k" v-if="item.status === COUPON_STATUS.USED"></v>
                <v class="akp a8k" v-else-if="item.status === COUPON_STATUS.EXPIRED"></v>
            </v>
        </v>
    </view>
</template>

<script>
import cx from '../../e/0/a';
import g from '../../e/bz/d';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    options: {
        multipleSlots: true
    },
    externalClasses: ['item-class', 'item-left-class', 'item-right-class', 'item-content-class'],
    p: {
        item: [
            3,
            {},
            function (t) {
                var { baseFontSize: e } = this;
                var s = (t.couponAmountYuan || '').length;
                var i = Math.max(s - 3, 0);
                var n = t.effectiveTimeEnd - Date.now() < 86400000;
                this.s({
                    fontSize: e - 6 * i,
                    subFontSize: Math.ceil(0.53 * e) - 4 * i,
                    showCountDown: n
                });
            }
        ],
        baseFontSize: [1, 60],
        style: [0, 'white']
    },
    d: {
        COUPON_STATUS: t.ee,
        fontSize: 60,
        subFontSize: 40,
        showCountDown: false
    },
    m: {}
});
</script>
<style>
.akd {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
    width: 100%;
}
.akd .a7- {
    align-items: center;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    height: 100%;
    justify-content: center;
    line-height: 1;
    position: relative;
}
.akd .a7- .a8b {
    font-family: ktt-number;
    font-size: 60rpx;
}
.akd .a7- .a8b text {
    font-size: 40rpx;
    line-height: 1;
}
.akd .a7- .a8c {
    font-size: 28rpx;
    margin-top: 16rpx;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 92%;
}
.akd .a8d {
    align-items: center;
    display: flex;
    position: relative;
}
.akd .a8d,
.akd .a8d .a8e {
    flex-grow: 1;
}
.akd .a8d .a8e .akl {
    font-size: 24rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.akd .a8d .a8e .a8f {
    align-items: center;
    display: flex;
}
.akd .a8d .a8e .a8f .m4 {
    border-radius: 8rpx;
    height: 44rpx;
    margin-right: 8rpx;
    width: 44rpx;
}
.akd .a8d .a8e .a8f .a8g {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 36rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 224rpx;
}
.akd .a8d .a8e .a8h {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #755946;
    display: -webkit-box;
    font-size: 30rpx;
    line-height: 38rpx;
    margin-top: 12rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.akd .a8d .a8e .a8i {
    color: #58595b;
    font-size: 22rpx;
    line-height: 1;
    margin-bottom: 6rpx;
    margin-top: 12rpx;
}
.akd .a8d .a8j {
    flex-shrink: 0;
}
.akd .a8k {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    position: absolute;
    right: 0;
    top: 0;
}
.akd.b text,
.akd.b v,
.akd.b view {
    color: #9c9c9c !important;
}
.akd.__white {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/daa2.png.slim.png');
    background-size: 100%;
    height: 176rpx;
    width: 686rpx;
}
.akd.__white .a7- {
    width: 176rpx;
}
.akd.__white .a7- .a8b,
.akd.__white .a7- .a8c {
    color: #ff6722;
}
.akd.__white .a8d .a8e {
    font-size: 0;
    margin: 0 24rpx;
}
.akd.__white .a8d .a8e .akl {
    color: #58595b;
}
.akd.__white .a8d .a8e .a8h {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 36rpx;
    margin-top: 0;
}
.akd.__white .a8d .a8e .akk {
    color: #ff6722;
    font-size: 24rpx;
    height: 24rpx;
    line-height: 24rpx;
    margin-top: 10rpx;
}
.akd.__white .a8k {
    height: 126rpx;
    width: 126rpx;
}
.akd.__white .a8k.ako {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0977.png.slim.png');
}
.akd.__white .a8k.akp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/75c4.png.slim.png');
}
.akd.__white.b .a8d .a8e {
    margin-right: 130rpx;
}
.akd.__dialog {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ea9a.png.slim.png');
    background-size: cover;
    height: 166rpx;
    width: 506rpx;
}
.akd.__dialog.a8l {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3543.png.slim.png');
}
.akd.__dialog .a7- {
    width: 192rpx;
}
.akd.__dialog .a7- .a8m {
    margin-right: 2rpx;
}
.akd.__dialog .a7- .a8b {
    color: #ff6722;
}
.akd.__dialog .a7- .a8c {
    color: #ff6722;
    font-size: 22rpx;
}
.akd.__dialog .a8d .a8e {
    font-size: 0;
    margin: 0 20rpx;
}
.akd.__dialog .a8d .a8e .akl {
    color: #58595b;
}
.akd.__dialog .a8d .a8e .a8h {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 36rpx;
    margin-bottom: 12rpx;
    margin-top: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 276rpx;
}
.akd.__dialog .a8d .a8e .akk {
    color: #ff6722;
    font-size: 24rpx;
    height: 24rpx;
    line-height: 24rpx;
    margin-top: 8rpx;
}
</style>
