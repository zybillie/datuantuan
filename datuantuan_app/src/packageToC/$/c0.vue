<template>
    <view>
        <v class="gk container-class">
            <slot name="main"></slot>
            <t></t>
            <v :class="type === '' ? '' : 's-'" :style="'z-index: ' + zIndex + ';'" v-if="!noBottom">
                <slot name="body"></slot>
                <v class="z" v-if="type !== 'none'">
                    <v @tap.native="confirm" :class="'zw confirm-class btn zv ' + (okDisable ? 'ab' : '')" v-if="type === 'confirm'">
                        {{ okText }}
                        <text v-if="okTextTips">{{ okTextTips }}</text>
                    </v>
                    <v @tap.native="cancel" :class="'zx cancel-class btn zv ' + (cancelDisable ? 'ab' : '')" v-else-if="type === 'cancel'">{{ cancelText }}</v>
                    <block v-else-if="type === 'cancel-confirm'">
                        <v @tap.native="cancel" :class="'zx cancel-class btn ' + (cancelDisable ? 'ab' : '')">{{ cancelText }}</v>
                        <v @tap.native="confirm" :class="'zw confirm-class btn ' + (okDisable ? 'ab' : '')">
                            {{ okText }}
                            <text v-if="okTextTips">{{ okTextTips }}</text>
                        </v>
                    </block>
                </v>
                <t></t>
            </v>
        </v>
    </view>
</template>

<script>
import t from '../../e/b4/a/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    options: {
        multipleSlots: true
    },
    externalClasses: ['cancel-class', 'confirm-class', 'container-class'],
    p: {
        type: [0, 'confirm'],
        okText: [0, '确定'],
        okTextTips: [0, ''],
        cancelText: [0, '取消'],
        zIndex: [1, 99],
        okDisable: [2, false],
        cancelDisable: [2, false],
        noBottom: [2, false]
    },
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
.gk {
    height: 100%;
    padding-bottom: 138rpx;
}
.gk,
.s- {
    width: 100%;
}
.s- {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    position: fixed;
}
.ab {
    opacity: 0.3;
}
.z {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.zv {
    flex: 1;
}
.btn {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 340rpx;
}
.btn text {
    font-size: 26rpx;
}
.zw {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.zx {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
</style>
