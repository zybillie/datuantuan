<template>
    <view>
        <i @cancel="cancel" @confirm="confirm" cancelText="取消" confirmText="确定" v-if="subActivityType === 9">
            <v class="yo">
                <v class="t">确定撤排全部商品吗?</v>
                <v class="gn">撤排全部商品即取消整个订单，不可</v>
                <v class="gn">恢复，请谨慎操作</v>
            </v>
        </i>
        <i @cancel="cancel" @confirm="confirm" cancelText="否" confirmText="是" v-else>
            <v class="yo">
                <v class="t">是否取消订单</v>
                <block v-if="afterFullRefund">
                    <v class="gn">此订单已全额退款，是否需要取消订单</v>
                    <v class="gn">返还商品库存（订单取消后无法核销）</v>
                </block>
                <block v-else>
                    <v class="gn">取消订单后将归还库存，并无法</v>
                    <v class="gn">进行核销</v>
                </block>
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../../cl/b';
import a from '../../../bv/e';
(0, require('../../../../c').p)({
    p: {
        afterFullRefund: [2, false],
        subActivityType: [1, 0]
    },
    m: {
        cancel() {
            this.t('cancel');
        },
        confirm() {
            this.t('confirm');
        }
    }
});
</script>
<style></style>
