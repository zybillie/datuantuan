<template>
    <view>
        <c @close="close" :showClose="false">
            <v class="hjp">
                <v class="hjq">确认更换地址吗？</v>
                <v class="hjr">
                    本年度仅有{{ maxModifyCnt }}次更改地址的机会，您还剩
                    <text>{{ modifiableCnt }}</text>
                    次。
                </v>
                <v class="hjs">
                    <v @tap.native="handleClose" class="_">取消更改</v>
                    <v @tap.native="handleConfirm" class="aa">继续更改</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        modifiableCnt: [1, 0],
        maxModifyCnt: [1, 0]
    },
    m: {
        handleClose() {
            this.t('close');
        },
        handleConfirm() {
            this.t('close');
            this.t('confirm');
        }
    }
});
</script>
<style>
.hjp {
    background: #fff;
    border-radius: 16rpx;
    width: 580rpx;
}
.hjp .hjq {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    padding: 48rpx 32rpx 0;
    text-align: center;
}
.hjp .hjr {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    padding: 20rpx 32rpx 48rpx;
    text-align: center;
}
.hjp .hjr text {
    color: #ff6722;
}
.hjp .hjs {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 34rpx;
    height: 112rpx;
    line-height: 112rpx;
    width: 100%;
}
.hjp .hjs ._,
.hjp .hjs .aa {
    height: 100%;
    text-align: center;
    width: 50%;
}
.hjp .hjs ._ {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
}
.hjp .hjs .aa {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
</style>
