<template>
    <view>
        <v class="dd">
            <v class="__image-bg"></v>
            <v class="__cube-static"></v>
            <v
                @touchend.native="onTouchEnd"
                @touchmove.native="onTouchMove"
                @touchstart.native="onTouchStart"
                class="idt"
                :style="'transform: rotateX(' + cubeRotateDeg.x + 'deg) rotateY(' + cubeRotateDeg.y + 'deg)'"
            >
                <v :class="'idu __item-' + index" :data-index="index" v-for="(item, index) in cn3dImgUrls" :key="index">
                    <image @load="parseEventDynamicCode($event, index === 4 ? 'onImgLoaded' : 'none')" class="idw" :src="item"></image>

                    <v class="__flag" v-if="index === 4"></v>

                    <v
                        @tap.native="onTapSegment($event, { cubeIndex: index, segmentIndex })"
                        class="idv"
                        :data-cube-index="index"
                        :data-segment-index="segmentIndex"
                        v-for="(item, segmentIndex) in segmentCount"
                        :key="segmentIndex"
                    ></v>

                    <v class="ly" :style="'left: ' + dotInfo.left + 'px; top: ' + dotInfo.top + 'px'" v-for="(dotInfo, dotIndex) in dotPos[index]" :key="dotIndex">
                        {{ dotInfo.num }}
                    </v>
                </v>
            </v>
            <v @tap.native.stop.prevent="onRefresh" class="gp et7"></v>
        </v>
        <v class="m2">
            请依次点击
            <text class="d4" v-for="(item, index) in cn3dTexts" :key="index">“{{ item }}”</text>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../../../e/bv/e';
