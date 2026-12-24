<template>
    <view>
        <v class="external-class vk" v-if="organizer.curCaptLevel">
            <b_ :item="item"></b_>
        </v>
    </view>
</template>

<script>
import b_ from './my';
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    externalClasses: ['external-class'],
    p: {
        styles: [0, ''],
        organizer: [
            3,
            {},
            function (s) {
                if (null == s ? void 0 : s.curCaptLevel) {
                    this.s({
                        item: e.d5.call(this, [], s)[0]
                    });
                }
            }
        ]
    },
    d: {
        item: {}
    }
});
</script>
<style>
.vk {
    display: flex;
}
</style>
