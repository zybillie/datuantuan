<template>
    <view>
        <v class="idy">
            <v class="idz" id="gestureImg">
                <image class="__image-bg" :src="gestureImgUrl"></image>
                <canvas
                    disableScroll
                    @touchend="handleTouchEnd"
                    @touchmove="handleTouchMove"
                    @touchstart="handleTouchStart"
                    canvasId="gestureCanvas"
                    class="id0"
                    id="gestureCanvas"
                ></canvas>
            </v>
            <cover-view @tap.stop.prevent="onRefresh" class="gp et7"></cover-view>
            <v class="id1">请沿图中路径绘制</v>
        </v>
    </view>
</template>

<script>
import a from '../../../../../../e/bv/e';
var e = require('../../../../../../@babel/runtime/o').default;
var t = require('../../../../../../c');
var r = e(require('../../n'));
var s = require('../../../../../c');
export default {
    components: {
        a
    },
    data() {
        return {};
    },
    props: {
        gestureImgUrl: {
            type: String,
            default: ''
        },
        rootSelector: {
            type: String,
            default: ''
        }
    },
    mounted() {
        // 处理小程序 ready 生命周期
        this.$nextTick(() => this.ready());
    },
    methods: {
        ready() {
            r.default.set({
                captcha: '.__root>>>#gestureImg',
                slider: ['gestureCanvas'],
                type: s.by.Gesture
            });
            this.paintArr = [];
            this.isMoving = false;
            this.gestureContext = uni.createCanvasContext('gestureCanvas', this);
            this.handleCanvas({
                strokeStyle: '#26AE5F',
                lineCap: 'round',
                lineWidth: 6
            });
            this.getImageRect();
        },

        handleValid() {
            var e = r.default.getAntiToken();
            this.$emit('handleVerify', {
                detail: {
                    params: {
                        captcha_collect: e
                    }
                }
            });
        },

        handleColor(e) {
            this.gestureContext.strokeStyle = e;
        },

        handleCanvas(e) {
            var { strokeStyle: t, lineCap: r, lineWidth: s } = e;
            this.gestureContext.strokeStyle = t;
            this.gestureContext.lineCap = r;
            this.gestureContext.lineWidth = s;
        },

        handleTouchStart(e) {
            r.default.swallow(e);
            var [t = {}] = e.changedTouches;
            var { x: s = 0, y: i = 0 } = t;
            this.isMoving = true;
            this.gestureContext.beginPath();
            this.gestureContext.moveTo(s, i);
            this.startX = s;
            this.startY = i;
            this.paintArr.push({
                x: s,
                y: i
            });
        },

        handleTouchMove(e) {
            r.default.swallow(e);
            if (this.isMoving) {
                var [t = {}] = e.changedTouches;
                var { x: s = 0, y: i = 0 } = t;
                this.gestureContext.lineTo(s, i);
                this.gestureContext.stroke();
                this.draw(s, i);
                this.paintArr.push({
                    x: s,
                    y: i
                });
            }
        },

        handleTouchEnd(e) {
            r.default.swallow(e);
            this.gestureContext.draw(true);
            if (this.isMoving) {
                this.isMoving = false;
                this.handleValid();
            }
        },

        draw(e, t) {
            this.gestureContext.draw(true);
            this.gestureContext.beginPath();
            this.gestureContext.moveTo(e, t);
        },

        getImageRect() {
            var that = this;
            uni.createSelectorQuery()
                .in(uni)
                .select('.__root>>>.__image-bg')
                .boundingClientRect(
                    (0, t._)(function (r) {
                        try {
                            if (r) {
                                that.rectWidth = r.width;
                                that.rectHeight = r.height;
                            }
                        } catch (r) {
                            console.log('CatchClause', r);
                            console.log('CatchClause', r);
                            console.error(r);
                        }
                        return (0, t.f)();
                    })
                )
                .exec();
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
.idy {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 374rpx;
    width: 580rpx;
}
.idy,
.idz {
    position: relative;
}
.idz {
    height: 250rpx;
    width: 500rpx;
}
.__image-bg {
    height: 100%;
    width: 100%;
}
.id0 {
    background-color: initial;
    height: 250rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 500rpx;
    z-index: 10;
}
.id1 {
    color: #151516;
    font-size: 34rpx;
    line-height: 1;
    margin-top: 44rpx;
}
.gp {
    left: 484rpx;
    top: 194rpx;
    z-index: 20;
}
</style>
