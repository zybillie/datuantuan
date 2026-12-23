<template>
    <view>
        <r style="display: contents">
            <v class="c6w"></v>
        </r>
    </view>
</template>

<script>
var a = require('../../$/a5');
var e = require('../../../c');
(0, a.p)({
    pageProperties: {
        page_sn: 0,
        page_name: ''
    },
    data: {},
    onLoad() {
        (0, e.gt)('todayStarCaptains', this.$query);
    }
});
</script>
<style></style>
