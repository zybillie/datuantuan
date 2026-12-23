<template>
    <view>
        <v @touchcancel.native="onSliderEnd" @touchend.native="onSliderEnd" @touchmove.native="onSliderMove" @touchstart.native="onSliderStart">
            <v class="ib5" id="captcha">
                <v class="m4">
                    <image @load="handleImageLoad" class="__image-bg" :src="sliderImgBgClone"></image>
                </v>
                <v :class="'iek ' + (error ? 'fmy' : moving ? 'yw' : 'wn')">
                    <block v-if="!moving && !error">向右拖动滑块填充拼图</block>
                </v>
                <v class="tq">
                    <movable-area class="ieq">
                        <movable-view class="iel" direction="horizontal" style="font-size: 0" :x="sliderX">
                            <v class="ier" id="puzzle">
                                <image
                                    class="aef"
                                    :src="sliderImgItemClone"
                                    :style="'top: ' + imageItemTop + 'px; height: ' + (type === '22' ? '258' : '96.75') + 'rpx;'"
                                    v-if="sliderImgItemClone"
                                ></image>
                            </v>
                            <image class="btn" id="block" :src="'https://promotion.pddpic.com/vgt/' + (error ? 'red' : moving ? 'green' : 'white') + '_slider.png'"></image>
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
var t = require('../../../../../../@babel/runtime/w');
var i = require('../../../../../../c');
var a = e(require('../../n'));
var r = require('../../../../../c');
var s = 0.6201550387596899;
export default {
    components: {
        a
    },
    data() {
        return {
            sliderX: 0,
            imageItemTop: '0',
            moving: false,
            imageLoad_var: false,
            error: false,
            sliderImgItemClone: '',
            sliderImgBgClone: ''
        };
    },
    options: {
        pureDataPattern: /^_/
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
        _sliderImgRealBg: {
            type: String,
            default: ''
        },
        _sliderImgRealItem: {
            type: String,
            default: ''
        },
        _sign: {
            type: String,
            default: ''
        },
        _height: {
            type: String,
            default: ''
        },
        type: {
            type: String,
            default: ''
        },
        rootSelector: {
            type: String,
            default: ''
        }
    },
    watch: {
        _sliderImgRealBg: function () {
            if ([r.by.SliderV2, r.by.SliderV3].includes(+this.type)) {
                this.setData({
                    sliderImgItemClone: ''
                });
            }
        },

        sliderImgItem: {
            handler: function (newVal, oldVal) {
                this.sliderImgItemClone = newVal;
            },

            immediate: true
        },

        sliderImgBg: {
            handler: function (newVal, oldVal) {
                this.sliderImgBgClone = newVal;
            },

            immediate: true
        }
    },
    mounted() {
        // 处理小程序 attached 生命周期
        this.attached();
    },
    methods: {
        attached() {
            this.puzzleDistance = 0;
        },

        handleImageLoad() {
            this._imageLoad ||
                (this.setData({
                    imageLoad_var: true
                }),
                a.default.set({
                    captcha: '.__root>>>.__image-bg',
                    slider: ['block', 'puzzle'],
                    type: +this.type
                }),
                uni
                    .createSelectorQuery()
                    .in(uni)
                    .select('.__root>>>#puzzle')
                    .boundingClientRect((e) => {
                        try {
                            if (e) {
                                this.puzzleDistance = e.left;
                            }
                        } catch (e) {
                            console.log('CatchClause', e);
                            console.log('CatchClause', e);
                            console.error(e);
                        }
                    })
                    .exec());
        },

        onSliderEnd: (0, i._)(function (e) {
            var that = this;
            if ('block' === e.target.id && !that.verifying) {
                that.verifying = true;
                a.default.swallow(e);
                uni.createSelectorQuery()
                    .in(uni)
                    .select('.__root>>>#puzzle')
                    .boundingClientRect(
                        (0, i._)(function (e) {
                            try {
                                var s = (e && e.left) || 0;
                                var l = a.default.getAntiToken();
                                var n = {
                                    verify_code: (0, r.bC)(96.75) / 2 + s - that.puzzleDistance,
                                    captcha_collect: l
                                };
                                if ([r.by.SliderV2, r.by.SliderV3].includes(+that.type)) {
                                    n.captcha_sign = that._sign;
                                }
                                that.$emit('handleVerify', {
                                    detail: {
                                        params: n,
                                        failFn: () => {
                                            that.setData({
                                                error: true,
                                                sliderX: 0,
                                                moving: false
                                            });
                                        }
                                    }
                                });
                            } catch (e) {
                                console.log('CatchClause', e);
                                console.log('CatchClause', e);
                                console.error(e);
                            }
                            return (0, i.f)();
                        })
                    )
                    .exec();
                return (0, i.f)();
            }
        }),

        onSliderMove(e) {
            if ('block' === e.target.id) {
                a.default.swallow(e);
            }
        },

        onSliderStart(e) {
            if ('block' === e.target.id) {
                a.default.swallow(e);
                var { type: t, _height: i } = this;
                if (+t === r.by.SliderV2) {
                    this.setData({
                        sliderImgBgClone: this._sliderImgRealBg,
                        sliderImgItemClone: this._sliderImgRealItem,
                        imageItemTop: (0, r.bC)(i / s - 48.375)
                    });
                    this.postVcMidRender({
                        sign: this._sign
                    });
                } else {
                    if (+t === r.by.SliderV3) {
                        this.postVcMidCip({
                            sign: this._sign
                        });
                    }
                }
                this.setData({
                    moving: true
                });
            } else {
                (0, r.bv)('请滑动下方滑块');
            }
        },

        postVcMidRender(e) {
            var { sign: t } = e;
            this.$emit('postVcMidRender', {
                detail: {
                    sign: t
                }
            });
        },

        postVcMidCip(e) {
            var { sign: i } = e;
            this.$emit('postVcMidCip', {
                detail: {
                    sign: i,
                    callback: (e) => {
                        this.setData(
                            t(
                                t({}, e || {}),
                                {},
                                {
                                    imageItemTop: (0, r.bC)(this._height / s - 48.375)
                                }
                            )
                        );
                    }
                }
            });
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
}
.ib5,
.tq {
    padding: 0 32rpx;
    width: 100%;
}
.tq {
    left: 0;
    position: absolute;
    top: 0;
}
.ieq,
.tq {
    height: 372rpx;
}
.ieq {
    width: 100%;
}
.m4 {
    background-color: #e0e0e0;
    position: relative;
}
.__image-bg,
.m4 {
    height: 258rpx;
    width: 100%;
}
.ier {
    height: 258rpx;
    position: relative;
}
.aef {
    height: 96.75rpx;
    position: absolute;
    width: 100%;
}
.gp {
    left: 486rpx;
    top: 194rpx;
}
.iek {
    border-radius: 8rpx;
    color: #9c9c9c;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 24rpx;
    padding-right: 40rpx;
    position: relative;
    text-align: right;
    width: 100%;
}
.iek.wn {
    background-color: #f7f8f9;
    border: 1px solid rgba(0, 0, 0, 0.05);
}
.iek.yw {
    background-color: rgba(38, 174, 95, 0.1);
    border: 1px solid #26ae5f;
}
.iek.fmy {
    background-color: rgba(208, 2, 27, 0.1);
    border: 1px solid rgba(224, 46, 36, 0.9);
}
.iel {
    height: 372rpx;
    width: 96.75rpx;
}
.btn {
    height: 90rpx;
    margin-top: 24rpx;
    transform: scale(1.3);
    width: 100%;
}
</style>
