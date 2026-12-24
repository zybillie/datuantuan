<template>
    <view>
        <v
            @transitionend.native="kA"
            :class="'ac ' + (showBall ? 'ae' : 'af')"
            :style="'left: ' + (pointA.x - 68) + 'px; top: ' + (pointA.y + 8) + 'px; transform: translateX(' + diffVertical + 'px); ' + animateContainer"
        >
            <v class="ad" :style="'transform: translateY(' + diffColumn + 'px); ' + animateBall"></v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var i = require('../../c');
var { store: t = {} } = getApp();
var {
    main: { systemInfo: a }
} = t.getState && t.getState();
(0, i.p)({
    p: {
        pointA: [
            3,
            {
                x: 0,
                y: 0
            },
            function (i) {
                i = i || {};
                var t = this.pointC || {};
                if (i.x && t.x) {
                    this.setAnimation();
                }
            }
        ],
        pointC: [3, {}]
    },
    d: {
        showBall: false,
        diffVertical: 0,
        diffColumn: 0,
        animateContainer: '',
        animateBall: ''
    },
    lockAnimate: false,
    m: {
        setAnimation() {
            if (!this.lockAnimate) {
                this.lockAnimate = true;
                var { pointA: i, pointC: t } = this;
                var e = t.x - i.x + 68;
                var n = t.y - i.y - 8;
                var { windowHeight: r } = a;
                if (!(n >= r || n <= 0)) {
                    var o = 'cubic-bezier(.36,-0.38,.97,-0.03)';
                    var c = 1100;
                    if (n >= 500) {
                        c = 2000;
                        o = 'cubic-bezier(.4,-0.29,.97,-0.03)';
                    } else {
                        if (n >= 400) {
                            (c = 1800), (o = 'cubic-bezier(.38,-0.30,.97,-0.03)');
                        } else {
                            n >= 300
                                ? ((c = 1600), (o = 'cubic-bezier(.36,-0.38,.97,-0.03)'))
                                : n >= 200
                                ? ((c = 1400), (o = 'cubic-bezier(.3,-0.5,.97,-0.03)'))
                                : n >= 150
                                ? ((c = 1200), (o = 'cubic-bezier(.19,-0.7,.97,-0.03)'))
                                : (o = n >= 100 ? 'cubic-bezier(.21,-1.1,.97,-0.03)' : n >= 50 ? 'cubic-bezier(.12,-1.2,.97,-0.03)' : 'cubic-bezier(.07,-2,.97,-0.03)');
                        }
                    }
                    var s = +(Math.sqrt(Math.pow(i.x - t.x, 2) + Math.pow(i.y - t.y, 2)) / c).toFixed(2);
                    var l = 'transition: transform ' + s + 's ' + o + ';';
                    var m = 'transition: transform ' + s + 's linear;';
                    this.s({
                        showBall: true,
                        animateContainer: m,
                        animateBall: l,
                        diffVertical: e,
                        diffColumn: n
                    });
                }
            }
        },
        kA() {
            this.s({
                diffVertical: 0,
                diffColumn: 0,
                animateContainer: '',
                animateBall: '',
                showBall: false
            });
            this.lockAnimate = false;
        }
    }
});
</script>
<style>
.ac {
    border-radius: 50%;
    left: 80%;
    pointer-events: none;
    position: fixed;
    top: 40%;
    z-index: 10001;
}
.ac,
.ac .ad {
    height: 36rpx;
    width: 36rpx;
    will-change: transform;
}
.ac .ad {
    background: #ff6722;
    border-radius: 18rpx;
    display: block;
    position: absolute;
}
.ae {
    opacity: 1;
}
.af {
    opacity: 0;
}
</style>
