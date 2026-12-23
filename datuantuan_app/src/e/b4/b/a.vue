<template>
    <view>
        <v :class="'btn ' + (platform.isAndroid ? 'apy' : '') + ' __' + type + ' ex-cls-button-class'">
            {{ text }}
            <slot></slot>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../bv/e';
var t = require('../../../c');
require('../../../n/bh/a');
(0, t.dY)({
    externalClasses: ['ex-cls-button-class'],
    properties: {
        type: {
            type: String,
            value: 'confirm'
        },
        text: {
            type: String,
            value: ''
        }
    },
    data: {
        platform: {}
    },
    lifetimes: {
        attached() {
            var e = (0, t.b4)();
            var a = {
                isIOS: e.platform && 'ios' === e.platform.toLowerCase(),
                isAndroid: e.platform && 'android' === e.platform.toLowerCase()
            };
            this.setData({
                platform: a
            });
        }
    }
});
</script>
<style></style>
