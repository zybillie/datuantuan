<template>
    <view>
        <v :class="'aow __' + labelInfo[status].key + ' external-class'">{{ labelInfo[status].value }}</v>
    </view>
</template>

<script>
import a from '../bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        status: [6, 1]
    },
    externalClasses: ['external-class'],
    d: {
        labelInfo: e.ez
    }
});
</script>
<style></style>
