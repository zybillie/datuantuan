<template>
    <view>
        <r style="display: contents">
            <el usePlace title="视频播放"></el>
            <v class="fot" :style="'height:calc(100vh - ' + navBarHeight + 'px)'">
                <video autoplay showMuteBtn class="e-" :direction="0" id="my-video" objectFit="contain" :showFullscreenBtn="false" :src="videoUrl"></video>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var r = require('../../c');
var i = require('../../../c');
var { navBarHeight: a = 0 } = (0, i.H)();
(0, e.p)({
    pageProperties: r.bO,
    data: {
        navBarHeight: a,
        videoUrl: '',
        videoCover: ''
    },
    onLoad() {
        var { video_url: e, video_cover: r } = this.$query;
        this.setData({
            videoUrl: e || '',
            videoCover: r || ''
        });
    }
});
</script>
<style>
.fot {
    width: 100vw;
}
.e-,
.fot {
    overflow: hidden;
}
.e- {
    height: 100%;
    width: 100%;
}
</style>
