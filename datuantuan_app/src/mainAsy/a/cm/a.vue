<template>
    <view>
        <v @tap.native="vu" class="m2" v-if="showHintStep === 1">
            <a :externalStyle="'top: ' + (position.top + 5) + 'px; right:' + position.right + 'px;'" src="wx/724c" vClass="d"></a>
            <a :externalStyle="'top: ' + (position.top + 10) + 'px;'" src="wx/2c4b" vClass="bw4"></a>
        </v>
        <v @tap.native="vv" class="bw0" v-if="showHintStep === 2">
            <v class="gk">
                <a :externalStyle="'top: ' + (position.top + 5) + 'px; right:' + position.right + 'px;'" src="wx/d444" vClass="d"></a>
                <a :externalStyle="'top: ' + (position.top + 15) + 'px;'" src="wx/0020" vClass="bw5"></a>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var t = require('../../../c');
require('../../../n/bh/a');
var e;
var s;
var i = 'favoritesPrompt';
var o = () => new Date().getMonth() + 1;
(s = e || (e = {}))[(s.step = 0)] = 'step';
s[(s.step1 = 1)] = 'step1';
s[(s.step2 = 2)] = 'step2';
(0, t.p)({
    d: {
        showHintStep: e.step,
        position: {
            top: 0,
            right: 0
        }
    },
    lifetimes: {
        attached() {
            this.vw();
        }
    },
    m: {
        vu() {
            this.s({
                showHintStep: e.step2
            });
        },
        vv() {
            this.s({
                showHintStep: e.step
            });
            uni.setStorageSync(i, o());
        },
        vw() {
            if (t.w.checkIsAddedToMyMiniProgram) {
                t.w
                    .checkIsAddedToMyMiniProgram({
                        success: (t) => {
                            if (t && !t.added) {
                                var e = uni.getStorageSync(i);
                                var s = o();
                                if (Number(e) !== s) {
                                    this.vx();
                                }
                            }
                        }
                    })
                    .catch((t) => {
                        console.log('checkIsAddedToMyMiniProgram error: ', t);
                    });
            }
        },
        vx() {
            var s = (0, t.dE)();
            t.w.getSystemInfo({
                success: (t) => {
                    this.s({
                        position: {
                            top: s.bottom,
                            right: t.screenWidth - s.right + (3 * s.width) / 4
                        },
                        showHintStep: e.step1
                    });
                }
            });
        }
    }
});
</script>
<style>
.m2 {
    height: 66rpx;
}
.m2 .bw4,
.m2 .d {
    position: fixed;
    z-index: 999;
}
.m2 .bw4 {
    height: 66rpx;
    left: 50%;
    transform: translateX(-50%);
    width: 654rpx;
}
.m2 .d {
    height: 10rpx;
    transform: translateX(10rpx);
    width: 20rpx;
}
.bw0 {
    background: rgba(0, 0, 0, 0.7);
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 99999;
}
.bw0 .gk .bw5,
.bw0 .gk .d {
    position: fixed;
    z-index: 99991;
}
.bw0 .gk .d {
    height: 20rpx;
    transform: translateX(20rpx);
    width: 40rpx;
}
.bw0 .gk .bw5 {
    height: 796rpx;
    right: 24rpx;
    width: 580rpx;
}
</style>
