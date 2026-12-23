<template>
    <view>
        <movable-area
            class="ao"
            :style="
                'top: ' +
                navBarHeight +
                'px; height: calc(100vh - ' +
                navBarHeight +
                'px - 316rpx - constant(safe-area-inset-bottom)); height: calc(100vh - ' +
                navBarHeight +
                'px - 316rpx - env(safe-area-inset-bottom));'
            "
            v-if="!newStyle"
        >
            <movable-view :animation="false" @tap="B4" @touchstart="kQ" @change="kP" @touchend="kR" class="aq" direction="all" :x="movableX" :y="movableY">
                <v class="gk">
                    <v class="akg">
                        <v class="gp">￥</v>
                        <v class="g5">{{ couponAmount }}</v>
                    </v>
                </v>
            </movable-view>
        </movable-area>
        <v @tap.native="B4" class="gk dr" v-else>
            <v class="akg">
                <v class="gp">￥</v>
                <v class="g5">{{ couponAmount }}</v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../c');
var { store: e = {} } = getApp();
var {
    main: { systemInfo: i }
} = e.getState && e.getState();
var { navBarHeight: a } = (0, t.H)();
var { windowWidth: s } = i;
var h = (0, t.I)(480);
(0, t.p)({
    p: {
        couponAmount: [1, 0],
        marketingVo: [3, {}],
        newStyle: [2, false]
    },
    d: {
        showLiveWindow: true,
        showCover: true,
        movableX: s,
        movableY: h,
        navBarHeight: a,
        hideStatus: false
    },
    lifetimes: {
        attached() {
            this.$impr({
                page_el_sn: 7824418
            });
            this.initData();
        }
    },
    m: {
        initData() {},
        kP(t) {
            if (t && t.detail) {
                this.mX = t.detail.x;
                this.mY = t.detail.y;
            }
        },
        kQ() {
            if ('ios' === i.platform) {
                this.s({
                    hideStatus: true
                });
            }
        },
        kR(t) {
            var e = {
                hideStatus: false
            };
            if (this.mY >= 0 && this.mX > 0 && t && t.changedTouches && t.changedTouches[0]) {
                var i = t.changedTouches[0];
                var a = i.clientX;
                var h = i.clientY;
                if (a > 0 || h > 0) {
                    e.movableX = this.mX > s / 2 ? s : 0;
                    e.movableY = this.mY;
                }
            }
            this.s(e);
        },
        B4() {
            this.$click({
                page_el_sn: 7824427
            });
            var { marketingSn: e } = this.marketingVo;
            (0, t.O)({
                url: t.L.inviteNewToGroupLanding,
                params: {
                    marketing_sn: e
                }
            });
        }
    }
});
</script>
<style>
.ao {
    background: transparent;
    bottom: 0;
    left: 0;
    margin: 0 auto;
    pointer-events: none;
    position: fixed;
    right: 0;
    top: none;
    width: 702rpx;
    z-index: 200;
}
.aq {
    height: 107rpx;
    overflow: hidden;
    pointer-events: auto;
    position: relative;
    width: 114rpx;
}
.gk {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7541.png.slim.png');
    display: flex;
    flex-direction: column;
    height: 107rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 114rpx;
}
.gk,
.gk.dr {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.gk.dr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9bbb.png.slim.png');
    bottom: var(--widget-bottom);
    height: 108rpx;
    left: auto;
    position: fixed;
    right: 16rpx;
    top: auto;
    width: 108rpx;
    z-index: 200;
}
.gk .akg {
    color: #fffcea;
    font-family: PingFangSC-Medium;
    font-size: 18rpx;
    font-weight: 500;
    margin-top: 2rpx;
    text-align: justify;
    text-shadow: 0 2rpx 0 rgba(193, 40, 55, 0.72);
}
.gk .akg .g5,
.gk .akg .gp {
    display: inline-block;
}
.gk .akg .g5 {
    font-size: 36rpx;
}
</style>
