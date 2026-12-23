<template>
    <view>
        <r style="display: contents">
            <web-view @error="handleWebViewError" :src="src"></web-view>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var r = require('../../../c');
(0, e.p)({
    pageProperties: {
        page_sn: 0,
        page_name: ''
    },
    data: {
        src: ''
    },
    onLoad(e) {
        this.setData({
            src: (0, r.g_)((0, r.g$)('ktt_data_center'))
        });
    },
    handleWebViewError(e) {
        this.$error({
            e: e,
            msg: 'data center web-view load error'
        });
    }
});
</script>
<style></style>
