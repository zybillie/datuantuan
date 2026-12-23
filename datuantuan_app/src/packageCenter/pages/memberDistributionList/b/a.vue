<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <v class="yo">
                <v class="t">会员设置中</v>
                <v class="dfa">系统正在完成分组和折扣配置，稍后可进入个人中心-会员管理查看</v>
            </v>
            <v @tap.native="close" class="lm">知道了</v>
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
        confirm() {
            this.t('confirm');
        }
    }
});
</script>
<style>
.yo {
    padding: 48rpx 40rpx 0;
}
.yo .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
}
.yo .dfa,
.yo .t {
    text-align: center;
}
.yo .dfa {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin: 20rpx 40rpx;
}
.lm {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 34rpx;
    height: 96rpx;
    justify-content: center;
    margin-top: 52rpx;
}
</style>
