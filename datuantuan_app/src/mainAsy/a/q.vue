<template>
    <view>
        <c useDefaultBg @close="close">
            <v class="aia">
                <text class="t">{{ info.extMap.title || info.month + title }}</text>
                <v class="a4n">
                    <text class="a4o">￥</text>
                    <text>{{ info.feeAmount }}</text>
                </v>
                <text class="gr">{{ info.extMap.tips || tip }}</text>
                <button @tap="afY" class="a4p">去查看</button>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        info: [3, {}],
        title: [0, ''],
        tip: [0, '']
    },
    m: {
        afY() {
            this.close();
            (0, t.O)({
                url: t.L.finance
            });
        },
        close() {
            this.t('close');
        }
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    }
});
</script>
<style>
.aia {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 60rpx 44rpx 40rpx;
}
.aia .t {
    color: #151516;
    font-size: 34rpx;
    line-height: 30rpx;
    white-space: nowrap;
}
.aia .a4n {
    color: #151516;
    font-size: 52rpx;
    font-weight: 600;
    line-height: 40rpx;
    margin-top: 48rpx;
}
.aia .a4n .a4o {
    font-size: 32rpx;
}
.aia .gr {
    color: #58595b;
    font-size: 26rpx;
    margin-top: 48rpx;
    text-align: center;
}
.aia .a4p {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    margin-top: 40rpx;
    width: 100%;
}
</style>
