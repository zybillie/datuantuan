<template>
    <view>
        <r style="display: contents">
            <v class="c6w"></v>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var a = require('../../../c');
(0, e.p)({
    pageProperties: {
        page_sn: 0,
        page_name: ''
    },
    data: {},
    onLoad(e) {
        (0, a.gt)('chatCenter', this.$query, {
            isReLaunch: true
        });
    }
});
</script>
<style></style>
