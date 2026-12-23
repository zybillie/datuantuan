<template>
    <view>
        <movable-area
            class="ao"
            :style="
                'top: ' +
                navBarHeight +
                'px; height: calc(100vh - ' +
                navBarHeight +
                'px - 316rpx - constant(safe-area-inset-bottom)); height: calc(100vh - ' +
                navBarHeight +
                'px - 316rpx - env(safe-area-inset-bottom));'
            "
            v-if="showLiveWindow"
        >
            <movable-view :animation="false" @tap="kO" @touchstart="kQ" @change="kP" @touchend="kR" class="aq" direction="all" :x="movableX" :y="movableY">
                <a mode="aspectFill" :src="liveInfo.liveCover" vClass="ap" v-if="showCover"></a>
                <f @onPlay="kL" @onPlayend="close" @onvideoDecodeFail="kN" class="at" :playUrlList="liveInfo.playUrlList" v-if="liveInfo.playUrlList.length"></f>
                <block v-if="!hideStatus">
                    <v @tap.native.stop.prevent="close" class="ar">
                        <v class="as"></v>
                    </v>
                    <v class="au">
                        <a mode="widthFix" src="/static/activityAsy/a/wx/3707.gif" vClass="av"></a>
                        <v class="aw">直播中</v>
                    </v>
                </block>
            </movable-view>
        </movable-area>
    </view>
</template>

<script>
import f from './g';
import a from '../../e/bv/e';
var e = require('../../c');
var i = require('../$/ld');
var { store: t = {} } = getApp();
var {
    main: { systemInfo: s }
} = t.getState && t.getState();
var { navBarHeight: o } = (0, e.H)();
var { windowWidth: a } = s;
var h = (0, e.I)(480);
(0, e.p)({
    p: {
        liveInfo: [
            3,
            {},
            function (e) {
                this.s({
                    showLiveWindow: (null == e ? void 0 : e.kttShowId) !== this.existPipModeLive
                });
            }
        ],
        trackInfo: [3, {}]
    },
    existPipModeLive: '',
    lifetimes: {
        created() {
            this.existPipModeLive = '';
            e.J.listen(333, (e) => {
                var { showId: i } = e;
                var { liveInfo: t } = this;
                this.existPipModeLive = i;
                if (null == t ? void 0 : t.kttShowId) {
                    this.s({
                        showLiveWindow: i !== t.kttShowId
                    });
                }
            });
        },
        ready() {
            this.$impr({
                page_el_sn: this.trackInfo.liveWindow
            });
        },
        detached() {
            this.existPipModeLive = '';
        }
    },
    d: {
        showLiveWindow: false,
        showCover: true,
        movableX: a,
        movableY: h,
        navBarHeight: o,
        hideStatus: false
    },
    m: {
        close() {
            this.s({
                showLiveWindow: false
            });
        },
        kL() {
            this.s({
                showCover: false
            });
        },
        kM() {
            this.s({
                showCover: true
            });
        },
        kN() {
            this.s({
                showCover: true
            });
        },
        kO() {
            var { liveInfo: { roomId: t, kttShowId: s, externalSourceId: o } = {} } = this;
            this.$click({
                page_el_sn: this.trackInfo.liveWindow
            });
            (0, e.K)({
                type: 'live_audience',
                tags: {
                    liveAudience: 'liveWindow'
                }
            });
            (0, i.n)({
                url: e.L.liveRoom,
                params: {
                    roomId: t,
                    live_show_id: s,
                    live_extra_id: o,
                    external_source_id: o
                },
                requireParams: ['roomId']
            });
        },
        kP(e) {
            if (e && e.detail) {
                this.mX = e.detail.x;
                this.mY = e.detail.y;
            }
        },
        kQ() {
            if ('ios' === s.platform) {
                this.s({
                    hideStatus: true
                });
            }
        },
        kR(e) {
            var i = {
                hideStatus: false
            };
            if (this.mY >= 0 && this.mX > 0 && e && e.changedTouches && e.changedTouches[0]) {
                var t = e.changedTouches[0];
                var s = t.clientX;
                var o = t.clientY;
                if (s > 0 || o > 0) {
                    i.movableX = this.mX > a / 2 ? a : 0;
                    i.movableY = this.mY;
                }
            }
            this.s(i);
        }
    }
});
</script>
<style>
@charset "UTF-8";
.ao {
    background: transparent;
    bottom: 0;
    left: 0;
    margin: 0 auto;
    pointer-events: none;
    position: fixed;
    right: 0;
    top: none;
    width: 702rpx;
    z-index: 200;
}
.ap,
.aq {
    height: 228rpx;
    width: 128rpx;
}
.aq {
    background: #f7f7f7;
    border-radius: 4rpx;
    box-shadow: 0 6rpx 16rpx 0 rgba(0, 0, 0, 0.2);
    overflow: hidden;
    pointer-events: auto;
    position: relative;
}
.ar {
    height: 60rpx;
    justify-content: flex-end;
    position: absolute;
    right: 0;
    top: 0;
    width: 60rpx;
}
.ar,
.as {
    display: flex;
}
.as {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.34);
    border-radius: 4rpx;
    height: 30rpx;
    justify-content: center;
    width: 30rpx;
}
.as:before {
    color: #fff;
    content: '×';
    font-size: 30rpx;
    line-height: 1;
    position: relative;
    top: -3rpx;
}
.at {
    height: 228rpx;
}
.at,
.au {
    width: 128rpx;
}
.au {
    align-items: center;
    background-color: rgba(255, 103, 34, 0.8);
    bottom: 0;
    display: flex;
    height: 30rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    right: 0;
}
.au .av {
    height: 20rpx;
    margin-right: 4rpx;
    width: 20rpx;
}
.au .aw {
    color: #fff;
    font-size: 20rpx;
    line-height: 1;
}
</style>
