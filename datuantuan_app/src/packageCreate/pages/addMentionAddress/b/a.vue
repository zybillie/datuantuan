<template>
    <view>
        <i @cancel="cancel" @confirm="confirm" cancelText="取消" confirmText="确认">
            <v class="yo">
                <v class="t">还未创建分类，去创建</v>
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../../../e/cl/b';
import a from '../../../../e/bv/e';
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
<style>
.yo .t {
    color: #151516;
    font-size: 34rpx;
    line-height: 34rpx;
    margin-bottom: 18rpx;
}
</style>
