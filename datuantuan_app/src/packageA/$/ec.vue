<template>
    <view>
        <i
            wxModal
            @cancel="hideShareConfirmDialg"
            @close="hideShareConfirmDialg"
            @confirm="hideShareConfirmDialg"
            cancelText="取消"
            confirmOpenType="share"
            confirmText="确定"
            :show="showConfirmModal"
            title="当前直播设置了仅帮卖团长可见，确认要分享吗？"
        ></i>
    </view>
</template>

<script>
import i from '../../e/cl/b';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        showConfirmModal: [2, false]
    },
    d: {},
    m: {
        hideShareConfirmDialg() {
            this.s({
                showConfirmModal: false
            });
        }
    }
});
</script>
<style></style>
