<template>
    <view>
        <v class="hxn">
            <v class="dh3">开启积分商城，仅需3步</v>
            <v class="ht">
                <v :class="'fiv ' + (currentStep === 1 ? 'lz' : '')">
                    <v class="cua">1</v>
                    <v class="hxo">设置积分规则</v>
                </v>
                <v class="cr_"></v>
                <v :class="'fiw ' + (currentStep === 2 ? 'lz' : '')">
                    <v class="cua">2</v>
                    <v class="hxo">设置商城奖品</v>
                </v>
                <v class="cr_"></v>
                <v :class="'fi0 ' + (currentStep === 3 ? 'lz' : '')">
                    <v class="cua">3</v>
                    <v class="hxo">预览配置</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        currentStep: [1, 0]
    },
    d: {},
    lifetimes: {},
    m: {}
});
</script>
<style>
.hxn {
    background-color: #fff;
    padding: 32rpx 0;
}
.hxn .dh3 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    margin-bottom: 32rpx;
    text-align: center;
}
.hxn .ht {
    align-items: flex-start;
    display: flex;
    justify-content: center;
}
.hxn .ht .fi0,
.hxn .ht .fiv,
.hxn .ht .fiw {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    width: 220rpx;
}
.hxn .ht .fi0 .cua,
.hxn .ht .fiv .cua,
.hxn .ht .fiw .cua {
    align-items: center;
    background-color: #d6d6d6;
    border-radius: 48rpx;
    color: #fff;
    display: flex;
    flex-shrink: 0;
    font-size: 34rpx;
    height: 48rpx;
    justify-content: center;
    width: 48rpx;
}
.hxn .ht .fi0 .hxo,
.hxn .ht .fiv .hxo,
.hxn .ht .fiw .hxo {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 700;
    margin-top: 20rpx;
}
.hxn .ht .fi0.lz .cua,
.hxn .ht .fiv.lz .cua,
.hxn .ht .fiw.lz .cua {
    background-color: var(--theme-color-green, #07c160);
}
.hxn .ht .fi0.lz .hxo,
.hxn .ht .fiv.lz .hxo,
.hxn .ht .fiw.lz .hxo {
    color: var(--theme-color-green, #07c160);
}
.hxn .ht .cr_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-top: 14rpx;
    width: 26rpx;
}
</style>
