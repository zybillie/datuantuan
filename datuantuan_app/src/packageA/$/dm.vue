<template>
    <view>
        <live-player
            :autoplay="autoplay"
            @enterpictureinpicture="afI"
            @error="error"
            @fullscreenchange="fullScreenChange"
            @leavepictureinpicture="afJ"
            @netstatus="netStatus"
            @renderError="afG"
            @statechange="kI"
            :class="'an ' + (isHorizontalStream ? 'aij' : '') + ' ' + (invite.isInviteSuccess ? 'aim' : '')"
            id="livePlayer"
            :muted="muted"
            :objectFit="objectFit"
            :pictureInPictureMode="pictureInPictureMode"
            :src="playUrl"
            :style="
                'opacity: ' +
                (isStartPlay ? 1 : 0) +
                ';height: ' +
                (isHorizontalStream && height ? height + 'rpx' : '100%') +
                '; margin-top: ' +
                (isHorizontalStream || invite.isInviteSuccess ? NAV_TOP_VALUE + 'px' : 0) +
                ';'
            "
        ></live-player>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var t = require('./g1.js');
var e = require('./la.js');
var i = require('../../c');
var s = new (class {
    constructor() {
        this.eventObjs = {};
    }
    on(t, e, i, s) {
        this.eventObjs[t] || (this.eventObjs[t] = []);
        this.eventObjs[t].push({
            handler: e,
            once: i,
            context: s
        });
        var that = this;
        return () => {
            that.off(t, e);
        };
    }
    once(t, e, i) {
        return this.on(t, e, true, i);
    }
    off(t, e) {
        (t ? [t] : []).forEach((t) => {
            if (e) {
                var i = this.eventObjs[t] || [];
                var s = [];
                i.forEach((t) => {
                    if (t.handler !== e) {
                        s.push(t);
                    }
                });
                this.eventObjs[t] = s;
            } else {
                this.eventObjs[t] = [];
            }
        });
        return this;
    }
    emit(t) {
        for (var e = arguments.length, i = new Array(e > 1 ? e - 1 : 0), s = 1; s < e; s++) {
            i[s - 1] = arguments[s];
        }
        var a = this.eventObjs[t] || [];
        var o = [];
        a.forEach((t) => {
            if (t.once && t.called) {
                o.push(t);
            } else {
                t.called = true;
                try {
                    if (t.handler) {
                        t.handler.apply(t.context, i);
                    }
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                }
            }
        });
        o.forEach((e) => {
            this.off(t, e.handler);
        });
    }
})();
(0, i.p)({
    p: {
        isHorizontal: [2, false],
        videoStyle: [0, ''],
        mode: [0, 'live'],
        autoplay: [2, true],
        muted: [2, false],
        orientation: [0, 'vertical'],
        objectFit: [0, 'fillCrop'],
        backgroundMute: [2, false],
        soundMode: [0, 'speaker'],
        autoPauseIfNavigate: [2, true],
        autoPauseIfOpenNative: [2, true],
        debug: [2, false],
        liveInfo: [3, {}],
        performance: [3, {}],
        playUrlList: [3, {}],
        banPictureModePop: [2, false]
    },
    d: {
        LIVE_STATUS: t.L,
        NAV_TOP_VALUE: 82,
        time: '',
        isStartPlay: false,
        playUrl: '',
        invite: {},
        isHorizontalStream: false,
        height: 0,
        pictureInPictureMode: ''
    },
    observers: {
        playUrlList(t) {
            if (t && t[0]) {
                this.playUrlList
                    ? this.disconnectId
                        ? this.s({
                              playUrl: t[0].playUrl + '&reconnectId=' + this.disconnectId
                          })
                        : this.liveRoomComponent && this.liveRoomComponent.resume()
                    : (this.s({
                          playUrl: t[0].playUrl
                      }),
                      this.kH(t));
            }
        },
        performance(t) {
            if (t) {
                this.pageStartTime = t.pageStartTime;
                this.pageReadyTime = t.pageReadyTime;
            }
        }
    },
    created() {
        this.isInPictureInPictureMode = false;
    },
    attached() {
        this.loadingEvents = [];
        this.playEvents = [];
        this.netStatusList = [];
        this.loadingNum = 0;
        this.totalLeaveTime = 0;
        var t = ['push'];
        this.banPictureModePop || t.push('pop');
        this.s({
            pictureInPictureMode: t
        });
    },
    ready() {
        var t = getCurrentPages();
        this.page = t[t.length - 1] || {};
        var e = i.w.createLivePlayerContext('livePlayer', this);
        this.liveRoomComponent = e;
        this.resumeId = s.on('PAY_SUCCESS', () => {
            if (this.liveRoomComponent) {
                this.liveRoomComponent.resume();
            }
        });
    },
    detached() {
        if (this.pageStartTime) {
            var t = 0;
            t = this.roomLeaveTime ? this.roomLeaveTime - this.pageStartTime : Date.now() - this.pageStartTime;
            if (this.totalLeaveTime) {
                t -= this.totalLeaveTime;
            }
            if (this.page && this.page.commonTracking) {
                this.page.commonTracking('event', 2784515, {
                    sub_op: 'video_end',
                    played_time: t
                });
            }
        }
        if (this.resumeId) {
            this.resumeId();
        }
        this.afH();
        if (this.isInPictureInPictureMode) {
            i.J.cancel(333);
        }
    },
    m: {
        error(t) {
            this.$error({
                e: t,
                msg: 'kttPlayerError',
                data: {
                    uid: (0, e.t)(() => (0, i.e1)()),
                    roomId: (0, e.t)(() => this.liveInfo.roomId)
                }
            });
        },
        afG(t) {
            this.$error({
                e: t,
                msg: 'kttRenderError',
                data: {
                    uid: (0, e.t)(() => (0, i.e1)()),
                    roomId: (0, e.t)(() => this.liveInfo.roomId)
                }
            });
        },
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
            var { detail: e } = t;
            this.kJ(e);
        },
        kJ(t) {
            var { code: e } = t;
            switch ((this.playEvents.push(e), e)) {
                case 2003:
                case 2004:
                    this.isStartPlay ||
                        this.s({
                            isStartPlay: true
                        });
                    this.afH();
                    2003 !== e || this.hasRecordCostTime || (this.hasRecordCostTime = true);
                    i.w
                        .setInnerAudioOption({
                            mixWithOther: false,
                            obeyMuteSwitch: false
                        })
                        .catch(i.e);
                    break;
                case 2007:
                    this.loading(e);
                    break;
                case 2008:
                    this.playStartTime = Date.now();
                    break;
                case 2103:
                    this.loading(e);
                    this.afH();
                    break;
                case 2104:
                case 2105:
                    this.loading(e);
                    this.kK();
                    break;
                case -2301:
                    this.disconnect();
            }
        },
        kK() {
            if ('low' !== this.playMode) {
                if (void 0 === this.slowCount) {
                    this.slowCount = 0;
                }
                this.lastSlowTime && Date.now() - this.lastSlowTime >= 10000 ? (this.slowCount = 0) : (this.slowCount += 1);
                this.lastSlowTime = Date.now();
                if (this.slowCount >= 3) {
                    'high' === this.playMode && this.playUrlList.middle
                        ? (this.s({
                              playUrl: this.playUrlList.middle.playUrl
                          }),
                          (this.playMode = 'middle'))
                        : 'middle' === this.playMode &&
                          this.playUrlList.low &&
                          (this.s({
                              playUrl: this.playUrlList.low.playUrl
                          }),
                          (this.playMode = 'low')),
                        (this.slowCount = 0);
                }
            }
        },
        disconnect() {
            this.disconnectId ? this.disconnectId++ : (this.disconnectId = 1);
        },
        loading(t) {
            if ((!this.pageShowTime || !(Date.now() - this.pageShowTime < 2000 || this.pageShowTime - Date.now() > 2000)) && this.netStatusList.length) {
                var e = t + '|' + this.netStatusList.reduce((t, e) => t + e + '|', '') + Date.now();
                this.loadingEvents.push(e);
                this.loadingNum++;
            }
        },
        afH() {
            if (this.forceEndTimer) {
                clearTimeout(this.forceEndTimer);
                this.forceEndTimer = null;
            }
        },
        netStatus(t) {
            var i = (0, e.t)(() => t.detail.detail.info);
            if (i) {
                var { videoWidth: s, videoHeight: a } = i;
                if (+s > 0 && +a > 0) {
                    var o = +s > +a;
                    if (this.isHorizontalStream !== o) {
                        var h = {
                            isHorizontalStream: o
                        };
                        h.height = o ? parseInt((750 * a) / s) : 0;
                        this.s(h);
                    }
                }
            }
        },
        afI() {
            var { liveInfo: t } = this;
            i.J.trigger(333, {
                showId: null == t ? void 0 : t.showId
            });
            this.isInPictureInPictureMode = true;
        },
        afJ() {
            if (this.isInPictureInPictureMode) {
                i.J.cancel(333);
            }
        }
    },
    pageLifetimes: {
        show() {
            this.pageShowTime = Date.now();
            if (this.pageStartTime && this.roomLeaveTime) {
                this.totalLeaveTime += Date.now() - this.roomLeaveTime;
            }
            if (this.liveRoomComponent) {
                this.liveRoomComponent.resume();
            }
            this.s({
                muted: false
            });
        },
        hide() {
            this.roomLeaveTime = Date.now();
            this.s({
                muted: true
            });
        }
    }
});
</script>
<style>
.an {
    height: 100%;
    position: absolute;
    transition: opacity 0.5s ease-out;
    width: 100%;
    z-index: 1;
}
.aij,
.aim {
    transform: translate(0, 48rpx);
}
.aim {
    height: 620rpx !important;
}
</style>
