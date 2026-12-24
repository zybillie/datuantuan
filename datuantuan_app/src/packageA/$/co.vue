<template>
    <view>
        <v class="wg" :style="'padding-top:' + kttHeader.statusBarHeight + 'px;height: ' + kttHeader.navBarHeight + 'px;'">
            <v class="wi">
                <v @tap.native="aeY" class="wj ws" v-if="enableNavBack"></v>
                <v @tap.native="aeZ" class="wl" v-else>
                    <v class="wj ws" v-if="customeHome"></v>
                    <v class="wk wj wt wm" v-else></v>
                </v>
            </v>
            <v class="wh">
                <slot name="nav-item"></slot>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    options: {
        multipleSlots: true
    },
    b: [e.Z],
    p: {
        enableNavBack: [2, false],
        enableNavHome: [2, false],
        customeHome: [2, false]
    },
    d: {},
    lifetimes: {
        attached() {
            this.aeX();
        }
    },
    pageLifetimes: {
        show() {
            this.aeX();
        }
    },
    m: {
        aeX() {
            var e = getCurrentPages().length > 1;
            if (e) {
                this.s({
                    enableNavBack: e
                });
            } else {
                this.s({
                    enableNavHome: true
                });
            }
        },
        aeY() {
            (0, e.dy)();
        },
        aeZ() {
            if (this.customeHome) {
                this.t('onHome');
            } else {
                (0, e.dz)({
                    url: e.L.index
                });
            }
        }
    }
});
</script>
<style>
.wg {
    background: transparent;
    box-sizing: border-box;
    opacity: 1;
    text-align: center;
    transition: opacity 0.5s;
    z-index: 10;
}
.wg,
.wh {
    align-items: center;
    display: flex;
    position: relative;
    width: 100%;
}
.wh {
    height: 100%;
}
.wi {
    box-sizing: border-box;
    padding: 0 14rpx;
    z-index: 10;
}
.wj,
.wk {
    align-items: center;
    height: 64rpx;
    justify-content: center;
    width: 64rpx;
}
.wj,
.wk,
.wl {
    display: flex;
}
.wm {
    margin-left: 6px;
}
.wj::before {
    content: '';
    display: block;
}
.ws {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/e5bb.png.slim.png') no-repeat;
    background-size: contain;
}
.wt {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/c963.png.slim.png') no-repeat;
    background-size: contain;
}
</style>
