<template>
    <view>
        <c @close="close" :showClose="false">
            <v class="a6f">
                <v class="t">{{ '个人主页' }}</v>
                <v class="dd">{{ content }}</v>
                <v @tap.native="close" class="btn">知道了</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        title: [0, ''],
        content: [0, '']
    },
    m: {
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
.a6f {
    align-items: center;
    background: #fff;
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    font-size: 24rpx;
    height: auto;
    padding: 48rpx 0;
    width: 580rpx;
}
.a6f .t {
    color: #151516;
    font-size: 34rpx;
    margin-bottom: 24rpx;
    text-align: center;
}
.a6f .dd {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 40rpx;
    margin-bottom: 40rpx;
    width: 500rpx;
}
.a6f .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 500rpx;
}
</style>
