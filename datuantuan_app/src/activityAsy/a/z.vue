<template>
    <view>
        <v class="iw external-class">
            <block v-if="!url">
                <a mode="aspectFit" :src="cover || defaultVideoCover" vClass="ix"></a>
                <a mode="aspectFill" :src="cover || defaultVideoCover" vClass="iy"></a>
                <a src="wx/794d" vClass="iz"></a>
            </block>
            <video autoplay showFullscreenBtn showMuteBtn @ended="lw" @timeupdate="lz" :direction="0" id="_video" objectFit="contain" :src="url" v-else-if="playing"></video>
            <v @tap.native.stop.prevent="lx" v-else>
                <a mode="aspectFit" :src="cover || defaultVideoCover" vClass="ix"></a>
                <a src="wx/6cf8" vClass="ea"></a>
                <a mode="aspectFill" :src="cover || defaultVideoCover" vClass="iy"></a>
                <a src="wx/794d" vClass="iz"></a>
            </v>
        </v>
        <v class="i0" v-if="aigcVideo">疑似使用了AI生成技术</v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    externalClasses: ['external-class'],
    p: {
        cover: [0, ''],
        url: [0, ''],
        playing: [2, false],
        pause: [
            2,
            false,
            function (e) {
                if (e) {
                    this.ly();
                }
            }
        ],
        aigcVideo: [2, false]
    },
    playedtime: 0,
    preUpdatetime: 0,
    videoContext: null,
    d: {
        defaultVideoCover: e.X
    },
    lifetimes: {
        created() {
            this.playedtime = 0;
            this.preUpdatetime = 0;
            this.videoContext = null;
        }
    },
    m: {
        lw() {
            this.s({
                playing: false,
                pause: false
            });
            this.t('onPlayEnded');
            this.videoContext = null;
            this.playedtime = 0;
            this.preUpdatetime = 0;
        },
        lx() {
            this.s({
                playing: true,
                pause: false
            });
            this.t('onPlayVideo');
        },
        ly() {
            if (this.playing) {
                this.videoContext || (this.videoContext = uni.createVideoContext('_video', this));
                this.videoContext.pause();
            }
        },
        lz(t) {
            var { currentTime: i, duration: a } = (0, e.g)(t);
            var s = Math.max(i - this.preUpdatetime, 0);
            if (s < 1) {
                this.playedtime += s;
            }
            this.preUpdatetime = i;
            this.s({
                pause: false
            });
            this.t('onTimeUpdate', {
                playedtime: Math.floor(this.playedtime),
                duration: a
            });
        }
    }
});
</script>
<style>
.iw {
    border-radius: 8rpx;
    overflow: hidden;
    position: relative;
}
.iw,
.iw video {
    height: 100%;
    width: 100%;
}
.iw .ea {
    height: 76rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 76rpx;
    z-index: 10;
}
.iw .ix {
    z-index: 7;
}
.iw .ix,
.iw .iy {
    bottom: 0;
    height: 100%;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    width: 100%;
}
.iw .iy {
    filter: blur(10rpx);
    z-index: 2;
}
.iw .iz {
    bottom: 0;
    height: 100%;
    left: 0;
    opacity: 0.79;
    position: absolute;
    right: 0;
    top: 0;
    width: 100%;
    z-index: 5;
}
.i0 {
    align-items: center;
    color: #ccc;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.i0::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9b1cf5.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
</style>