var t = require('../../../../../../@babel/runtime/o').default;
var e = require('../../../../../c');
var i = t(require('../../n'));
var a = t(require('../../g/a'));
var r = t(require('../../g/e'));
var l = t(require('../../h/a/a'));
var s = +((110 * Math.sqrt(3)) / 2).toFixed(4);
export default {
    components: {
        a
    },
    data() {
        return {
            segmentCount: new Array(Math.pow(22, 2)).fill(''),

            cubeRotateDeg: {
                x: -10,
                y: -10
            },

            dotPos: {},
            segmentIndex: 0,

            dotInfo: {
                left: '',
                top: '',
                num: ''
            },

            dotIndex: 0
        };
    },
    props: {
        cn3dImgUrls: {
            type: Array,
            default: () => []
        },
        cn3dTexts: {
            type: Array,
            default: () => []
        },
        cn3dTextCnt: {
            type: Number,
            default: 0
        },
        rootSelector: {
            type: String,
            default: ''
        }
    },
    playTimer: null,
    replayTimer: null,
    collectDMelTimer: null,
    moving: false,
    startTouchPos: {},
    center: null,
    dotCount: 0,
    dMel: [],
    pli: [],
    dtl: [],
    created() {
        this.playTimer = null;
        this.replayTimer = null;
        this.collectDMelTimer = null;
        this.startTouchPos = {};
        this.dotCount = 0;
        this.center = null;
        this.moving = false;
        this.dMel = [];
        this.pli = [];
        this.dtl = [];
    },
    mounted() {
        // 处理小程序 ready 生命周期
        this.$nextTick(() => this.ready());
    },
    destroyed() {
        if (this.collectDMelTimer) {
            clearInterval(this.collectDMelTimer);
        }
        this.clearAnimationTimer();
    },
    methods: {
        ready() {
            i.default.setImageClick({
                captcha: '.__root>>>.__image-bg',
                type: e.by.Cn3d
            });
            uni.createSelectorQuery()
                .in(this)
                .select('.__cube-static')
                .boundingClientRect((t) => {
                    var { left: e, top: i } = t || {};
                    this.center = {
                        x: (e || 0) + 55,
                        y: (i || 0) + 55
                    };
                })
                .exec();
            this.play();
        },

        none() {},

        clearAnimationTimer() {
            if (this.replayTimer) {
                clearTimeout(this.replayTimer);
            }
            if (this.playTimer) {
                clearTimeout(this.playTimer);
            }
        },

        play() {
            this.clearAnimationTimer();
            var { y: t } = this.cubeRotateDeg;
            this.setData(
                {
                    'cubeRotateDeg.y': (t - 1) % 360
                },
                () => {
                    this.playTimer = setTimeout(() => {
                        this.play();
                    }, 80);
                }
            );
        },

        onImgLoaded() {
            this.collectDMelTimer = setInterval(() => {
                if (this.center) {
                    var { x: t, y: e } = this.center;
                    uni.createSelectorQuery()
                        .in(this)
                        .select('.__flag')
                        .boundingClientRect((i) => {
                            var { cubeRotateDeg: a } = this;
                            var { left: r, top: l } = i || {};
                            var o = +(r - t).toFixed(2);
                            var h = +(e - l).toFixed(2);
                            var n = Math.sqrt(Math.max(s * s - o * o - h * h, 0));
                            if (a.y) {
                                var c = a.y % 360;
                                if (c < 0) {
                                    c += 360;
                                }
                                if (n && c > 45 && c < 225) {
                                    n *= -1;
                                }
                            }
                            this.dMel.push([o, h, n, Date.now()]);
                            if (this.dMel.length > 200) {
                                this.dMel.shift();
                            }
                        })
                        .exec();
                }
            }, 400);
        },

        onTouchStart(t) {
            i.default.swallow(t);
            var { clientX: e, clientY: a } = t.touches[0] || t.changedTouches[0];
            this.startTouchPos = {
                x: e,
                y: a
            };
            this.clearAnimationTimer();
        },

        onTouchMove: (0, e.bz)(function (t) {
            this.moving = true;
            i.default.swallow(t);
            this.clearAnimationTimer();
            var { cubeRotateDeg: e } = this;
            var { clientX: a, clientY: r } = t.touches[0] || t.changedTouches[0];
            var l = a - this.startTouchPos.x;
            var s = r - this.startTouchPos.y;
            var o = (e.x - s) % 360;
            var h = (e.y + l) % 360;
            this.startTouchPos = {
                x: a,
                y: r
            };
            this.setData({
                cubeRotateDeg: {
                    x: o,
                    y: h
                }
            });
        }, 35),

        onTouchEnd(t) {
            this.moving = false;
            i.default.swallow(t);
            this.clearAnimationTimer();
            this.replayTimer = setTimeout(() => {
                this.play();
            }, 1000);
        },

        onTapSegment: (0, e.bz)(function (t) {
            if (!this.moving) {
                var { dotPos: s, cn3dTextCnt: o } = this;
                var { pageX: h, pageY: n } = t.touches[0] || t.changedTouches[0];
                var { cubeIndex: c, segmentIndex: u } = (0, e.bA)(t);
                var d = (u % 22) * 5;
                var m = 5 * Math.floor(u / 22);
                if (!(d < 0 || m < 0 || d > 110 || m > 110)) {
                    this.dotCount = this.dotCount + 1;
                    var p = {
                        top: m - 10,
                        left: d - 10,
                        num: this.dotCount,
                        index: c
                    };
                    s[c] = [...(s[c] || []), p];
                    this.setData({
                        dotPos: s
                    });
                    var y;
                    var { x: g, y: T } = this.center;
                    var f = +(h - g).toFixed(2);
                    var v = +(T - n).toFixed(2);
                    this.dtl.push([f, v, 0, Date.now()]);
                    this.pli.push([c + 1, d, m]);
                    if (this.pli.length >= o) {
                        var { cubeRotateDeg: x } = this;
                        try {
                            var b = {
                                dMel: this.dMel,
                                pli: this.pli,
                                dtl: this.dtl,
                                rl: [x.x, x.y, 0]
                            };
                            var M = (function (t) {
                                return a.default
                                    .encrypt(t, r.default.parse(e.bw), {
                                        iv: r.default.parse(e.bx)
                                    })
                                    .toString();
                            })(
                                ((y = JSON.stringify(b)),
                                l.default.gzip(y, {
                                    to: 'string'
                                }))
                            );
                            setTimeout(() => {
                                this.$emit('handleVerify', {
                                    detail: {
                                        params: {
                                            verify_code: M,
                                            captcha_collect: i.default.getAntiToken()
                                        }
                                    }
                                });
                            }, 200);
                        } catch (t) {
                            console.log('CatchClause', t);
                            console.log('CatchClause', t);
                            this.$emit('refresh');
                        }
                    }
                }
            }
        }, 300),

        onRefresh() {
            this.$emit('refresh');
        }
    }
};
</script>
<style>
.et7 {
    background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAMAAADW3miqAAAAYFBMVEUAAAAAAAAAAAAAAAAAAAD4+PgzMzMUFBS5ubkAAAAAAAAAAAAAAAAAAAAAAAD19fXX19fT09NgYGBGRkbm5uaenp4AAADOzs5YWFiMjIxOTk76+vrr6+vc3NywsLD///8z1qvZAAAAH3RSTlOZAHI0CvqmnteSg3dhVyT45uS0rO/LgeGxw6778unTXpKNaAAAARZJREFUOMuVlNnSgyAMhSOLoEXAot3+Je//lh06A0EHhum5IvoJx5AEhkKCGzZP08wMF+XzAuIMCjFegewFTrrYM7RARcsBEgyqYoIgcYOGbiJDDJpiCUp+VKj7ipBN8VOOFcp+oPzvd/Qv/efkpq9lJiLEU6R+MMsXe/IByPU1vtUvpcIu0T0K7yBy8B+hXxWX44qO9hLA83rFqGcKPJ0HBqoaJWb3BlqJ3FFnUzA3oIBbWs4w5SzdD5BCmZYTQRJVC6LjNgyt48i4xr1p3FDC5dhKASXT40rQMZmCPna4jgC1aynK8uFQ7qF2wQMvjPhqqaSiy+71Js9FR+Xbls2N0NbyTUv1m7Pf5v2B0R893w6x/jh8Awr1EDvno86vAAAAAElFTkSuQmCC)
        no-repeat;
    background-size: 100%auto;
    height: 46rpx;
    position: absolute;
    width: 46rpx;
}
.dd {
    align-items: center;
    background-color: #f8f8f8;
    display: flex;
    height: 300rpx;
    justify-content: center;
    margin: 0 auto;
    position: relative;
    user-select: none;
    width: 500rpx;
}
.__cube-static {
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
}
.__cube-static,
.idt {
    height: 110px;
    width: 110px;
}
.idt {
    transform-origin: 50% 50%;
    transform-style: preserve-3d;
}
.idu {
    display: flex;
    flex-wrap: wrap;
    height: 110px;
    position: absolute;
    user-select: none;
    width: 110px;
}
.gp {
    left: 445rpx;
    top: 244rpx;
}
.idv {
    height: 5px;
    width: 5px;
    z-index: 1;
}
.__item-0 {
    transform: rotateX(90deg) translateZ(55px);
}
.__item-1 {
    transform: rotateY(90deg) translateZ(55px);
}
.__item-2 {
    transform: rotateX(-90deg) translateZ(55px);
}
.__item-3 {
    transform: rotateY(-90deg) translateZ(55px);
}
.__item-4 {
    transform: translateZ(55px);
}
.__item-5 {
    transform: rotateY(180deg) translateZ(55px);
}
.idw {
    border: 1px solid #000;
    height: 110px;
    left: 0;
    opacity: 0.8;
    width: 110px;
}
.__flag,
.idw {
    position: absolute;
    top: 0;
}
.__flag {
    right: 0;
}
.m2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    padding: 32rpx 0;
    text-align: center;
}
.m2 .d4 {
    color: #e02e24;
}
.__image-bg {
    height: 110px;
    left: 0;
    top: 0;
    width: 110px;
    z-index: -1;
}
.__image-bg,
.ly {
    position: absolute;
}
.ly {
    background: #e02e24;
    border: 1px solid #fff;
    border-radius: 50%;
    color: #fff;
    font-size: 28rpx;
    font-weight: 700;
    height: 20px;
    text-align: center;
    width: 20px;
}
</style>
