<template>
    <view>
        <i
            overHeader
            @cancel="cancel"
            @confirm="confirm"
            cancelText="取消"
            confirmText="查看详情"
            content="您授权了多家ERP，为了您的数据安全，请只选择一家ERP进行授权"
            contentClass="dd"
        ></i>
    </view>
</template>

<script>
import i from '../../e/cl/b';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        cancel() {
            this.t('close');
        },
        confirm() {
            this.t('close');
            (0, t.O)({
                url: t.L.erpAuthManage
            });
        }
    }
});
</script>
<style>
.dd {
    padding: 48rpx 30rpx !important;
}
</style>
