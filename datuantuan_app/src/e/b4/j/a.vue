<template>
    <view>
        <v class="bu1" v-if="width > maxWidth">
            <text
                class="bu0"
                :style="'font-size: ' + fontSize + 'rpx; animation: ' + duration + 's linear ' + delay + 's infinite marquee; ' + (isActive ? '' : 'animation:none;')"
                v-for="(item, index) in 2"
                :key="index"
            >
                {{ content }}
            </text>
        </v>
        <text :style="'font-size: ' + fontSize + 'rpx;'" v-else>{{ content }}</text>
    </view>
</template>

<script>
import __wtu_imp_a from '../../bv/e';
var e = require('../../../c');
(0, e.dY)({
    properties: {
        content: {
            type: String,
            value: '',
            observer(t) {
                var a = (0, e.d_)(t, this.fontSize);
                this.setData({
                    width: a,
                    duration: a / this.speed
                });
            }
        },
        fontSize: {
            type: Number,
            value: 24
        },
        maxWidth: {
            type: Number,
            value: 600
        },
        speed: {
            type: Number,
            value: 75
        },
        isActive: {
            type: Boolean,
            value: false
        },
        delay: {
            type: Number,
            value: 2
        }
    },
    data: {},
    methods: {}
});
</script>
<style></style>
