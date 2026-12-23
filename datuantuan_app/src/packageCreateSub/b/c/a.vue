<template>
    <view>
        <v class="gk" v-if="!useWXPreview">
            <v class="fo" :style="'height: ' + kttHeader.navBarHeightRpx + 'rpx'" v-if="showBack || showIndex">
                <v @tap.native="close" class="dml" v-if="showBack"></v>
                <v class="an_" v-if="showIndex">{{ current + 1 }} / {{ sources.length }}</v>
            </v>
            <slot name="header"></slot>
            <a
                @tap.native="close"
                @touchend.native.stop.prevent="touchend"
                @touchmove.native.stop.prevent="parseEventDynamicCode($event, disableScroll ? 'move' : '')"
                @touchstart.native.stop.prevent="touchstart"
                mode="aspectFit"
                :src="sources[current].url"
                vClass="m4"
                v-if="sources[current].type !== 'video'"
            ></a>
            <video class="e-" :poster="sources[current].poster" :src="sources[current].url" v-else></video>
            <slot name="footer"></slot>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var e = require('../../../c');
require('../../../n/bh/a');
(0, e.p)({
    b: [e.Z],
    options: {
        multipleSlots: true
    },
    p: {
        sources: [
            4,
            [],
            function (e) {
                this.init(e);
            }
        ],
        enableWXPreview: [2, false],
        current: [1, 0],
        disableScroll: [2, true],
        showBack: [2, true],
        showIndex: [2, true]
    },
    d: {
        useWXPreview: true
    },
    m: {
        init(t) {
            var { enableWXPreview: s, current: r } = this;
            if (s) {
                if (t.some((e) => 'video' === e.type)) {
                    if (t.length <= 50 && (0, e.eY)().canUsePreviewMedia) {
                        e.w.previewMedia({
                            sources: t,
                            current: r
                        });
                        this.close();
                    } else {
                        this.s({
                            useWXPreview: false
                        });
                    }
                } else {
                    var i = t.map((e) => {
                        var { url: t } = e;
                        return t;
                    });
                    e.w.previewImage({
                        urls: i,
                        current: i[r]
                    });
                    this.close();
                }
            } else {
                this.s({
                    useWXPreview: false
                });
            }
        },
        close() {
            var { current: e } = this;
            this.t('close', {
                current: e
            });
        },
        touchstart(e) {
            this.startPageX = e.touches[0].pageX;
        },
        touchend() {
            var { current: e, sources: t } = this;
            if (void 0 !== this.endPageX) {
                var s = this.endPageX - this.startPageX;
                if (Math.abs(s) > 20) {
                    var r = e + (s > 0 ? -1 : 1);
                    r >= t.length ? (r = t.length - 1) : r < 0 && (r = 0);
                    this.s({
                        current: r
                    });
                }
                this.startPageX = void 0;
                this.endPageX = void 0;
            } else {
                this.t('close', {
                    current: e
                });
            }
        },
        move(e) {
            this.endPageX = e.touches[0].pageX;
        }
    }
});
</script>
<style>
.gk {
    background-color: #101112;
    bottom: 0;
    display: flex;
    height: 100vh;
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
    width: 100vw;
    z-index: 502;
}
.e-,
.m4 {
    height: 1624rpx;
    width: 750rpx;
}
.fo {
    background-color: #202122;
    position: absolute;
    top: 0;
    width: 100%;
    z-index: 202;
}
.fo .dml {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/392a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 24rpx 48rpx;
    left: 0;
    width: 88rpx;
}
.fo .an_,
.fo .dml {
    bottom: 0;
    height: 88rpx;
    position: absolute;
}
.fo .an_ {
    color: #9c9c9c;
    font-size: 28rpx;
    left: 50%;
    line-height: 88rpx;
    transform: translateX(-50%);
}
</style>
