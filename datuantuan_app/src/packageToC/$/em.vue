<template>
    <view>
        <v class="p-">
            <a :src="imgUtil.getCDNImgURL('wx/c6db')" vClass="a0p"></a>
            <v class="k3">
                <v class="a0q">
                    <v>防止错过订单通知</v>
                    <v>请勾选“总是保持以上选择”</v>
                </v>
                <v @tap.native="subscribe" class="a0r">我知道了</v>
                <a :src="imgUtil.getCDNImgURL('wx/853f')" vClass="a0s"></a>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {},
    d: {},
    m: {
        subscribe: function () {
            this.t('subscribe');
            this.t('close');
        }
    }
});
</script>
<style>
.p- {
    background-color: rgba(0, 0, 0, 0.9);
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 99998;
}
.p- .a0p {
    bottom: 0;
    height: 724rpx;
    left: 0;
    position: absolute;
    width: 750rpx;
    z-index: 1;
}
.p- .k3 {
    background-color: rgba(0, 0, 0, 0.8);
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 2;
}
.p- .k3 .a0q {
    bottom: 382rpx;
    color: #fff;
    font-size: 36rpx;
    line-height: 50rpx;
    width: 536rpx;
}
.p- .k3 .a0q,
.p- .k3 .a0r {
    left: 50%;
    position: absolute;
    text-align: center;
    transform: translateX(-50%);
    z-index: 2;
}
.p- .k3 .a0r {
    border: 1rpx solid var(--theme-color-green, #07c160);
    border-radius: 6rpx;
    bottom: 298rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 56rpx;
    line-height: 56rpx;
    width: 144rpx;
}
.p- .k3 .a0s {
    bottom: 90rpx;
    height: 320rpx;
    left: 60rpx;
    position: absolute;
    width: 568rpx;
    z-index: 1;
}
</style>
