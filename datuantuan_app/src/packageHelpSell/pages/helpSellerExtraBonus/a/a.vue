<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <v class="hs0">
                <v class="t">专属佣金说明</v>
                <v class="azn">
                    按照帮卖团购金额的百分比给帮卖团长不同的专属佣金，可以实现帮卖团长差异化收入。例如：设置帮卖佣金1%，专属佣金2%，帮卖团长销售100元，可得到佣金为100*1%+100*2%=3元佣金。仅针对帮卖团生效。
                </v>
                <button @tap="close" class="lm">知道了</button>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    d: {},
    p: {},
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
button,
button::after {
    border: none;
    margin: 0;
}
.hs0 {
    background: #fff;
    border-radius: 16rpx;
}
.hs0 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
    padding: 44rpx 36rpx 36rpx;
    text-align: center;
}
.hs0 .azn {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 40rpx;
    padding: 0 40rpx;
    word-break: break-all;
}
.hs0 .lm {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
    margin: 32rpx auto 40rpx;
    width: 500rpx;
}
</style>
