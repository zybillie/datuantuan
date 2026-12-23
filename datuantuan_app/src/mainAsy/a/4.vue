<template>
    <view>
        <c :showClose="false">
            <v class="a5p">
                <v class="gr">
                    <v>新团长福利</v>
                    <v>
                        将于
                        <text decode style="color: #ff6722">&nbsp;10月25日23:59:59&nbsp;</text>
                        失效
                    </v>
                    <v>同步返还已支付费用，可在「微</v>
                    <v>信账户」查看</v>
                </v>
                <v @tap.native="close" class="lm">我知道了</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {},
    d: {
        show: false,
        showNoticeModal: true,
        hasMore: true
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.a5p {
    background: #fff;
    border-radius: 8px;
    font-size: 34rpx;
    overflow: hidden;
    width: 580rpx;
}
.a5p .gr {
    color: #151516;
    line-height: 46rpx;
    margin-top: 20rpx;
    padding: 40rpx;
    text-align: center;
}
.a5p .lm {
    border-top: 1px solid rgba(0, 0, 0, 0.031);
    color: #07c160;
    line-height: 112rpx;
    text-align: center;
}
</style>
