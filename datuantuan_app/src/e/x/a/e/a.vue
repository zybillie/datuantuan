<template>
    <view>
        <i @cancel="cancel" @confirm="confirm" cancelText="否" confirmText="是">
            <v class="yo">
                <v class="t">是否继续操作退款</v>
                <v class="gn">取消订单并没有自动退款</v>
                <v class="gn">需要您手动操作</v>
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../../cl/b';
import a from '../../../bv/e';
(0, require('../../../../c').p)({
    p: {},
    d: {},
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
