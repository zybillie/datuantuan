<template>
    <view>
        <v @touchcancel.native="onSliderEnd" @touchend.native="onSliderEnd" @touchmove.native="onSliderMove" @touchstart.native="onSliderStart">
            <v class="ib5">
                <v class="m4">
                    <image @load="handleImageLoad" class="__image-bg" :src="sliderImgBg"></image>
                    <div class="iej">
                        <image class="aef" :src="sliderImgItem" :style="'transform: rotateZ(' + rotateDeg + 'deg)'"></image>
                    </div>
                </v>
                <v class="iek">
                    <block v-if="!moving && !error">拖动圆形滑块完成旋转拼图</block>
                    <v class="iem" v-if="!moving && !error"></v>
                    <v :class="'ien ' + (error ? 'fmy' : '')" :style="'width: ' + slideBgWidth + 'px'" v-if="moving || error"></v>
                </v>
                <v class="tq">
                    <movable-area class="__wrapper-size">
                        <movable-view class="iel" direction="horizontal" style="font-size: 0" x="0">
                            <image class="btn" id="rotate_slider_block" :src="'https://promotion.pddpic.com/vgt/rotate_' + (error ? 'red' : 'green') + '.png'"></image>
                        </movable-view>
                    </movable-area>
                </v>
                <v @tap.native.stop.prevent="onRefresh" class="gp et7"></v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../../../e/bv/e';
