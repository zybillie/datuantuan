<template>
    <view>
        <r style="display: contents">
            <web-view :src="src"></web-view>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var r = require('../../c');
(0, e.f_)({
    pageProperties: r.c4,
    data: {
        src: ''
    },
    initProperties: {
        query: {}
    },
    methods: {
        onSign: (0, e._)(function (r) {
            var that = this;
            that.query = r;
            var { mp_src: i } = r;
            if (i) {
                that.s({
                    src: decodeURIComponent(i)
                });
                return (0, e.f)();
            }
            that.goToHome();
        }),
        goToHome() {
            (0, e.dz)({
                url: e.L.index
            });
        }
    }
});
</script>
<style></style>
