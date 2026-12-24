<template>
    <view>
        <c useDefaultBg @close="close" closeType="inner">
            <v class="hj0">
                <v class="cj">该类目需要资质</v>
                <v class="eml">个人主体无法提供类目资质，后续开团可能受限；更换为个体工商户或企业需重新提交审核，预计等待7-15个工作日。</v>
                <v @tap.native="close" class="lm">去选个体工商户/企业</v>
                <v @tap.native="continuePersonalAuth" class="co4">仍以个人身份入驻</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {},
    d: {},
    m: {
        close() {
            this.t('close');
        },
        continuePersonalAuth() {
            this.t('continuePersonalAuth');
        }
    }
});
</script>
<style>
.hj0 {
    padding: 40rpx;
}
.hj0 .cj {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 46rpx;
    text-align: center;
}
.hj0 .eml {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 20rpx;
}
.hj0 .eml,
.hj0 .lm {
    font-weight: 400;
    text-align: center;
}
.hj0 .lm {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 46rpx;
    margin-top: 40rpx;
}
.hj0 .co4 {
    color: #07c160;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 42rpx;
    margin-top: 32rpx;
    text-align: center;
}
</style>
