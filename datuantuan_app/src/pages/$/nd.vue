<template>
    <view>
        <v @tap.native="mg" class="hc1" v-if="isRecording">
            <v class="hc3">
                <v class="b8e">{{ leftSec }}</v>
                <v class="c3d">录音中</v>
            </v>
            <v class="d3b">点击结束录制</v>
        </v>
        <v class="hc4" v-else-if="value && value.tempFilePath">
            <v @tap.native="parseEventDynamicCode($event, isPlaying ? 'ml' : 'mk')" class="hc5">
                <v :class="'hc6 ' + (isPlaying ? 'b32' : '')"></v>
                {{ value.durationSec }}″
            </v>
            <v @tap.native="mh" class="hc7">
                <v class="hc8"></v>
                删除重新录制
            </v>
        </v>
        <v @tap.native="mf" class="hc2" v-else>
            <v class="hc3">
                <v class="b8g"></v>
            </v>
            <v class="d3b">点击开始录制</v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var r = require('../../@babel/runtime/y');
var t = require('../../c');
require('../../n/bh/a');
var i = ['url'];
var n = (0, t._)(function (n) {
    var a = false;
    return (0, t.n)(
        (0, t.o)(
            function () {
                var o = getApp().globalData.$antiSdk;
                return (0, t.f)(
                    (0, t.bP)('activity-audio', n, {
                        anti_content: o.messageDepacketize && o.messageDepacketize()
                    }),
                    function (n) {
                        var o = n || {};
                        var { url: s } = o;
                        var d = r(o, i);
                        return (0, t.f)((0, t.bQ)(s), function (r) {
                            if (r) {
                                var i = e(
                                    e({}, d),
                                    {},
                                    {
                                        url: r
                                    }
                                );
                                a = true;
                                return i;
                            }
                            (0, t.az)({
                                name: 'upload_video_error',
                                data: {
                                    url: s
                                },
                                errorCode: 17730002,
                                module: t.aD.UPLOAD
                            });
                        });
                    }
                );
            },
            function (e) {
                (0, t.az)({
                    name: 'upload_video_error',
                    error: e,
                    errorCode: 17730002,
                    module: t.aD.UPLOAD
                });
            }
        ),
        function (e) {
            return a ? e : {};
        }
    );
});
(0, t.p)({
    p: {
        value: [3, {}]
    },
    d: {
        isRecording: false,
        leftSec: 0,
        isPlaying: false
    },
    lifetimes: {
        detached() {
            var e;
            this.isDetached = true;
            if (this.timer) {
                clearInterval(this.timer);
            }
            this.stopRecord();
            null === (e = this.innerAudioContext) || void 0 === e || e.destroy();
        }
    },
    recorderManager: null,
    innerAudioContext: null,
    timer: 0,
    maxEndTime: 0,
    isDetached: false,
    pageLifetimes: {},
    m: {
        mf: (0, t._)(function () {
            var that = this;
            if (!that.isRecording) {
                if (that.timer) {
                    clearInterval(that.timer);
                }
                return (0, t.f)((0, t.bT)('scope.record'), function () {
                    that.mn({
                        duration: 60000
                    });
                });
            }
        }),
        mg() {
            if (this.timer) {
                clearInterval(this.timer);
            }
            this.stopRecord();
        },
        mh() {
            this.ml();
            this.t('change', {
                value: null
            });
        },
        mi() {
            this.s({
                isRecording: true,
                leftSec: 59
            });
            this.maxEndTime = Date.now() + 60000;
            this.timer = setInterval(() => {
                var e = Math.floor((this.maxEndTime - Date.now()) / 1000);
                this.s({
                    leftSec: e
                });
                if (e <= 0) {
                    this.mg();
                }
            }, 200);
        },
        mj: (0, t._)(function (e) {
            var that = this;
            if (that.timer) {
                clearInterval(that.timer);
            }
            if (!that.isDetached) {
                var { tempFilePath: i, duration: a } = e || {};
                return (0, t.d)(
                    function () {
                        if (i) {
                            that.$showLoading({
                                title: '上传中'
                            });
                            return (0, t.f)(n(i), function (e) {
                                that.$hideLoading();
                                e && e.url
                                    ? that.t('change', {
                                          value: {
                                              duration: a,
                                              tempFilePath: i,
                                              durationSec: Math.ceil(a / 1000),
                                              url: e.url
                                          }
                                      })
                                    : that.$showToast({
                                          title: '上传失败，请重试'
                                      });
                            });
                        }
                        that.$showToast({
                            title: '录音失败，请重试'
                        });
                    },
                    function () {
                        that.s({
                            isRecording: false,
                            leftSec: 0
                        });
                    }
                );
            }
        }),
        mk() {
            var { value: e, isPlaying: r } = this;
            if (e && e.tempFilePath && !r) {
                this.s({
                    isPlaying: true
                });
                this.innerAudioContext = uni.createInnerAudioContext();
                this.innerAudioContext.onError((e) => {
                    (0, t.aJ)({
                        e: e,
                        msg: 'innerAudioContext onError',
                        extTags: {
                            module: t.aD.MEDIA
                        }
                    });
                    this.mm();
                });
                this.innerAudioContext.onStop(() => {
                    this.mm();
                });
                this.innerAudioContext.onEnded(() => {
                    this.mm();
                });
                this.innerAudioContext.src = e.tempFilePath;
                this.innerAudioContext.play();
            }
        },
        ml() {
            var e;
            null === (e = this.innerAudioContext) || void 0 === e || e.stop();
        },
        mm() {
            this.s({
                isPlaying: false
            });
        },
        stopRecord() {
            if (this.recorderManager) {
                this.recorderManager.stop();
            }
        },
        mn(e) {
            var { duration: r } = e;
            this.recorderManager || (this.recorderManager = t.w.getRecorderManager());
            this.recorderManager.onStart(() => {
                this.mi();
            });
            this.recorderManager.onStop((e) => {
                this.mj(e);
            });
            this.recorderManager.onPause(() => {
                this.stopRecord();
                (0, t.aJ)({
                    msg: 'recorderManager onPause',
                    extTags: {
                        module: t.aD.MEDIA
                    }
                });
            });
            this.recorderManager.onError((e) => {
                this.mj();
                (0, t.aJ)({
                    msg: 'recorderManager onError',
                    e: e,
                    extTags: {
                        module: t.aD.MEDIA
                    }
                });
                if ((0, t.bR)(e)) {
                    this.recorderManager = null;
                    (0, t.bS)('scope.record');
                }
            });
            this.recorderManager.start({
                duration: r,
                format: 'mp3'
            });
        }
    }
});
</script>
<style>
@charset "UTF-8";
.hc1,
.hc2 {
    width: 168rpx;
}
.hc1 .hc3,
.hc2 .hc3 {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    height: 120rpx;
    justify-content: center;
    margin: 0 auto 16rpx;
    width: 120rpx;
}
.hc1 .hc3 .b8g,
.hc2 .hc3 .b8g {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9319.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 50rpx;
    width: 36rpx;
}
.hc1 .hc3 .b8e,
.hc2 .hc3 .b8e {
    color: #fff;
    font-family: ktt-number;
    font-size: 32rpx;
    line-height: 36rpx;
    position: relative;
}
.hc1 .hc3 .b8e:after,
.hc2 .hc3 .b8e:after {
    content: '″';
    position: absolute;
    right: 0;
    transform: translateX(100%);
}
.hc1 .hc3 .c3d,
.hc2 .hc3 .c3d {
    color: #fff;
    font-size: 20rpx;
    line-height: 28rpx;
}
.hc1 .d3b,
.hc2 .d3b {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 42rpx;
    text-align: center;
}
.hc4 {
    align-items: stretch;
    display: flex;
    width: 100%;
}
.hc4 .hc5 {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.05);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    height: 72rpx;
    padding-left: 16rpx;
    width: 220rpx;
}
.hc4 .hc5 .hc6 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f045.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-right: 4rpx;
    width: 40rpx;
}
.hc4 .hc5 .hc6.b32 {
    animation: play 1s step-end infinite;
}
.hc4 .hc7 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 72rpx;
    padding: 0 12rpx;
}
.hc4 .hc7 .hc8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3920.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-right: 4rpx;
    width: 32rpx;
}
@keyframes play {
    0% {
        background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f045.png.slim.png');
    }
    33.3% {
        background-image: url('https://promotion.pddpic.com/promo/ktt/wx/589b.png.slim.png');
    }
    66.6% {
        background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fcb5.png.slim.png');
    }
    100% {
        background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f045.png.slim.png');
    }
}
</style>
