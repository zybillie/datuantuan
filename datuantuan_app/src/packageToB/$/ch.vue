<template>
    <view>
        <v @tap.native.stop.prevent="cancel" @touchmove.native.stop.prevent="doNothing" class="vl">
            <v @tap.native.stop.prevent="doNothing" class="vm">
                <form reportSubmit @submit="nh" :data-idx="index" style="position: relative" v-for="(item, index) in options" :key="index">
                    <button formType="submit" style="height: 102rpx; width: 100vw"></button>

                    <v class="item">
                        <text>{{ item }}</text>
                        <text class="vn" v-if="tips[index]">({{ tips[index] }})</text>
                    </v>
                </form>
                <v class="p5"></v>
                <v @tap.native="cancel" class="item">取消</v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    d: {},
    p: {
        options: [4, []],
        tips: [4, []]
    },
    observers: {},
    lifetimes: {},
    m: {
        nh: function (t) {
            this.t('chooseChange', {
                idx: t.currentTarget.dataset.idx,
                formId: t.detail.formId
            });
        },
        cancel: function () {
            this.t('cancel');
        },
        doNothing() {}
    }
});
</script>
<style>
.vl {
    background-color: rgba(0, 0, 0, 0.5);
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 99999;
}
.vl .vm {
    background-color: #fff;
    bottom: 0;
    padding-bottom: env(safe-area-inset-bottom);
    position: absolute;
    width: 100%;
}
.vl .vm .item {
    color: #000;
    font-size: 36rpx;
    height: 102rpx;
    line-height: 102rpx;
    position: relative;
    text-align: center;
    z-index: 1;
}
.vl .vm .item:not(:last-child)::after {
    background-color: #f4f4f4;
    bottom: 1rpx;
    content: '';
    height: 1rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.vl .vm .item .vn {
    opacity: 0.5;
}
.vl .vm .p5 {
    background-color: #f4f4f4;
    height: 12rpx;
    width: 100%;
}
</style>
