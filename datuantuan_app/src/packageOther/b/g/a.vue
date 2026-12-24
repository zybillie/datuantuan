<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <v class="div">
                <v class="t">{{ config.title }}</v>
                <v class="dd" :style="config.contentStyle" v-if="config.content">
                    <text>{{ config.content }}</text>
                </v>
                <v class="z">
                    <v @tap.native="close" class="a76">{{ config.cancelText || '取消' }}</v>
                    <v @tap.native="confirm" class="uo">{{ config.confirmText || '确定' }}</v>
                </v>
            </v>
        </c>
        >
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
(0, require('../../../c').p)({
    p: {
        config: [3, {}]
    },
    d: {},
    lifetimes: {},
    m: {
        close() {
            this.t('cancel');
        },
        confirm() {
            this.t('confirm');
        }
    }
});
</script>
<style>
.div {
    background-color: #fff;
    border-radius: 16rpx;
    left: 50%;
    line-height: 1.5;
    padding-top: 48rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 580rpx;
}
.div .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    padding: 0 36rpx;
}
.div .dd,
.div .t {
    text-align: center;
}
.div .dd {
    color: #58595b;
    font-size: 28rpx;
    margin-top: 24rpx;
    padding: 0 40rpx;
}
.div .z {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    display: flex;
    height: 112rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 100%;
}
.div .z .a76,
.div .z .uo {
    color: #9c9c9c;
    font-size: 34rpx;
    height: 100%;
    line-height: 112rpx;
    text-align: center;
    width: 50%;
}
.div .z .uo {
    border-left: 1px solid rgba(0, 0, 0, 0.04);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
</style>
