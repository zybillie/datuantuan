<template>
    <view>
        <v :class="'akd ' + (hideUseBtn ? 'ake' : '') + ' ' + (item.status !== COUPON_STATUS.UNUSED ? 'b' : '')">
            <v class="akf">
                <v class="akg" :style="'font-size: ' + fontSize + 'rpx;'">
                    <text>¥</text>
                    {{ item.couponAmountYuan }}
                </v>
                <v class="ko">{{ item.couponTitle }}</v>
            </v>
            <v class="jn">
                <v class="akh">
                    <g externalClass="tj" mode="aspectFill" resizeWidth="66" :src="item.ownerAvatar" v-if="item.ownerAvatar"></g>
                    <v class="aki">{{ item.couponSubTitle }}</v>
                </v>
                <v class="akj" v-if="item.couponContent">{{ item.couponContent }}</v>
                <cx :customTexts="[{ showTime: true, preText: '仅剩' }]" :endTime="item.effectiveTimeEnd" externalClass="akk" v-if="showCountDown"></cx>
                <v class="akl" v-else>{{ item.timeRangeStr }}</v>
            </v>
            <v class="akm">
                <block v-if="item.status === COUPON_STATUS.UNUSED">
                    <v @tap.native="useCoupon" class="ahu" v-if="!hideUseBtn">
                        <e useNew :log="trackingInfo.useCoupon">去使用</e>
                    </v>
                    <v class="akn" v-if="showCountDown">快过期</v>
                </block>
                <v class="ako" v-else-if="item.status === COUPON_STATUS.USED"></v>
                <v class="akp" v-else-if="item.status === COUPON_STATUS.EXPIRED"></v>
            </v>
        </v>
    </view>
</template>

<script>
import cx from '../../e/0/a';
import __wtu_imp_e from '../../e/b1/b';
import g from '../../e/bz/d';
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        item: [
            3,
            {},
            function (e) {
                var t = (e.couponAmountYuan || '').length;
                var n = Math.max(t - 3, 0);
                var i = e.effectiveTimeEnd - Date.now() < 86400000;
                this.s({
                    fontSize: 56 - 8 * n,
                    showCountDown: i
                });
            }
        ],
        index: [1, 0],
        hideUseBtn: [2, false],
        trackingInfo: [3, {}]
    },
    d: {
        COUPON_STATUS: e.ee,
        fontSize: 56,
        showCountDown: false
    },
    lifetimes: {
        attached() {}
    },
    m: {
        useCoupon() {
            this.t('useCoupon', {
                index: this.index
            });
        }
    }
});
</script>
<style>
.akd {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/57f4.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    display: flex;
    height: 176rpx;
    margin: 16rpx auto 0;
    width: 702rpx;
}
.akd.ake {
    background: #fff;
    border-radius: 16rpx;
}
.akd.b .akf,
.akd.b .jn {
    opacity: 0.4;
}
.akd .akf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5e37.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 176rpx;
    padding: 12rpx;
    width: 176rpx;
}
.akd .akf .akg {
    align-items: center;
    color: #fff;
    display: flex;
    font-family: ktt-number;
    font-size: 56rpx;
    height: 104rpx;
    justify-content: center;
    line-height: 1;
}
.akd .akf .akg text {
    font-size: 34rpx;
    font-weight: 700;
    transform: translateY(6rpx);
}
.akd .akf .ko {
    color: #fff;
    font-size: 22rpx;
    line-height: 1;
    padding-top: 16rpx;
    text-align: center;
}
.akd .jn {
    flex-shrink: 0;
    padding-left: 8rpx;
    width: 360rpx;
}
.akd .jn .akh {
    align-items: center;
    display: flex;
    height: 44rpx;
}
.akd .jn .akh .tj {
    border-radius: 8rpx;
    height: 44rpx;
    margin-right: 8rpx;
    width: 44rpx;
}
.akd .jn .akh .aki {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 40rpx;
    width: 280rpx;
}
.akd .jn .akh .aki,
.akd .jn .akj {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.akd .jn .akj {
    color: #58595b;
    max-width: 330rpx;
}
.akd .jn .akj,
.akd .jn .akk {
    font-size: 22rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.akd .jn .akk {
    color: #ff6722;
}
.akd .jn .akl {
    color: #58595b;
    font-size: 22rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.akd .akm {
    align-items: center;
    display: flex;
    height: 176rpx;
    justify-content: center;
    position: relative;
    width: 166rpx;
}
.akd .akm .ahu {
    background: #ff6722;
    border-radius: 8rpx;
    color: #fff;
    font-size: 26rpx;
    height: 50rpx;
    width: 102rpx;
}
.akd .akm .ahu,
.akd .akm .akn {
    align-items: center;
    display: flex;
    justify-content: center;
    line-height: 1;
}
.akd .akm .akn {
    background: rgba(255, 103, 34, 0.12);
    border-radius: 0 14rpx 0 14rpx;
    color: #ff6722;
    font-size: 22rpx;
    height: 30rpx;
    position: absolute;
    right: 0;
    top: 2rpx;
    width: 82rpx;
}
.akd .akm .ako {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/df06.png.slim.png');
}
.akd .akm .ako,
.akd .akm .akp {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 126rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 126rpx;
}
.akd .akm .akp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8ce7.png.slim.png');
}
</style>
