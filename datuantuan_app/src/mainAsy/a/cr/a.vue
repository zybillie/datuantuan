<template>
    <view>
        <c :showClose="false">
            <v @tap.native="vJ" class="bxn">
                <v @tap.native="close" class="bq" v-if="currentModalData.showClose && currentDisplaySeconds === 0"></v>
                <g @imgLoadFinish="vG" mode="widthFix" :src="currentModalData.imageUrl"></g>
                <v :class="'lm ' + (currentDisplaySeconds > 0 ? 'b' : '')" v-if="(currentModalData.buttonText || currentDisplaySeconds > 0) && loaded">
                    <text class="bxo">{{ currentModalData.buttonText }}</text>
                    <v class="a11" v-if="currentDisplaySeconds > 0">({{ currentDisplaySeconds }})</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../c');
(0, t.p)({
    p: {
        mustDisplayToastList: [4, []]
    },
    d: {
        index: 0,
        currentDisplaySeconds: 0,
        currentModalData: {},
        loaded: false
    },
    timer: 0,
    lifetimes: {
        attached() {
            this.vI(0);
        },
        detached() {
            this.vE();
            this.s({
                currentDisplaySeconds: 0
            });
        }
    },
    pageLifetimes: {
        hide() {
            this.vE();
        },
        show() {
            this.vF();
        }
    },
    m: {
        vE() {
            if (this.timer) {
                clearTimeout(this.timer);
            }
        },
        vF() {
            this.vE();
            var t = () => {
                var { currentDisplaySeconds: s } = this;
                if (s <= 0) {
                    this.vE();
                } else {
                    this.timer = setTimeout(() => {
                        this.s({
                            currentDisplaySeconds: s - 1
                        });
                        t();
                    }, 1000);
                }
            };
            t();
        },
        vG() {
            this.s({
                loaded: true
            });
        },
        vH() {
            var { mustDisplayToastList: t, index: s } = this;
            return t[s] || {};
        },
        vI(t) {
            var { mustDisplayToastList: s } = this;
            var i = s[t] || {};
            var a = s.length;
            this.s({
                index: t < a ? t : 0,
                currentModalData: i,
                currentDisplaySeconds: i.displaySeconds || 0
            });
            if (i.displaySeconds > 0) {
                this.vF();
            }
        },
        vJ() {
            var { currentDisplaySeconds: s, mustDisplayToastList: i, index: a } = this;
            if (!(s > 0)) {
                var e = i.length === a + 1;
                var r = this.vH();
                var { jumpUrl: d } = r;
                if (d) {
                    var n = 0 === d.indexOf('https://');
                    0 === d.indexOf('/no_jump_forward') ||
                        !d ||
                        (n
                            ? (0, t.eC)({
                                  path: d
                              })
                            : (0, t.O)({
                                  url: d
                              }));
                }
                this.t('onConfirmCommonToast', {
                    isEnd: e,
                    currentModalData: r
                });
                e || this.vI(a + 1);
            }
        }
    }
});
</script>
<style>
.bxn {
    position: relative;
}
.bxn .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9b16.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 0;
    top: -16rpx;
    transform: translateY(-100%);
    width: 48rpx;
}
.bxn .lm {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    bottom: 50rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    left: 50%;
    line-height: 90rpx;
    padding-left: 24rpx;
    padding-right: 24rpx;
    position: absolute;
    transform: translateX(-50%);
    width: calc(100% - 80rpx);
}
.bxn .lm.b {
    opacity: 0.3;
}
.bxn .lm .bxo {
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bxn .lm .a11 {
    min-width: 20rpx;
}
</style>
