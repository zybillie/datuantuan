<template>
    <view>
        <v class="ktt-swiper__window v-class" :style="externalStyle">
            <v
                @touchcancel.native="parseEventDynamicCode($event, gesture.touchend)"
                @touchend.native="parseEventDynamicCode($event, gesture.touchend)"
                @touchmove.native="parseEventDynamicCode($event, gesture.touchmove)"
                @touchstart.native="parseEventDynamicCode($event, gesture.touchstart)"
                @transitionend.native="p9($event, { role: 'track' })"
                @transitionend.native.capture="parseEventDynamicCode($event, gesture.onTransitionEnd)"
                :change:wxsCfg="gesture.applyConfig"
                :change:wxsCmd="gesture.runCmd"
                :class="'aew ' + (vertical ? '' : 'aex')"
                data-role="track"
                :style="trackStyle"
                :wxsCfg="wxsCfg"
                :wxsCmd="wxsCmd"
            >
                <slot></slot>
            </v>
            <v :class="'aey ' + (vertical ? 'aez' : '') + ' v-indicator-class'" v-if="indicatorDots && dots.length > 0">
                <v
                    :class="'ae0 ' + (index === curIndex ? 'v-dot-active-class' : 'v-dot-class')"
                    :style="'background: ' + (index === curIndex ? indicatorActiveColor : indicatorColor) + ';'"
                    v-for="(item, index) in dots"
                    :key="index"
                ></v>
            </v>
            <slot name="indicator"></slot>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../bv/e';
