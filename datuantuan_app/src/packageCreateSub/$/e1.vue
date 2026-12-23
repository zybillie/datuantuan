<template>
    <view>
        <c @close="setDataBooleanChange($event, { path: 'show' })" closeType="inner" data-path="show" v-if="show">
            <e useNew :log="log">
                <v class="a36">
                    <v class="t">如何使用团购素材？</v>
                    <a mode="aspectFill" :src="guideImg" vClass="a0s" v-if="guideImg"></a>
                    <v class="m2">你和你的帮卖团长在分享朋友圈时可以下载或者分享时使用</v>
                    <v @tap.native="setDataBooleanChange($event, { path: 'show' })" class="a37" data-path="show">知道了</v>
                </v>
            </e>
        </c>
    </view>
</template>

<script>
import __wtu_imp_c from '../../e/b4/e/a';
import e from '../../e/b1/b';
import a from '../../e/bv/e';
var c = require('../../c');
(0, c.p)({
    b: [c.a, c.cd],
    p: {
        show: [2, false],
        log: [0, ''],
        confirmLog: [0, '']
    },
    d: {
        guideImg: (0, c.u)('wx/4c45.gif')
    }
});
</script>
<style>
.a36 {
    background-color: #fff;
    border-radius: 16rpx;
    font-size: 0;
    padding: 48rpx 32rpx;
    text-align: center;
    width: 590rpx;
}
.t {
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    line-height: 1;
}
.a0s {
    height: 947rpx;
    margin: 30rpx auto 0;
    width: 470rpx;
}
.m2 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    margin: 32rpx auto 0;
    width: 414rpx;
}
.a37 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 32rpx;
}
</style>
