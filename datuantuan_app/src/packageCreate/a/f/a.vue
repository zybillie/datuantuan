<template>
    <view>
        <p show slow @close="close" title="设置可得额外流量曝光">
            <v class="dns" slot="body">
                <v class="dnt">
                    <v class="t">快团团首页领券中心增加入口曝光</v>
                    <a src="wx/a444" vClass="dnu"></a>
                    <v class="t">首页团卡片增加强引导标签</v>
                    <a src="wx/699a" vClass="dnv"></a>
                </v>
                <v class="jr">
                    <v @tap.native="close" class="btn">去设置</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import t from '../../../e/b4/a/a';
import a from '../../../e/bv/e';
(0, require('../../../c').p)({
    p: {},
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.dns {
    background: #fff;
}
.dns .dnt {
    padding: 40rpx 32rpx;
}
.dns .t {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    margin-top: 40rpx;
}
.dns .t:first-child {
    margin-top: 0;
}
.dns .dnu {
    height: 464rpx;
}
.dns .dnu,
.dns .dnv {
    margin-top: 36rpx;
    width: 686rpx;
}
.dns .dnv {
    height: 262rpx;
}
.dns .jr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.dns .jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 702rpx;
}
</style>
