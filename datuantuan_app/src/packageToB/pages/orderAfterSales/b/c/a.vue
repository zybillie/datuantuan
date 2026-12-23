<template>
    <view>
        <v class="wrap-style icv">
            <block v-if="day > 0">{{ day }}天{{ hour }}小时</block>
            <block v-else>
                <block v-if="hour > 0">{{ hour }}小时</block>
                {{ min }}分{{ sec }}秒
            </block>
        </v>
    </view>
</template>

<script>
import a from '../../../../../e/bv/e';
var e = require('../../../../../c');
(0, e.p)({
    b: [e.du],
    externalClasses: ['wrap-style'],
    options: {
        addGlobalClass: true
    },
    p: {},
    d: {
        secAccuracy: 1
    },
    m: {
        aH() {
            return [
                {
                    endTime: {
                        time: this.endTime,
                        callback: () => {
                            this.t('onTimeEnd');
                        }
                    }
                }
            ];
        }
    }
});
</script>
<style>
.icv {
    color: #ff6722;
    display: inline;
    margin: 0 4rpx;
}
</style>
