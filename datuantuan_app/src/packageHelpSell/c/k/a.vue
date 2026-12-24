<template>
    <view>
        <c useDefaultBg @close="handleClose" closeType="inner">
            <v class="emi">
                <v class="cj">确认发起迁移？</v>
                <v class="h1">目标迁入账号：</v>
                <a mode="aspectFill" :src="targetProfile" vClass="emj"></a>
                <v class="j">{{ targetName }}</v>
                <v class="dl">发起后将通知全部帮卖团长，仅能发起一次，各帮卖团长同意后则关系迁移成功</v>
                <v @tap.native="handleConfirm" class="lm">确认发起</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
(0, require('../../../c').p)({
    p: {
        targetProfile: [0, ''],
        targetName: [0, '']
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
.emi {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 40rpx 40rpx 44rpx;
}
.emi .cj {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.emi .h1 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 56rpx;
}
.emi .j {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 44rpx;
    margin-top: 16rpx;
    max-width: 440rpx;
    word-break: break-all;
}
.emi .dl,
.emi .j {
    text-align: center;
}
.emi .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 48rpx;
}
.emi .lm {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 32rpx;
    width: 500rpx;
}
.emi .lm,
.emj {
    border-radius: 8rpx;
}
.emj {
    display: block;
    height: 112rpx;
    margin-top: 28rpx;
    width: 112rpx;
}
</style>
