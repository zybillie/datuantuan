<template>
    <view>
        <r style="display: contents">
            <web-view @message="handleMessage" :src="src"></web-view>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
(0, require('../../$/a5').p)({
    pageProperties: {},
    data: {
        src: ''
    },
    onLoad: (0, e._)(function (a) {
        var that = this;
        that.query = a;
        var { jump_src: t } = a;
        if (t) {
            that.setData({
                src: (0, e.g_)(decodeURIComponent(t))
            });
            return (0, e.f)();
        }
        that.goToHome();
    }),
    goToHome() {
        (0, e.dz)({
            url: e.L.index
        });
    },
    handleMessage(a) {
        if (a && a.detail && a.detail.data && a.detail.data.length > 0) {
            e.J.triggerOnce(178, a.detail.data[0]);
        }
    }
});
</script>
<style></style>
