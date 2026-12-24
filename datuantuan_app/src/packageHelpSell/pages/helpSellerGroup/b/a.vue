<template>
    <view>
        <i @cancel="cancel" @confirm="confirm" :cancelText="cancelText" confirmText="确定" contentClass="lt">
            <v class="hs1">
                <v class="t">{{ '个人主页' }}</v>
                <v class="gn">{{ content }}</v>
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
        cancelText: [0, '取消'],
        content: [0, '']
    },
    d: {},
    m: {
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
.lt {
    padding: 48rpx 0;
}
.hs1 {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.hs1 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    height: 34rpx;
    line-height: 34rpx;
}
.hs1 .gn {
    color: #9c9c9c;
    font-size: 30rpx;
    font-weight: 400;
    height: 42rpx;
    line-height: 42rpx;
    margin-top: 24rpx;
}
</style>
