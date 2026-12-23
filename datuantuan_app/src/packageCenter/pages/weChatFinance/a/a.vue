<template>
    <view>
        <v :class="'p- ' + (showSubscribeGuide ? '' : 't6')">
            <text class="d4">开启消息提醒，获取提现进度</text>
            <button @tap="goToMpArticle" class="fq-">开启</button>
            <v @tap.native="close" class="fp"></v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var t = require('../../../../c');
var i = require('../../../$/fb');
var e = require('../../../$/r');
(0, t.p)({
    b: [e.m],
    p: {},
    d: {},
    lifetimes: {
        attached: (0, t._)(function () {
            return (0, t.a8)(this.getSubscribeInfo());
        })
    },
    m: {
        close() {
            if (this._bL) {
                this._bL(i.M.WECHAT_FINANCE_GUIDE);
            }
        },
        goToMpArticle() {
            if (this._bK) {
                this._bK();
            }
        },
        getSubscribeInfo: (0, t._)(function () {
            var e = this._bI;
            return (0, t.f)(e && this._bI(i.M.WECHAT_FINANCE_GUIDE), function (t) {}, !e);
        })
    }
});
</script>
<style>
.p- {
    align-items: center;
    background-color: #fff9e4;
    display: flex;
    height: 100rpx;
    justify-content: space-between;
    padding: 0 52rpx;
    position: relative;
    width: 100%;
}
.p-.t6 {
    display: none;
}
.p- .d4 {
    color: #ff7300;
    font-size: 28rpx;
}
.p- .fq- {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 6rpx;
    color: #fff;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    margin: 0;
    padding: 0;
    width: 104rpx;
}
.p- .fq-:after {
    content: none;
}
.p- .fp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b1c0.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 28rpx 28rpx;
    height: 36rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 36rpx;
}
</style>
