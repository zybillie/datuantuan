<template>
    <view>
        <live-player
            :autoplay="autoplay"
            @statechange="kI"
            class="an"
            id="livePlayer"
            :muted="muted"
            :objectFit="objectFit"
            :src="playUrl"
            :style="'opacity: ' + (isStartPlay ? 1 : 0) + ';'"
        ></live-player>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    p: {
        isHorizontal: [2, false],
        videoStyle: [0, ''],
        mode: [0, 'live'],
        autoplay: [2, true],
        muted: [2, true],
        orientation: [0, 'vertical'],
        objectFit: [0, 'fillCrop'],
        backgroundMute: [2, false],
        soundMode: [0, 'speaker'],
        autoPauseIfNavigate: [2, true],
        autoPauseIfOpenNative: [2, true],
        debug: [2, false],
        liveInfo: [3, {}],
        playUrlList: [
            3,
            {},
            function (t) {
                if (t && t[0]) {
                    if (this.playUrlList) {
                        this.disconnectId
                            ? this.s({
                                  playUrl: t[0].playUrl + '&reconnectId=' + this.disconnectId
                              })
                            : this.liveRoomComponent && this.liveRoomComponent.resume();
                    } else {
                        this.s({
                            playUrl: t[0].playUrl
                        }),
                            this.kH(t);
                    }
                }
            }
        ]
    },
    liveRoomComponent: null,
    playMode: '',
    playUrlList: null,
    hasRecordCostTime: false,
    slowCount: 0,
    lastSlowTime: 0,
    disconnectId: 0,
    d: {
        LIVE_STATUS: {
            NETWORKDOWN: -1,
            PLAYING: 1,
            END: 2
        },
        NAV_TOP_VALUE: 82,
        isStartPlay: false,
        playUrl: '',
        height: 0
    },
    lifetimes: {
        created() {
            this.liveRoomComponent = null;
            this.playMode = '';
            this.playUrlList = null;
            this.hasRecordCostTime = false;
            this.slowCount = 0;
            this.lastSlowTime = 0;
            this.disconnectId = 0;
        },
        detached() {
            if (this.liveRoomComponent) {
                this.liveRoomComponent.stop();
            }
        },
        ready() {
            var i = t.w.createLivePlayerContext('livePlayer', this);
            this.liveRoomComponent = i;
        }
    },
    pageLifetimes: {
        show() {
            if (this.liveRoomComponent) {
                this.liveRoomComponent.resume();
            }
        },
        hide() {
            if (this.liveRoomComponent) {
                this.liveRoomComponent.pause();
            }
        }
    },
    m: {
        kH(t) {
            if (t) {
                this.playMode = 'high';
                this.playUrlList = {
                    high: t[0],
                    low: t[1],
                    middle: t[2]
                };
            }
        },
        kI(t) {
            var { detail: i } = t;
            this.kJ(i);
        },
        kJ(t) {
            var { code: i } = t;
            switch (
                (console.log('======play code======', i),
                this.$infoByBatch({
                    msg: 'live window play event',
                    data: t
                }),
                i)
            ) {
                case 2003:
                case 2004:
                    this.isStartPlay ||
                        this.s({
                            isStartPlay: true
                        });
                    this.t('onPlay');
                    2003 !== i || this.hasRecordCostTime || (this.hasRecordCostTime = true);
                    uni.setInnerAudioOption({
                        mixWithOther: false
                    });
                    break;
                case 2006:
                    this.t('onPlayend');
                    break;
                case 2103:
                    this.disconnect();
                    break;
                case 2104:
                case 2105:
                    this.kK();
                    break;
                case 2101:
                    this.t('onvideoDecodeFail');
                    break;
                case -2302:
                case -2301:
                    this.t('onPlayend');
            }
        },
        kK() {
            var t;
            var i;
            var o;
            var e;
            if ('low' !== this.playMode) {
                if (void 0 === this.slowCount) {
                    this.slowCount = 0;
                }
                this.lastSlowTime && Date.now() - this.lastSlowTime >= 10000 ? (this.slowCount = 0) : (this.slowCount += 1);
                this.lastSlowTime = Date.now();
                if (this.slowCount >= 3) {
                    'high' === this.playMode && (null === (t = this.playUrlList) || void 0 === t ? void 0 : t.middle)
                        ? (this.s({
                              playUrl: null === (i = this.playUrlList.middle) || void 0 === i ? void 0 : i.playUrl
                          }),
                          (this.playMode = 'middle'))
                        : 'middle' === this.playMode &&
                          (null === (o = this.playUrlList) || void 0 === o ? void 0 : o.low) &&
                          (this.s({
                              playUrl: null === (e = this.playUrlList.low) || void 0 === e ? void 0 : e.playUrl
                          }),
                          (this.playMode = 'low')),
                        (this.slowCount = 0);
                }
            }
        },
        disconnect() {
            this.disconnectId ? this.disconnectId++ : (this.disconnectId = 1);
            if (this.disconnectId >= 3) {
                this.t('onPlayend');
            }
        }
    }
});
</script>
<style>
.an {
    height: 100%;
    width: 100%;
}
</style>
