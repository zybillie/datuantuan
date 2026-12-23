<template>
    <view>
        <i @cancel="cancel" @confirm="confirm" cancelText="取消" confirmText="确认" contentClass="lt">
            <v class="b0e">
                <v class="t">确认核销以下奖品？</v>
                <scroll-view scrollY class="a6q">
                    <v class="ack" v-for="(item, index) in selectList" :key="index">
                        <kd externalClass="b6k" :item="selectMap[item]"></kd>
                    </v>
                </scroll-view>
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../../../e/cl/b';
import kd from '../b/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        selectMap: [3, {}],
        selectList: [4, []]
    },
    d: {},
    m: {
        confirm() {
            this.t('confirm');
        },
        cancel() {
            this.t('cancel');
        }
    }
});
</script>
<style>
.lt {
    background: #fff;
    border-radius: 16rpx;
    padding: 0;
}
.lt .b0e .t {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 34rpx;
    padding: 48rpx 0 32rpx;
    text-align: center;
}
.lt .b0e .a6q {
    max-height: 900rpx;
}
.lt .b0e .a6q .ack {
    padding: 24rpx 32rpx;
    position: relative;
}
.lt .b0e .a6q .ack:not(:last-child)::after {
    background: rgba(0, 0, 0, 0.02);
    bottom: 0;
    content: '';
    height: 2rpx;
    left: 32rpx;
    position: absolute;
    right: 32rpx;
    z-index: 9;
}
.lt .b0e .a6q .ack .b6k {
    max-width: 160rpx;
}
</style>
