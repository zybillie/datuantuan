<template>
    <view>
        <c @close="handleClose" closeType="inner" v-if="show">
            <v class="fd_">
                <v class="fd-">
                    <v class="t">{{ config.title }}</v>
                    <v class="h1">{{ config.subTitle }}</v>
                    <a mode="widthFix" :src="config.imgUrl" vClass="fea"></a>
                </v>
                <v class="z">
                    <v @tap.native="handleCancel" class="feb bm1">{{ config.cancelText }}</v>
                    <v @tap.native="handleConfirm" class="lm bm1">{{ config.confirmText }}</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
(0, require('../../../c').p)({
    p: {
        show: [2, false],
        config: [3, {}]
    },
    m: {
        handleClose() {
            this.t('close');
        },
        handleCancel() {
            this.t('close');
            this.t('cancel');
        },
        handleConfirm() {
            this.t('confirm');
        }
    }
});
</script>
<style>
.fd_ {
    background-color: #fff;
    border-radius: 20rpx;
    line-height: 1;
    padding: 56rpx 0 0;
    text-align: center;
    width: 622rpx;
}
.fd_ .fd- {
    padding: 0 32rpx;
}
.fd_ .t {
    font-size: 34rpx;
    font-weight: 700;
}
.fd_ .h1 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 18rpx;
}
.fd_ .fea {
    margin-top: 24rpx;
    min-height: 566rpx;
    width: 100%;
}
.fd_ .z {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 32rpx;
}
.fd_ .z,
.fd_ .z .bm1 {
    align-items: center;
    display: flex;
}
.fd_ .z .bm1 {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
    flex: 1;
    font-size: 34rpx;
    height: 112rpx;
    justify-content: center;
    width: 50%;
}
.fd_ .z .bm1:first-child {
    border-left: none;
}
.fd_ .z .feb {
    color: #9c9c9c;
}
.fd_ .z .lm {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
</style>
