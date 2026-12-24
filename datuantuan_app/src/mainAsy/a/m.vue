<template>
    <view>
        <v @touchmove.native.stop.prevent="move" class="a4h">
            <v @tap.native.stop.prevent="move" class="a4i">
                <v class="t">
                    <v>你已被“</v>
                    <v class="j">{{ invitor }}</v>
                    <v>”设置为管理员</v>
                </v>
                <v class="dl">前往“个人中心页”点击切换身份按钮，以团长身份进行团购管理</v>
                <a alt="" :src="imgUtil.getCDNImgURL('wx/e678')" vClass="a4j"></a>
                <v @tap.native="close" class="lm">好的</v>
                <v @tap.native="close" class="bq"></v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        invitor: [0, '']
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
.a4h {
    background: rgba(0, 0, 0, 0.8);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
    z-index: 200;
}
.a4h .a4i {
    background: #fff;
    border-radius: 16rpx;
    left: 50%;
    padding-bottom: 32rpx;
    padding-top: 64rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 580rpx;
}
.a4h .a4i .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    justify-content: center;
    line-height: 40rpx;
    margin: 0 auto 24rpx;
    width: 500rpx;
}
.a4h .a4i .t v,
.a4h .a4i .t view {
    flex-shrink: 0;
}
.a4h .a4i .t .j {
    flex-shrink: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.a4h .a4i .dl {
    color: #58505b;
    font-size: 26rpx;
    line-height: 36rpx;
    margin: 0 auto 30rpx;
    text-align: center;
    width: 394rpx;
}
.a4h .a4i .a4j {
    display: block;
    height: 262rpx;
    margin: 0 auto 38rpx;
    width: 390rpx;
}
.a4h .a4i .lm {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin: 0 auto;
    width: 500rpx;
}
.a4h .a4i .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cb41.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx 48rpx;
    height: 80rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 80rpx;
}
</style>
