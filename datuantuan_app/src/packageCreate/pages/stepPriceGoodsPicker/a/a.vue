<template>
    <view>
        <c @close="close" :showClose="false">
            <v @tap.native.stop.prevent="move" class="ba3">
                <slot name="body" v-if="useSlotBody"></slot>
                <v class="aw2" v-else>
                    <v class="ba4">{{ '个人主页' }}</v>
                </v>
                <v class="ha">
                    <v @tap.native="cancel" class="u6">{{ cancelText }}</v>
                    <v @tap.native="confirm" class="lf">{{ confirmText }}</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    options: {
        multipleSlots: true
    },
    p: {
        title: [0, '提示'],
        cancelText: [0, '取消'],
        confirmText: [0, '确认'],
        useSlotBody: [2, false]
    },
    m: {
        move() {},
        close() {
            this.t('close');
        },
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
.ba3 {
    background: #fff;
    border-radius: 16rpx;
    width: 580rpx;
}
.aw2 {
    color: #151516;
    padding: 72rpx 36rpx;
    text-align: center;
}
.aw2 .ba4 {
    font-size: 34rpx;
    line-height: 1.5;
}
.ha {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.ha .lf,
.ha .u6 {
    display: inline-block;
    font-size: 34rpx;
    line-height: 108rpx;
    text-align: center;
    width: 50%;
}
.ha .lf {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.ha .u6 {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
}
</style>
