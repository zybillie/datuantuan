<template>
    <view>
        <v @tap.native="handleClick" class="r8" :style="'width: ' + width + 'rpx; height: ' + height + 'rpx'">
            <v
                :class="'atk ex-cls-unselected-icon-class ' + (disabled ? ' b ex-cls-unselected-icon-disabled-class' : '')"
                :style="'width: ' + width + 'rpx; height: ' + height + 'rpx'"
                v-if="!select"
            ></v>
            <v :class="'bnh ex-cls-selected-icon-class ' + (disabled ? 'b' : '')" :style="'width: ' + width + 'rpx; height: ' + height + 'rpx'" v-else></v>
        </v>
    </view>
</template>

<script>
import a from '../../bv/e';
(0, require('../../../c').dY)({
    externalClasses: ['ex-cls-unselected-icon-class', 'ex-cls-selected-icon-class', 'ex-cls-unselected-icon-disabled-class'],
    properties: {
        disabled: {
            type: Boolean,
            value: false
        },
        select: {
            type: Boolean,
            value: false
        },
        width: {
            type: String,
            value: '36'
        },
        height: {
            type: String,
            value: '36'
        }
    },
    data: {},
    lifetimes: {
        attached() {}
    },
    methods: {
        handleClick() {
            if (this.disabled) {
                this.$emit('clickDisabled');
            } else {
                this.$emit('onClick');
            }
        }
    }
});
</script>
<style></style>
