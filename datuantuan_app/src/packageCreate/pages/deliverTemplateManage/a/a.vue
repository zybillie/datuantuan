<template>
    <view>
        <c @close="close" :showClose="false">
            <v @tap.native.stop.prevent="move" class="v2">
                <v class="aw2">
                    <v class="t">{{ '个人主页' }}</v>
                    <v class="dd" v-if="content">{{ content }}</v>
                </v>
                <v class="ha">
                    <v @tap.native="cancel" class="u6">{{ cancelText }}</v>
                    <v @tap.native="confirm" class="lf">{{ confirmText }}</v>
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
        cancelText: [0, '取消'],
        confirmText: [0, '确定'],
        content: [0, '']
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
.v2 {
    background: #fff;
    border-radius: 20rpx;
    padding-top: 56rpx;
    width: 580rpx;
}
.aw2 {
    color: #151516;
    margin: 0 36rpx 56rpx;
    text-align: center;
}
.aw2 .t {
    font-size: 34rpx;
}
.aw2 .dd,
.aw2 .t {
    line-height: 34rpx;
}
.aw2 .dd {
    color: #9c9c9c;
    font-size: 30rpx;
    margin-top: 20rpx;
}
.ha {
    border-top: 1rpx solid #f5f5f5;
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
    color: #a6a6a6;
}
</style>
