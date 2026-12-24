<template>
    <view>
        <r style="display: contents">
            <el usePlace title=""></el>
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
    onLoad() {
        (0, a.gt)('xcMaterialLibrary', this.$query);
    }
});
</script>
<style></style>
