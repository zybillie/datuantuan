<template>
    <view>
        <c useDefaultBg @close="closeDialog" :showClose="false">
            <v class="mv">
                <v @tap.native="closeDialog" class="bq"></v>
                <a src="/static/packageHelpSell/pages/helpSellActivity/a/wx/d945.png" vClass="hrp"></a>
                <v class="t">立即为明星团长帮卖，一键赚取佣金吧</v>
                <a src="/static/packageHelpSell/pages/helpSellActivity/a/wx/d5fb.png" vClass="hrq" :webp="false"></a>
                <v @tap.native="closeDialog" class="btn">立即开始帮卖赚佣吧</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    m: {
        closeDialog() {
            this.t('close');
        }
    }
});
</script>
<style>
.mv {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 48rpx 32rpx 40rpx;
}
.mv .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/464d.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: fixed;
    right: 16rpx;
    top: 16rpx;
    width: 48rpx;
    z-index: 99;
}
.mv .hrp {
    height: 240rpx;
    position: absolute;
    top: -168rpx;
    width: 638rpx;
}
.mv .t {
    color: #58595b;
    font-size: 30rpx;
    line-height: 40rpx;
    margin-top: 26rpx;
}
.mv .hrq {
    height: 240rpx;
    margin: 36rpx 0 52rpx;
    width: 240rpx;
}
.mv .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    overflow: visible;
    padding: 0 62rpx;
    width: 526rpx;
}
</style>
