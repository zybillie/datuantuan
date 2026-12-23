<template>
    <view>
        <c useDefaultBg @close="handleClose" closeType="inner">
            <v class="ak3">
                <v class="br">
                    <v class="d-j">
                        <a mode="widthFix" :resizeWidth="96" :src="nextManager.avatar" vClass="d-k" :webp="false"></a>
                        <v class="g4">{{ nextManager.nickname }}</v>
                    </v>
                </v>
                <v class="cj">邀请TA成为自提点管理员</v>
                <button class="lm" openType="share">发送邀请</button>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        nextManager: [3, {}]
    },
    d: {},
    m: {
        handleClose() {
            this.t('close');
        }
    }
});
</script>
<style>
.ak3 {
    border-radius: 16rpx;
    line-height: 1;
    padding: 48rpx 40rpx 40rpx;
    text-align: center;
}
.ak3 .br {
    width: 100%;
}
.ak3 .br .d-j {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-direction: column;
    font-size: 26rpx;
}
.ak3 .br .d-k {
    border-radius: 8rpx;
    height: 80rpx;
    margin-bottom: 24rpx;
    width: 80rpx;
}
.ak3 .br .g4 {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ak3 .cj {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    margin-top: 48rpx;
}
.ak3 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 56rpx;
    text-align: center;
    width: 100%;
}
.ak3 .lm,
.ak3 .lm::after {
    border: none;
}
</style>