var t = require('../../c');
require('../../n/bh/a');
var i = [0.25, 0.1, 0.25, 1];
var e = {
    default: [0.25, 0.1, 0.25, 1],
    linear: [0, 0, 1, 1],
    easeInCubic: [0.32, 0, 0.67, 0],
    easeOutCubic: [0.33, 1, 0.68, 1],
    easeInOutCubic: [0.65, 0, 0.35, 1]
};
function s(t, i) {
    if (!t) {
        return 0;
    }
    var e = /^(-?\d+(?:\.\d+)?)(rpx|px)?$/.exec(String(t).trim());
    if (!e) {
        return 0;
    }
    var s = parseFloat(e[1]);
    return 'rpx' === e[2] ? (s * i) / 750 : s;
}
(0, t.p)({
    externalClasses: ['v-class', 'v-indicator-class', 'v-dot-class', 'v-dot-active-class'],
    options: {
        virtualHost: true
    },
    relations: {
        c: {
            type: 'child',
            linked() {
                this.p3();
            },
            unlinked() {
                this.p3();
            },
            linkChanged() {
                this.p3();
            }
        }
    },
    p: {
        externalStyle: [
            0,
            '',
            function () {
                this.p3();
            }
        ],
        autoplay: [
            2,
            false,
            function () {
                this.scheduleAutoplay();
            }
        ],
        circular: [
            2,
            false,
            function () {
                this.p3();
            }
        ],
        current: [
            1,
            0,
            function (t) {
                !this.layoutReady || this.animState || this.gesturing || t === this.curIndex || this.goto(t, '');
            }
        ],
        displayMultipleItems: [
            1,
            1,
            function () {
                this.p3();
            }
        ],
        duration: [
            1,
            500,
            function () {
                this.p3();
            }
        ],
        easingFunction: [
            0,
            'default',
            function () {
                this.p3();
            }
        ],
        indicatorDots: [2, false],
        indicatorColor: [0, 'rgba(0, 0, 0, .3)'],
        indicatorActiveColor: [0, '#000000'],
        interval: [
            1,
            5000,
            function () {
                this.scheduleAutoplay();
            }
        ],
        nextMargin: [
            0,
            '0px',
            function () {
                this.p3();
            }
        ],
        previousMargin: [
            0,
            '0px',
            function () {
                this.p3();
            }
        ],
        vertical: [
            2,
            false,
            function () {
                this.p3();
            }
        ],
        scaleDepth: [
            1,
            0,
            function () {
                this.p3();
            }
        ]
    },
    d: {
        curIndex: 0,
        dots: [],
        trackStyle: '',
        wxsCfg: {
            ready: 0
        },
        wxsCmd: {
            seq: 0
        }
    },
    itemNodes: [],
    windowWidth: 0,
    winW: 0,
    winH: 0,
    pmPx: 0,
    nmPx: 0,
    itemSize: 0,
    restX: 0,
    animState: null,
    animOrigin: 0,
    gesturing: false,
    layoutReady: false,
    layoutPending: false,
    cmdSeq: 0,
    autoplayTimer: 0,
    fallbackTimer: 0,
    resizeTimer: 0,
    onResizeRef: null,
    lifetimes: {
        attached() {
            this.itemNodes = [];
            this.windowWidth = (0, t.b4)().windowWidth || 375;
            this.winW = 0;
            this.winH = 0;
            this.pmPx = 0;
            this.nmPx = 0;
            this.itemSize = 0;
            this.restX = 0;
            this.animState = null;
            this.animOrigin = 0;
            this.gesturing = false;
            this.layoutReady = false;
            this.layoutPending = false;
            this.cmdSeq = 0;
            this.autoplayTimer = 0;
            this.fallbackTimer = 0;
            this.resizeTimer = 0;
            this.onResizeRef = () => this.p2();
            uni.onWindowResize(this.onResizeRef);
        },
        ready() {
            this.p3();
        },
        detached() {
            this.pZ();
            if (this.onResizeRef) {
                uni.offWindowResize(this.onResizeRef);
                this.onResizeRef = null;
            }
        }
    },
    m: {
        pZ() {
            this.p0();
            this.p1();
            if (this.resizeTimer) {
                clearTimeout(this.resizeTimer);
                this.resizeTimer = 0;
            }
        },
        p0() {
            if (this.autoplayTimer) {
                clearTimeout(this.autoplayTimer);
                this.autoplayTimer = 0;
            }
        },
        p1() {
            if (this.fallbackTimer) {
                clearTimeout(this.fallbackTimer);
                this.fallbackTimer = 0;
            }
        },
        p2() {
            if (this.resizeTimer) {
                clearTimeout(this.resizeTimer);
            }
            this.resizeTimer = setTimeout(() => {
                this.resizeTimer = 0;
                this.windowWidth = uni.getSystemInfoSync().windowWidth || this.windowWidth;
                this.p3();
            }, 100);
        },
        p3() {
            this.layoutPending ||
                ((this.layoutPending = true),
                this.$nextTick(() => {
                    this.layoutPending = false;
                    this.p4();
                }));
        },
        p4() {
            this.itemNodes = this.getRelationNodes('c') || [];
            uni.createSelectorQuery()
                .in(this)
                .select('.ktt-swiper__window')
                .boundingClientRect()
                .exec((t) => {
                    var i = t && t[0];
                    if (i && (i.width || i.height)) {
                        this.winW = i.width;
                        this.winH = i.height;
                        this.applyLayout();
                    }
                });
        },
        p5() {
            return Math.max(1, Math.floor(this.displayMultipleItems) || 1);
        },
        p6(t, i) {
            var e = t - i;
            var s = this.itemNodes.length;
            if (this.circular && s > 0 && (e = ((e % s) + s) % s) > s / 2) {
                e -= s;
            }
            return e;
        },
        p7(t) {
            var s = this;
            var a = this.itemNodes.length;
            var h = this.p5();
            return {
                ready: 1,
                itemSize: this.itemSize,
                count: a,
                multiple: h,
                circular: !!s.circular,
                vertical: !!s.vertical,
                current: t,
                restX: this.restX,
                maxIndex: Math.max(0, a - h),
                dur: s.duration,
                bz: e[s.easingFunction] || i,
                scaleDepth: s.scaleDepth || 0
            };
        },
        applyLayout() {
            var t;
            var i;
            var e = this;
            var a = this.p5();
            this.pmPx = s(e.previousMargin, this.windowWidth);
            this.nmPx = s(e.nextMargin, this.windowWidth);
            var h = e.vertical ? this.winH : this.winW;
            this.itemSize = (h - this.pmPx - this.nmPx) / a;
            var r = this.itemNodes.length;
            var n = Math.max(0, r - a);
            var o = this.layoutReady ? this.curIndex : Math.max(0, Math.min(this.current || 0, n));
            if (o > n) {
                o = n;
            }
            if (o < 0) {
                o = 0;
            }
            for (var u = 0; u < r; u++) {
                var l = this.pmPx + this.p6(u, o) * this.itemSize - this.restX - u * this.itemSize;
                null === (i = (t = this.itemNodes[u]).applyLayout) ||
                    void 0 === i ||
                    i.call(t, {
                        base: l,
                        itemSize: this.itemSize,
                        isVertical: !!e.vertical
                    });
            }
            var c = {
                wxsCfg: this.p7(o),
                dots: r > 0 ? new Array(Math.max(1, r - a + 1)).fill(0).map((t, i) => i) : []
            };
            if (o !== this.curIndex) {
                c.curIndex = o;
            }
            this.s(c);
            this.layoutReady = true;
            this.scheduleAutoplay();
        },
        goto(t, s) {
            if (!this.gesturing) {
                var a;
                var h = this;
                var r = this.itemNodes.length;
                var n = this.p5();
                var o = Math.max(0, r - n);
                if (this.layoutReady && 0 !== r) {
                    if ((a = h.circular ? ((t % r) + r) % r : Math.max(0, Math.min(t, o))) !== this.curIndex) {
                        this.animOrigin = this.curIndex;
                        var u = this.p6(a, this.animOrigin);
                        var l = this.restX;
                        var c = l - u * this.itemSize;
                        var d = e[h.easingFunction] || i;
                        var m = h.duration;
                        this.animState = {
                            to: c,
                            dur: m,
                            target: a,
                            source: s
                        };
                        this.cmdSeq += 1;
                        this.s({
                            curIndex: a,
                            trackStyle: this.p8(c, m, d),
                            wxsCmd: {
                                seq: this.cmdSeq,
                                type: 'goto',
                                k: u,
                                restX: l,
                                target: a,
                                source: s
                            }
                        });
                        this.t('change', {
                            current: a,
                            source: s
                        });
                        this.p_();
                    }
                } else {
                    this.s({
                        curIndex: Math.max(0, Math.min(t, o))
                    });
                }
            }
        },
        p8(t, i, e) {
            return (
                'transform: ' +
                (this.vertical ? 'translate3d(0, ' + t + 'px, 0)' : 'translate3d(' + t + 'px, 0, 0)') +
                '; transition: transform ' +
                i +
                'ms cubic-bezier(' +
                e.join(',') +
                ');'
            );
        },
        p9(t) {
            var i = t && t.target;
            if (i && i.dataset && 'track' === i.dataset.role && this.animState) {
                this.onWxsAnimEnd();
            }
        },
        rebase(t) {
            for (var i, e, s = this, a = this.itemNodes.length, h = 0; h < a; h++) {
                var r = this.pmPx + this.p6(h, t) * this.itemSize - this.restX - h * this.itemSize;
                null === (e = (i = this.itemNodes[h]).applyLayout) ||
                    void 0 === e ||
                    e.call(i, {
                        base: r,
                        itemSize: this.itemSize,
                        isVertical: !!s.vertical,
                        jig: true
                    });
            }
            this.cmdSeq += 1;
            this.s({
                wxsCfg: this.p7(t),
                wxsCmd: {
                    seq: this.cmdSeq,
                    type: 'animEnd'
                }
            });
        },
        scheduleAutoplay() {
            this.p0();
            var t = this;
            if (t.autoplay && this.layoutReady && !this.gesturing && !this.animState) {
                var i = this.itemNodes.length;
                if (0 !== i) {
                    var e = this.p5();
                    if (!(t.circular && i <= e)) {
                        var s;
                        var a = Math.max(0, i - e);
                        var h = this.curIndex;
                        if (t.circular) {
                            s = (h + 1) % i;
                        } else {
                            if (h >= a) {
                                return;
                            }
                            s = h + 1;
                        }
                        this.autoplayTimer = setTimeout(() => {
                            this.autoplayTimer = 0;
                            this.goto(s, 'autoplay');
                        }, Math.max(100, t.interval));
                    }
                }
            }
        },
        p_() {
            this.p1();
            var t = this.animState;
            if (t) {
                this.fallbackTimer = setTimeout(() => {
                    this.fallbackTimer = 0;
                    this.onWxsAnimEnd();
                }, t.dur + 80);
            }
        },
        onWxsTouchStart() {
            this.gesturing = true;
            this.p0();
        },
        onWxsInterrupt() {
            this.p1();
            this.animState = null;
            this.s({
                curIndex: this.animOrigin,
                wxsCfg: this.p7(this.animOrigin)
            });
            this.t('change', {
                current: this.animOrigin,
                source: 'touch'
            });
        },
        onWxsGotoRejected() {
            var t = this.animState;
            (t && 'touch' === t.source) ||
                (this.p1(),
                (this.animState = null),
                this.animOrigin !== this.curIndex &&
                    (this.s({
                        curIndex: this.animOrigin
                    }),
                    this.t('change', {
                        current: this.animOrigin,
                        source: 'touch'
                    })),
                this.scheduleAutoplay());
        },
        onWxsFlip(t) {
            var i;
            var e;
            var s = this;
            var a = this.curIndex;
            this.restX = t.x;
            for (var h = this.itemNodes.length, r = 0; r < h; r++) {
                var n = r === a ? 0 : t.enterRight ? 1 : -1;
                var o = this.pmPx + n * this.itemSize - this.restX - r * this.itemSize;
                null === (e = (i = this.itemNodes[r]).applyLayout) ||
                    void 0 === e ||
                    e.call(i, {
                        base: o,
                        itemSize: this.itemSize,
                        isVertical: !!s.vertical
                    });
            }
            this.cmdSeq += 1;
            this.s({
                wxsCfg: this.p7(a),
                wxsCmd: {
                    seq: this.cmdSeq,
                    type: 'resume',
                    restX: this.restX,
                    k: t.enterRight ? 1 : -1
                }
            });
        },
        onWxsAnimStart(t) {
            if ('touch' === t.source) {
                this.animOrigin = this.curIndex;
                if (t.target !== this.curIndex) {
                    this.s({
                        curIndex: t.target
                    }),
                        this.t('change', {
                            current: t.target,
                            source: 'touch'
                        });
                }
            }
            this.animState = {
                to: t.to,
                dur: t.dur,
                target: t.target,
                source: t.source
            };
            t.noAnim || this.p_();
        },
        onWxsAnimEnd() {
            var t = this.animState;
            this.p1();
            this.animState = null;
            if (t) {
                this.gesturing = false;
                this.restX = t.to;
                this.rebase(t.target);
                this.t('animationfinish', {
                    current: t.target,
                    source: t.source
                });
                this.scheduleAutoplay();
            }
        },
        onWxsGestureEnd() {
            this.gesturing = false;
            this.scheduleAutoplay();
        }
    }
});
</script>
<style></style>
