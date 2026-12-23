<template>
    <view>
        <c @close="close" :showClose="false">
            <v @tap.native.stop.prevent="move" class="ba3">
                <v class="aw2">
                    <v class="ba4">{{ '个人主页' }}</v>
                    <v class="gr">{{ content }}</v>
                </v>
                <v class="ha">
                    <v @tap.native="cancel" class="u6">{{ confirmText }}</v>
                    <v @tap.native="confirm" class="lf">{{ cancelText }}</v>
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
        title: [0, '提示'],
        content: [0, ''],
        cancelText: [0, '取消'],
        confirmText: [0, '确认']
    },
    m: {
        move() {},
        close() {
            this.t('close');
        },
        cancel() {
            this.t('cancel');
        },
        confirm() {
            this.t('confirm');
        }
    }
});
</script>
<style>
.ba3 {
    background: #fff;
    border-radius: 16rpx;
    padding-top: 60rpx;
    width: 580rpx;
}
.aw2 {
    color: #151516;
    font-family: PingFangSC-Regular, PingFang SC;
    margin: 0 36rpx 60rpx;
    text-align: center;
}
.aw2 .ba4 {
    font-size: 34rpx;
    line-height: 34rpx;
}
.aw2 .gr {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 34rpx;
    margin-top: 20rpx;
}
.ha {
    border-top: 1rpx solid #f5f5f5;
    font-family: PingFangSC-Medium, PingFang SC;
}
.ha .lf,
.ha .u6 {
    display: inline-block;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 92rpx;
    padding: 30rpx auto;
    text-align: center;
    width: 50%;
}
.ha .lf {
    color: var(--theme-color-green, #07c160);
}
.ha .u6 {
    border-right: 1rpx solid #f5f5f5;
    color: rgba(0, 0, 0, 0.4);
}
</style>
