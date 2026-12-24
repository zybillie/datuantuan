<template>
    <view>
        <r style="display: contents">
            <v></v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var i = require('../../c');
(0, e.f_)({
    pageProperties: i.a1,
    behaviors: [],
    initProperties: {},
    data: {},
    methods: {
        onSign() {
            this.$showToast({
                title: '该功能已关闭'
            });
            setTimeout(() => {
                (0, e.dz)({
                    url: e.L.index
                });
            }, 1500);
        }
    }
});
</script>
<style></style>
