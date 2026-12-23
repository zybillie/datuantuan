<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <e @onImpr="onImpr"></e>
            <v class="d8r">
                <v class="t">会员等级是如何调整的？</v>
                <v class="ai2">会员分组的调整是通过调整成长值来实现的。</v>
                <v class="ai2">举例一：团长设定100成长值达到VIP2，当他将团员小王调整至VIP2时，小王的成长值将被调整至100</v>
                <v class="ai2">举例二：如果你选择将VIP2的小王降级为非VIP，那么小王的成长值将被降为0</v>
                <v class="ai2">拉黑（特殊情况）：拉黑后团员将被移出会员体系——成长值清0、不享受会员折扣、消费不累计成长值</v>
            </v>
            <v @tap.native="close" class="fp">我知道了</v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import __wtu_imp_e from '../../../../e/b1/b';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var r = require('../../../c');
(0, e.p)({
    p: {},
    d: {},
    m: {
        close() {
            this.t('close');
        },
        onImpr() {
            this.$impr({
                page_el_sn: r.bT.adjustRuleDialog
            });
        }
    }
});
</script>
<style>
.d8r {
    padding: 56rpx 32rpx 40rpx;
}
.d8r .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 24rpx;
    text-align: center;
}
.d8r .ai2 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-bottom: 16rpx;
}
.d8r .ai2:last-child {
    margin-bottom: 0;
}
.fp {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 112rpx;
    justify-content: center;
    width: 100%;
}
</style>
