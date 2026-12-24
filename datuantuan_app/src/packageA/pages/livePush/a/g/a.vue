<template>
    <view>
        <live-pusher
            autopush
            zoom
            :beauty="pusherConfig.config.beauty"
            @error="onError"
            @netstatus="wg"
            @statechange="wh"
            class="ias"
            :devicePosition="pusherConfig.config.devicePosition"
            :enableMic="pusherConfig.config.enableMic"
            :filter="pusherConfig.config.filter"
            maxBitrate="2000"
            :mirror="pusherConfig.config.mirror"
            :mode="'FHD'"
            :muted="!pusherConfig.config.enableMic"
            :pictureInPictureMode="pictureInPictureMode"
            :pushUrl="start.url"
            :remoteMirror="pusherConfig.config.mirror"
            :url="start.url"
            videoHeight="1280"
            videoWidth="720"
            :whiteness="pusherConfig.config.whiteness"
        ></live-pusher>
        <v class="iat" :style="'top: ' + bottom + ';'" v-if="realLiving">
            <v class="d1">{{ item.refundStartTime }}</v>
            <v class="_w"></v>
            <g externalClass="iav" :src="imgUtil.getCDNImgURL('wx/db41')"></g>
            <v class="iau">网络:{{ netStatus }}</v>
        </v>
    </view>
</template>

<script>
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
var t = require('../../../../../c');
var e = require('../../../../c');
require('../../../../../n/bh/a');
var r = null;
var s = '-';
(0, t.p)({
    p: {
        start: [3, {}],
        pusherConfig: [3, e.D],
        realLiving: [2, false],
        beginTime: [1, 0],
        pushedFlag: [2, false]
    },
    d: {
        netStatus: '-',
        speed: '',
        bottom: '-200rpx',
        right: '12rpx',
        time: '00:00:00',
        pictureInPictureMode: ''
    },
    observers: {
        realLiving: function (t) {
            if (t && this.start.startTime) {
                clearInterval(r);
                r = setInterval(() => {
                    var t = new Date().getTime() - this.start.startTime;
                    var e = parseInt((t % 86400000) / 3600000);
                    var r = parseInt((t % 3600000) / 60000);
                    var s = parseInt((t % 60000) / 1000);
                    e = e < 10 ? '0' + e : e;
                    r = r < 10 ? '0' + r : r;
                    s = s < 10 ? '0' + s : s;
                    this.s({
                        time: e + ':' + r + ':' + s
                    });
                }, 1000);
            }
        }
    },
    lifetimes: {
        attached() {
            if ((0, t.b9)('2.25.0')) {
                this.s({
                    pictureInPictureMode: ['push', 'pop']
                });
            }
        },
        detached() {
            clearInterval(r);
        }
    },
    ready() {
        var { bottom: e, right: r } = (() => {
            var { height: e = 32, top: r = 26 } = (0, t.dE)();
            return {
                height: e,
                top: r,
                bottom: e + r,
                right: 24
            };
        })();
        this.s({
            bottom: e > 0 ? e + 'px' : '100rpx',
            right: r > 0 ? 'calc(100vw - ' + r + 'px)' : '12rpx'
        });
    },
    m: {
        wg(t) {
            var { detail: e } = t;
            var { netSpeed: r } = e.info;
            r > 750
                ? '优' !== this.netStatus &&
                  (this.s({
                      netStatus: '优'
                  }),
                  '优' !== s && (this.wi(r), (s = '优')))
                : r > 400
                ? '良' !== this.netStatus &&
                  (this.s({
                      netStatus: '良'
                  }),
                  '良' !== s && (this.wi(r), (s = '良')))
                : r > 0
                ? '差' !== this.netStatus &&
                  (this.s({
                      netStatus: '差'
                  }),
                  '差' !== s && (this.wi(r), (s = '差')))
                : '-' !== this.netStatus &&
                  (this.s({
                      netStatus: '-'
                  }),
                  '-' !== s && (this.wi(r), (s = '-')));
            this.s({
                speed: r
            });
        },
        wh: (0, t._)(function (r) {
            var { detail: s } = r;
            var that = this;
            return (0, t.d)(
                function () {
                    if (s && 1002 === s.code && !that.pushedFlag) {
                        return (0, t.G)(
                            (0, t.o)(
                                function () {
                                    return (0, t.f)(
                                        (0, e.s)({
                                            showId: (that.start || {}).showId
                                        }),
                                        function () {
                                            that.t('pushed');
                                        }
                                    );
                                },
                                function () {
                                    that.t('alertback');
                                }
                            )
                        );
                    }
                },
                function () {
                    if (s && s.code) {
                        that.$infoByBatch({
                            msg: 'ktt_live_push',
                            data: {
                                operate: 'pusher_event',
                                pusher_code: s.code,
                                showId: (that.start || {}).showId
                            }
                        });
                    }
                }
            );
        }),
        wi(t) {
            this.$infoByBatch({
                msg: 'ktt_live_push',
                data: {
                    operate: 'net_change',
                    netSpeed: t,
                    showId: (this.start || {}).showId
                }
            });
        },
        onError(e) {
            var r = (0, t.k)(e, 'detail.detail.errCode');
            if (r) {
                this.$error({
                    e: e,
                    msg: 'ktt_live_push',
                    data: {
                        operate: 'push_error',
                        errorCode: r,
                        showId: (this.start || {}).showId
                    }
                });
            }
            (10001 !== r && 10002 !== r) ||
                (0, t.h)({
                    title: '请打开摄像头与麦克风权限',
                    icon: 'none',
                    image: '',
                    duration: 3000
                });
        }
    }
});
</script>
<style>
.ias {
    bottom: 0;
    height: 100%;
    left: 0;
    right: 0;
    top: 0;
    width: 100%;
}
.ias,
.iat {
    position: absolute;
}
.iat {
    background-color: rgba(0, 0, 0, 0.24);
    border-radius: 24rpx;
    color: #fff;
    font-size: 22rpx;
    font-weight: 600;
    height: 48rpx;
    left: 24rpx;
    line-height: 48rpx;
    margin-top: 32rpx;
    text-align: center;
    width: 230rpx;
}
.d1,
.iau {
    color: #fff;
    display: inline-block;
}
.d1 {
    font-size: 22rpx;
    width: 92rpx;
}
._w {
    background-color: hsla(0, 0%, 100%, 0.5);
    display: inline-block;
    margin-left: 6rpx;
    margin-right: 8rpx;
    width: 2rpx;
}
._w,
.iav {
    height: 16rpx;
}
.iav {
    margin-right: 4rpx;
    width: 20rpx;
}
.iau {
    font-size: 20rpx;
}
</style>
