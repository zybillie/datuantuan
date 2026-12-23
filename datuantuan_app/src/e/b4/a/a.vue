<template>
    <view>
        <v :style="'height: ' + deltaHeight + 'rpx; background-color: ' + bgColor" v-if="deltaHeight > 0"></v>
        <v
            :style="
                'height: 0; height: calc(' +
                -cutHeight +
                'rpx + constant(safe-area-inset-bottom)); height: calc(' +
                -cutHeight +
                'rpx + env(safe-area-inset-bottom)); background-color: ' +
                bgColor
            "
        ></v>
    </view>
</template>

<script>
import a from '../../bv/e';
(0, require('../../../c').dY)({
    properties: {
        deltaHeight: {
            type: Number,
            value: 0
        },
        cutHeight: {
            type: Number,
            value: 0
        },
        bgColor: {
            type: String,
            value: 'transparent'
        }
    },
    data: {},
    methods: {}
});
</script>
<style></style>
