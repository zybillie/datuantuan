<template>
    <view>
        <c useDefaultBg @close="handleClose" closeType="inner">
            <v class="hlj">
                <a mode="aspectFit" src="bn/b6b844" vClass="apm"></a>
                <v class="cj">绑定成功</v>
                <v class="eml">
                    现在可在“
                    <text class="j">{{ nickname }}</text>
                    ”账号上发起帮卖迁移
                </v>
                <v @tap.native="handleConfirm" class="lm">我知道了</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        nickname: [0, '']
    },
    m: {
        handleClose() {
            this.t('close');
        },
        handleConfirm() {
            this.t('confirm');
        }
    }
});
</script>
<style>
.hlj {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    padding: 42rpx 40rpx 40rpx;
    width: 580rpx;
}
.hlj .apm {
    display: block;
    height: 128rpx;
    width: 128rpx;
}
.hlj .cj {
    color: #151516;
    font-size: 40rpx;
    font-weight: 700;
    line-height: 44rpx;
    margin-top: 34rpx;
}
.hlj .eml {
    color: #58595b;
    font-size: 30rpx;
    line-height: 44rpx;
    margin-top: 24rpx;
    text-align: center;
}
.hlj .eml .j {
    color: var(--theme-color-green, #07c160);
}
.hlj .lm {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    box-sizing: border-box;
    color: #fff;
    display: flex;
    font-size: 32rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 500rpx;
}
</style>
