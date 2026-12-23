<template>
    <view>
        <v @tap.native.stop.prevent="ru" class="ah5" v-if="bgClickable"></v>
        <v class="aph popover-class">
            <v class="api arrow-class" v-if="showArrow"></v>
            <slot></slot>
        </v>
    </view>
</template>

<script>
import a from '../bv/e';
var e = require('../../c');
(0, e.p)({
    externalClasses: ['popover-class', 'arrow-class'],
    eventHandler: void 0,
    p: {
        showArrow: [2, true],
        bgClickable: [2, false]
    },
    d: {},
    lifetimes: {
        attached() {
            this.eventHandler = e.J.listenOnce(212, () => {
                setTimeout(() => {
                    this.hide();
                }, 0);
            });
        },
        detached() {
            if (this.eventHandler) {
                this.eventHandler();
            }
        }
    },
    m: {
        hide() {
            this.t('close');
        },
        ru() {
            this.t('bgClick');
        }
    }
});
</script>
<style></style>
