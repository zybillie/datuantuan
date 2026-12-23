<template>
    <view>
        <r style="display: contents"></r>
    </view>
</template>

<script>
var e = require('../$/a5');
var r = require('../../c');
(0, e.p)({
    pageProperties: {
        page_sn: 0,
        page_name: ''
    },
    onLoad(e) {
        (0, r.g2)();
        this.query = e;
        var { mp_page: a } = e;
        delete this.query.mp_page;
        (0, r.dz)({
            url: r.L[(0, r.kc)(a)],
            params: this.query
        });
    }
});
</script>
<style></style>
