<template>
    <view>
        <v class="dd">
            <image class="__image-bg" :src="jigsawImgUrl"></image>
            <movable-area class="movable-area">
                <movable-view
                    :animation="false"
                    @touchend="onItemTouchEnd"
                    @touchmove="onItemTouchMove"
                    @touchstart="onItemTouchStart"
                    :class="'eds ' + (index === currentIndex ? 'h7' : '') + ' ' + (index === currentIndex && moving ? 'id2' : '')"
                    :data-index="index"
                    direction="all"
                    :style="'height: ' + itemHeight + 'rpx; width: ' + itemWidth + 'rpx'"
                    :x="(index === currentIndex && !moving ? currentItemStyle.left : itemStyles[index].left) + 'rpx'"
                    :y="(index === currentIndex && !moving ? currentItemStyle.top : itemStyles[index].top) + 'rpx'"
                    v-for="(item, index) in jigsawCnt"
                    :key="index"
                >
                    <image class="id3" :src="jigsawImgUrl" :style="'left: -' + itemStyles[index].left + 'rpx; top: -' + itemStyles[index].top + 'rpx'"></image>
                </movable-view>
            </movable-area>
            <v class="id4" :style="'height: ' + itemHeight + 'rpx; width: ' + itemWidth + 'rpx; top: ' + mirrorStyle.top + 'rpx; left: ' + mirrorStyle.left + 'rpx'">
                <image class="id5" :src="jigsawImgUrl" :style="'top: ' + mirrorImgStyle.top + 'rpx; left: ' + mirrorImgStyle.left + 'rpx'"></image>
            </v>
            <v @tap.native.stop.prevent="onRefresh" class="gp et7"></v>
        </v>
        <v class="m2">长按并拖动滑块，交换2个以复原图形</v>
    </view>
</template>

<script>
import a from '../../../../../../e/bv/e';
var t = require('../../../../../../@babel/runtime/o').default;
var e = require('../../../../../c');
var r = t(require('../../n'));
export default {
    components: {
        a
    },
    data() {
        return {
            itemStyles: [],
            itemHeight: 0,
            itemWidth: 0,

            mirrorStyle: {
                left: 0,
                top: 250
            },

            mirrorImgStyle: {
                left: 0,
                top: 0
            },

            currentIndex: -1,
            moving: false,

            currentItemStyle: {
                left: '',
                top: ''
            }
        };
    },
    props: {
        jigsawImgUrl: {
            type: String,
            default: ''
        },
        jigsawCnt: {
            type: Number,
            default: 0
        },
        rootSelector: {
            type: String,
            default: ''
        }
    },
    areaLeft: 0,
    areaTop: 0,
    lastMoveTargetIndex: -1,
    created() {
        this.areaLeft = 0;
        this.areaTop = 0;
        this.lastMoveTargetIndex = -1;
    },
    mounted() {
        // 处理小程序 attached 生命周期
        this.attached();
        // 处理小程序 ready 生命周期
        this.$nextTick(() => this.ready());
    },
    methods: {
        ready() {
            r.default.setImageClick({
                captcha: '.__root>>>.__image-bg',
                type: e.by.Jigsaw
            });
            this.initStyles();
        },

        attached() {
            uni.createSelectorQuery()
                .in(this)
                .select('.movable-area')
                .boundingClientRect((t) => {
                    var { left: e, top: r } = t || {};
                    this.areaLeft = e;
                    this.areaTop = r;
                })
                .exec();
        },

        preventEverything() {},

        initStyles() {
            for (var t = [], { jigsawCnt: e } = this, r = Math.floor(e / 2), a = (500 - 4 * (r - 1)) / r, i = 0; i < e; ++i) {
                var o = 127 * Math.floor(i / r);
                var s = (i % r) * (a + 4);
                t.push({
                    top: o,
                    left: s
                });
            }
            this.setData({
                itemHeight: 123,
                itemWidth: a,
                itemStyles: t
            });
        },

        onItemTouchStart(t) {
            r.default.swallow(t);
            var { index: a } = (0, e.bA)(t);
            this.setData({
                currentIndex: a,
                moving: true
            });
        },

        onItemTouchEnd(t) {
            r.default.swallow(t);
            var e = this.getTargetIndex(t);
            var { itemStyles: a, currentIndex: i } = this;
            this.setData(
                {
                    moving: false,
                    currentItemStyle: a[e]
                },
                () => {
                    if (e !== i) {
                        setTimeout(() => {
                            this.$emit('handleVerify', {
                                detail: {
                                    params: {
                                        verify_code: JSON.stringify([i, e]),
                                        captcha_collect: r.default.getAntiToken()
                                    }
                                }
                            });
                        }, 200);
                    }
                }
            );
        },

        onItemTouchMove(t) {
            r.default.swallow(t);
            var e;
            var { itemStyles: a, currentIndex: i } = this;
            var o = this.getTargetIndex(t);
            if (o >= 0 && o !== this.lastMoveTargetIndex) {
                e =
                    o === i
                        ? {
                              mirrorStyle: {
                                  left: 0,
                                  top: 250
                              },
                              mirrorImgStyle: {
                                  left: 0,
                                  top: 0
                              }
                          }
                        : {
                              mirrorStyle: a[i],
                              mirrorImgStyle: {
                                  left: -a[o].left,
                                  top: -a[o].top
                              }
                          };
                this.setData(e, () => {
                    this.lastMoveTargetIndex = o;
                });
            }
        },

        getTargetIndex(t) {
            for (
                var { itemStyles: r, itemWidth: a, itemHeight: i } = this,
                    { clientX: o, clientY: s } = t.touches[0] || t.changedTouches[0],
                    l = (0, e.bB)(o - this.areaLeft),
                    n = (0, e.bB)(s - this.areaTop),
                    h = -1,
                    g = 0;
                g < r.length;
                ++g
            ) {
                var { left: m, top: d } = r[g];
                if (l >= m && l < m + a && n >= d && n < d + i) {
                    h = g;
                    break;
                }
            }
            return h;
        },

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
    height: 250rpx;
    margin: 0 auto;
    overflow: hidden;
    position: relative;
    user-select: none;
    width: 500rpx;
}
.m2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    padding: 32rpx 0;
    text-align: center;
}
.__image-bg {
    height: 250rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 500rpx;
}
.gp {
    left: 446rpx;
    top: 194rpx;
    z-index: 10;
}
.movable-area {
    background-color: #fff;
    height: 250rpx;
    position: relative;
    width: 500rpx;
}
.eds {
    overflow: hidden;
    position: absolute;
}
.eds.h7 {
    z-index: 1;
}
.eds.id2 {
    opacity: 0.8;
}
.id3 {
    height: 250rpx;
    position: absolute;
    width: 500rpx;
}
.id4 {
    background-color: #fff;
    overflow: hidden;
    top: 250rpx;
}
.id4,
.id5 {
    left: 0;
    position: absolute;
}
.id5 {
    height: 250rpx;
    top: 0;
    width: 500rpx;
}
</style>
