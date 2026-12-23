<template>
    <view>
        <v
            @tap.native="parseEventDynamicCode($event, canBgClose ? 'closeDialog' : '')"
            @touchmove.native.stop.prevent="parseEventDynamicCode($event, disableScroll ? 'move' : '')"
            class="bcr ex-cls-bg-class"
        >
            <v @tap.native.stop.prevent="move" :class="'bcs ' + (useDefaultBg ? 'bur' : '')" :style="styles">
                <slot></slot>
                <v @tap.native="closeDialog" :class="'bq __' + closeType + '-close ex-cls-close-icon-style'" v-if="showClose"></v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../bv/e';
(0, require('../../../c').dY)({
    options: {
        styleIsolation: 'apply-shared'
    },
    externalClasses: ['ex-cls-bg-class', 'ex-cls-close-icon-style'],
    properties: {
        styles: {
            type: String,
            value: ''
        },
        showClose: {
            type: Boolean,
            value: true
        },
        closeType: {
            type: String,
            value: 'default'
        },
        disableScroll: {
            type: Boolean,
            value: true
        },
        canBgClose: {
            type: Boolean,
            value: true
        },
        useDefaultBg: {
            type: Boolean,
            value: false
        }
    },
    data: {
        CLOSE_TYPES: {
            DEFAULT: 'default',
            INNER: 'inner',
            ACT: 'act'
        }
    },
    methods: {
        closeDialog() {
            this.$emit('close');
        },
        move() {}
    }
});
</script>
<style></style>
