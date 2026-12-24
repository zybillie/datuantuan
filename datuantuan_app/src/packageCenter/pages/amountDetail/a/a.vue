<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="b53">
                <v class="t">服务投诉冻结说明</v>
                <v class="dl">
                    <v class="ciu">
                        您快团团账户当前有订单存在客诉或存在其他违规情形，账户部分金额暂被冻结。您可通过积极解决客诉或向快团团提出申诉等方式以解除您账户当前的异常状态。
                    </v>
                    <v class="ciu">如有疑问，请咨询快团团客服或查看《快团团用户服务协议》及相关服务规则以进行详细了解。</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.b53 {
    background: #fff;
    border-radius: 16rpx;
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 40rpx;
    width: 580rpx;
}
.b53 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.b53 .dl {
    margin: 32rpx 0 8rpx;
}
.b53 .dl .ciu {
    margin-top: 16rpx;
}
</style>
