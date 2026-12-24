<template>
    <view>
        <v class="hc9">
            <v class="c_a">
                <text class="b48" v-if="itemInfo.required">*</text>
                <text>{{ idx + 1 }}.</text>
                <text v-if="itemInfo.type === SIGN_UP_INFO_TYPE.MUL_RADIO">(多选)</text>
                <text v-if="itemInfo.type === SIGN_UP_INFO_TYPE.RADIO">(单选)</text>
                <text>{{ itemInfo.name }}</text>
                <text v-if="itemInfo.hide && showHideText">(不公开)</text>
            </v>
            <v class="a-m">
                <slot></slot>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        itemInfo: [3, {}],
        idx: [1, 0],
        showHideText: [2, true]
    },
    d: {
        SIGN_UP_INFO_TYPE: e.bU
    }
});
</script>
<style>
.hc9 {
    padding: 0 32rpx 16rpx;
    width: 100%;
}
.hc9 .c_a {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 42rpx;
    padding: 27rpx 0;
}
.hc9 .c_a .b48 {
    color: #ff6722;
}
.hc9 .a-m {
    width: 100%;
}
</style>
