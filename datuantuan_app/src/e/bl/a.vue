<template>
    <view>
        <v class="wrap-style gm">{{ hour }}:{{ min }}:{{ sec }}.{{ secFraction }}</v>
    </view>
</template>

<script>
import a from '../bv/e';
var e = require('../../c');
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
<style></style>
