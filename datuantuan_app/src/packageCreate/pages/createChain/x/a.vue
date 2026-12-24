<template>
    <view>
        <i overDialog overHeader @cancel="cancel" @confirm="confirm" cancelText="取消" :confirmText="confirmText">
            <v class="ap4">
                <text class="t">{{ '个人主页' }}</text>
                <scroll-view scrollY class="dd">
                    <text>{{ content }}</text>
                </scroll-view>
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../../../e/cl/b';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        title: [0, ''],
        content: [0, ''],
        confirmText: [0, '确认']
    },
    m: {
        confirm() {
            this.t('confirm');
        },
        cancel() {
            this.t('close');
        }
    }
});
</script>
<style>
.ap4 {
    font-size: 30rpx;
    line-height: 42rpx;
    min-height: 62rpx;
    padding: 0 32rpx;
    text-align: left;
    word-break: break-all;
}
.ap4,
.ap4 .t {
    color: #151516;
}
.ap4 .dd {
    color: #ff6722;
    max-height: 580rpx;
}
</style>
