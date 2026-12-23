<template>
    <view>
        <i overDialog @cancel="cancel" @confirm="confirm" cancelText="取消" confirmText="去换个地址">
            <v class="bmk">
                <text>该商品无法配送到默认地址，是否换个地址</text>
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../e/cl/b';
import a from '../../e/bv/e';
(0, require('../../c').p)({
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
.bmk {
    padding: 0 36rpx;
}
.bmk text {
    color: #151516;
    font-size: 34rpx;
    font-weight: 400;
    line-height: 44rpx;
    width: 508rpx;
}
</style>