var e = require('../../../../../../@babel/runtime/o').default;
var t = require('../../../../../../c');
var r = e(require('../../n'));
var a = require('../../../../../c');
export default {
    components: {
        a
    },
    data() {
        return {
            startX: 0,
            sliderWidth: 0,
            moving: false,
            error: false,
            rotateDeg: 0,
            slideBgWidth: 35
        };
    },
    props: {
        sliderImgBg: {
            type: String,
            default: ''
        },
        sliderImgItem: {
            type: String,
            default: ''
        },
        rootSelector: {
            type: String,
            default: ''
        }
    },
    _imageLoad: false,
    methods: {
        handleImageLoad() {
            this._imageLoad ||
                ((this._imageLoad = true),
                r.default.set({
                    captcha: '.__root>>>.__image-bg',
                    slider: ['rotate_slider_block'],
                    type: a.by.SliderV3
                }));
        },
        onSliderEnd: (0, t._)(function (e) {
            var that = this;
            if ('rotate_slider_block' === e.target.id && that.moving && !that.verifying) {
                that.verifying = true;
                r.default.swallow(e);
                var i = +that.rotateDeg > 358 ? '验证失败，请拖动滑块至正确位置' : '';
                try {
                    var o = r.default.getAntiToken();
                    that.$emit('handleVerify', {
                        detail: {
                            params: {
                                verify_code: that.rotateDeg,
                                captcha_collect: o
                            },
                            failFn: () => {
                                that.setData({
                                    error: true,
                                    moving: false
                                });
                            },
                            errorTip: i
                        }
                    });
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                    console.error(e);
                }
                return (0, t.f)();
            }
        }),
        onSliderMove(e) {
            if ('rotate_slider_block' === e.target.id) {
                r.default.swallow(e);
                uni.createSelectorQuery()
                    .in(uni)
                    .select('.__root>>>#rotate_slider_block')
                    .boundingClientRect((e) => {
                        var t = (e && e.left) || 0;
                        var { startX: r, sliderWidth: a } = this;
                        var i = Math.max(t - r, 0);
                        var o = a - 70;
                        var l = Math.min(i, o);
                        var d = Math.pow(10, 2);
                        var s = Math.round(+((l / o) * 360 + 'e2')) / d;
                        this.setData({
                            rotateDeg: s,
                            slideBgWidth: l + 35
                        });
                    })
                    .exec();
            }
        },
        onSliderStart(e) {
            if ('rotate_slider_block' === e.target.id && !this.moving) {
                r.default.swallow(e);
                var t = uni.createSelectorQuery();
                t.select('.__root>>>#rotate_slider_block').boundingClientRect();
                t.select('.__root>>>.__wrapper-size').boundingClientRect();
                t.exec((e) => {
                    var [t, r] = e || [];
                    if (t && r) {
                        this.setData({
                            sliderWidth: r.width,
                            startX: t.left
                        });
                    }
                });
                this.setData({
                    moving: true
                });
            }
        },
        onRefresh() {
            this.$emit('refresh');
        }
    },
    created: function () {}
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
.ib5 {
    margin-bottom: 40rpx;
    padding: 0 32rpx;
    width: 100%;
}
.tq {
    left: 0;
    padding: 0 12rpx;
    position: absolute;
    top: 0;
}
.__wrapper-size,
.tq {
    height: 372rpx;
    width: 100%;
}
.m4 {
    background-color: #e0e0e0;
    border-radius: 8rpx;
    overflow: hidden;
    position: relative;
}
.__image-bg,
.m4 {
    height: 258rpx;
    width: 100%;
}
.iej {
    height: 188rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 188rpx;
}
.aef {
    height: 100%;
    width: 100%;
}
.gp {
    left: 486rpx;
    top: 194rpx;
}
.iek {
    background-color: #f7f8f9;
    border: 1px solid rgba(0, 0, 0, 0.05);
    border-radius: 46rpx;
    color: #58595b;
    font-size: 30rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 24rpx;
    padding-right: 40rpx;
    position: relative;
    text-align: right;
    width: 100%;
}
.iel {
    height: 372rpx;
    width: 140rpx;
}
.btn {
    bottom: -28rpx;
    height: 140rpx;
    width: 100%;
}
.btn,
.iem {
    position: absolute;
}
.iem {
    animation: riskRotateSliderAni 1.5s ease 0.4s infinite;
    background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABWBAMAAAD27E+nAAAAMFBMVEUGrAAgsQIitAwesw8ftQ4itREjtBIktRIjtREjtRAitA8jtREitQ8jtREktRAjtRJZ+0wtAAAAEHRSTlMBBxYMERsnNzMvICsjOz9DfIkOoAAAAhVJREFUWMOl2DFOAkEUBmC4wRAvgMYDbAIHWIkHICQ2HoBGChOIG6MFlVBSSrQysSFWFjQ0VFQ0QkFMXII9LAESIBB4voFdk5UV4/tf/+dn+YqZeSGecIQnxhM/5TniOeOpVCovzWYznU5f1GoP1czTSShoIjp9wFkdTnjh8024sQ2Xy+X74uNhQFhFdNhL63DqO5x2m3W4WHxVO+FwWGfdn33s/9kNznrNxULhzghujv1oft6EM75my7ox9zUn9jVblnVt/NG8+81lt5nnVgU2x/3fzLOV8oftnD/sOfu/2efs/mE6bNf/4exv7tj2uxI5b5u7WZmzbuYxZc7czNUtoXOHs45jCp252XHaQmdu7joDJXXmZicvddYf3Rc7c3gYlTpzmD7Fztw8lTs7RIbYeTikvNSZ0zSWOxPN5c5DIlPuTFSSOxON5M5EC8CZZoAzkZI7EyXFzjwlwJl6gDNNAGcaA860AJxpiTjPEOcV4rxGnNeIMyHOhDgT4rxGnFeI8wxxXiLOC8R5jDhPEOce4lxCnJOIswKcZ8D5zMyA8wg5n0vI+WwC5/McuYeNkXvYJXIPM4B72BS5b78h9+0ocN/uc07snAfeVQMFvKvaHBM7mxyTOreA97NtAu/nrE6JnN1nv9S5rkNC5xywJ/lQ4j2Jt96ROHuLJZHzlSHfh3nLNIGzu8bbbY785uxSVTOp3QXiFzWUEaEvh6MKAAAAAElFTkSuQmCC)
        no-repeat;
    background-size: contain;
    height: 86rpx;
    left: 0;
    opacity: 0;
    top: 0;
    width: 120rpx;
}
@keyframes riskRotateSliderAni {
    0% {
        opacity: 0;
        transform: translateX(0);
    }
    10%,
    60% {
        opacity: 1;
    }
    100% {
        opacity: 0;
        transform: translateX(380rpx);
    }
}
.ien {
    background: rgba(38, 174, 95, 0.1);
    border: 2rpx solid #26ae5f;
    border-radius: 46rpx;
    border-right: 0;
    height: 90rpx;
    left: 0;
    position: absolute;
    top: 0;
}
.ien.fmy {
    background: rgba(208, 2, 27, 0.1);
    border: 1px solid #e02e24;
    border-right: 0;
}
</style>
