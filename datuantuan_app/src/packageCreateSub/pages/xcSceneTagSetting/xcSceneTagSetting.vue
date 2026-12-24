<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" title="本团素材精选"></el>
            <nk :activityNo="activityNo" @onSceneTagChange="handleSceneTagChange" :isPanel="false" :xcList="xcSenceTagSettingList"></nk>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var a = require('../../$/a5');
var t = require('../../c');
var i = require('../../$/j');
(0, a.p)({
    pageProperties: t.o,
    mixins: [i.f, e.hh],
    handleBack() {
        (0, e.dy)();
    },
    data: {
        activityNo: ''
    },
    onLoad() {
        var { activityNo: e } = this.$query;
        this.setData({
            activityNo: e
        });
        this.loadFeaturedMaterial({
            needParent: false,
            activityNo: e
        });
    },
    handleSceneTagChange() {
        (0, e.dy)({
            delta: 2
        });
    }
});
</script>
<style></style>
