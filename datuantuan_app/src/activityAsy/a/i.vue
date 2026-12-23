<template>
    <view>
        <c @close="closeDialog" :showClose="false" styles="top: 20%;  transform: translate(-50%, 0);" v-if="lwStatus !== 2">
            <v class="luckywheelcontainer">
                <v @tap.native="closeDialog" class="ax"></v>
                <v class="ay">
                    <v class="az">{{ lwStatus == 1 && times == 0 ? '去下单获得抽奖机会' : lwShowStatus[lwStatus] }}</v>
                </v>
                <v @tap.native="kY" class="a1" v-if="selfMock || !simulation">{{ selfMock ? '奖品预览' : '我的奖品' }}</v>
                <v class="a3">
                    <v class="a7">
                        <v class="a5" :style="'transform: rotate(' + wheelTransformDegree + 'deg)'"></v>
                        <v @tap.native="kU" class="a8"></v>
                        <v :class="'a9 ' + (freeze ? 'a_' : '')" :style="'transform: rotate(' + wheelDeg + 'deg)'">
                            <v class="a-">
                                <v :class="wheelCount == 4 ? 'bb' : 'ba'" v-for="(item, index) in prizeListOrigin" :key="index">
                                    <v class="bc" :style="'transform: rotate(' + (360 / prizeListOrigin.length) * index + 'deg)'">
                                        <g externalClass="be" :src="imgUtil.getCDNImgURL(item.background)"></g>
                                        <v :class="wheelCount == 4 ? 'bf' : 'bg'" :style="'color: ' + item.icon.color" v-if="item.icon.text">{{ item.icon.text }}</v>
                                        <g :externalClass="wheelCount == 4 ? 'bh' : 'bi'" :src="imgUtil.getCDNImgURL(item.icon)" v-else></g>
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v class="a4"></v>
                    </v>
                    <v @tap.native="kU" class="a6">
                        <v class="bj">拥有{{ times }}次</v>
                        <slot name="bottom"></slot>
                    </v>
                </v>
                <v @tap.native="kU" class="a2" v-if="simulation"></v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import __wtu_imp_g from '../../e/bz/d';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/a');
var t = require('../../@babel/runtime/w');
var i = require('../../c');
var r = require('../$/g6');
var s = require('../$/ij');
require('../../n/bh/a');
var a = {
    six: {
        yellow: 'wx/e412.png',
        white: 'wx/804b.png',
        orange: 'wx/c442.png'
    },
    four: {
        white: 'wx/7173.png',
        orange: 'wx/30d5.png',
        yellow: 'wx/48cc.png'
    }
};
var l = [
    {
        default: 'wx/07e8.png',
        win: 'wx/91ec.png'
    },
    {
        default: 'wx/7ce1.png',
        win: 'wx/1118.png'
    },
    {
        default: 'wx/5d28.png',
        win: 'wx/840b.png'
    },
    {
        default: 'wx/7ea7.png',
        win: 'wx/8769.png'
    },
    {
        default: 'wx/e59e.png',
        win: 'wx/d2f8.png'
    },
    {
        default: {
            color: '#FF9748',
            text: '再接再厉'
        },
        win: {
            color: '#FFEE9D',
            text: '再接再厉'
        }
    }
];
var n = ['再接再厉', '祝你好运', '谢谢惠顾'];
(0, i.p)({
    options: {
        multipleSlots: true
    },
    p: {
        times: [1, 0],
        wheelId: [0, ''],
        lwStatus: [1, 0],
        prizeCount: [
            1,
            0,
            function (e) {
                if (e) {
                    this.kS(e);
                }
            }
        ],
        status: [1, i.M.DOING],
        simulation: [2, false],
        selfMock: [2, false]
    },
    d: {
        freeze: false,
        wheelCount: 4,
        wheelTransformDegree: 0,
        rolling: false,
        wheelDeg: 0,
        lwShowStatus: r.l,
        prizeNumber: 4,
        prizeInfo: {
            prizeLevel: 2
        },
        prizeListOrigin: []
    },
    m: {
        kS(e) {
            if (e > 3) {
                this.s({
                    wheelCount: 6
                });
                for (var i = [], r = 0; r < 6; r++) {
                    var s;
                    var o = {
                        type: 6
                    };
                    s = r % 2 == 0 ? a.six.yellow : a.six.white;
                    if (r < e) {
                        o = t(
                            t({}, o),
                            {},
                            {
                                background: s,
                                icon: l[r].default
                            }
                        );
                    } else {
                        var h = {
                            color: '#FF9748',
                            text: '再接再厉'
                        };
                        h.text = n[r % n.length];
                        o = t(
                            t({}, o),
                            {},
                            {
                                background: s,
                                icon: h
                            }
                        );
                    }
                    i.push(o);
                }
                this.s({
                    prizeListOrigin: i
                });
            } else {
                this.s({
                    wheelCount: 4
                });
                for (var u = [], w = 0; w < 4; w++) {
                    var g;
                    var d = {
                        type: 4
                    };
                    g = w % 2 == 0 ? a.four.yellow : a.four.white;
                    if (w < e) {
                        d = t(
                            t({}, d),
                            {},
                            {
                                background: g,
                                icon: l[w].default
                            }
                        );
                    } else {
                        var p = {
                            color: '#FF9748',
                            text: '再接再厉'
                        };
                        p.text = n[w % n.length];
                        d = t(
                            t({}, d),
                            {},
                            {
                                background: g,
                                icon: p
                            }
                        );
                    }
                    u.push(d);
                }
                this.s({
                    prizeListOrigin: u
                });
            }
        },
        kT: (0, i._)(function (e) {
            var that = this;
            return (0, i.f)(
                (0, s.l)({
                    data: {
                        wheel_id: that.wheelId
                    }
                }).catch((e) => {}),
                function (e) {
                    var r = (0, i.k)((e = e || {}), 'result.rotateStatus');
                    var s = (0, i.k)(e, 'result.prizeInfo');
                    that.s({
                        prizeInfo: s || {}
                    });
                    return !![1, 2].includes(r) && e;
                }
            );
        }),
        kU() {
            uni.vibrateShort({
                type: 'medium'
            });
            if (!this.simulation) {
                return this.rolling || this.times < 1 || 1 !== this.lwStatus
                    ? this.times < 1 && 1 === this.lwStatus
                        ? void this.t('rollingEnd', {
                              prizeLevel: 0,
                              noChance: true
                          })
                        : void 0
                    : void (this.selfMock
                          ? this.kW()
                          : ((0, i.K)({
                                type: 'rotate_lucky_wheel',
                                tags: {
                                    rotateLuckyWheel: 'luckyWheel'
                                }
                            }),
                            this.s({
                                rolling: true
                            }),
                            this.kT().then((e) => {
                                if (e) {
                                    var t = (0, i.k)(this, 'prizeInfo.prizeLevel') || 0;
                                    if (t < 1) {
                                        t = this.wheelCount;
                                    }
                                    var r = t - 1;
                                    this.kX(r);
                                } else {
                                    this.s({
                                        rolling: false,
                                        lwStatus: 999
                                    });
                                }
                            })));
            }
            this.kV();
        },
        kV() {
            this.s({
                prizeInfo: {},
                rolling: true
            });
            this.kX(0);
        },
        kW() {
            var { wheelCount: e } = this;
            var t = Math.ceil(Math.random() * e);
            this.s({
                prizeInfo: {
                    prizeLevel: t
                },
                rolling: true
            });
            this.kX(t - 1);
        },
        kX(t) {
            var { prizeListOrigin: i, prizeCount: r } = this;
            this.s({
                wheelDeg: 360 - (360 / i.length) * t + 720
            });
            setTimeout(() => {
                var i = 'prizeListOrigin[' + t + '].icon';
                var s = 'prizeListOrigin[' + t + '].background';
                var o = '';
                var h = 4 === this.wheelCount ? 'four' : 'six';
                if (this.prizeListOrigin[t]) {
                    var u = {
                        color: '#FFEE9D',
                        text: '再接再厉'
                    };
                    u.text = n[t % n.length];
                    this.s(e(e({}, i, t >= r ? u : l[t].win), s, a[h].orange));
                }
                var w = setInterval(() => {
                    this.s({
                        wheelTransformDegree: this.wheelTransformDegree + 15
                    });
                }, 200);
                setTimeout(() => {
                    clearInterval(w);
                    this.t('rollingEnd', this.prizeInfo);
                    if (this.prizeListOrigin[t]) {
                        o = t % 2 == 0 ? a[h].yellow : a[h].white;
                        var u = {
                            color: '#FFEE9D',
                            text: '再接再厉'
                        };
                        u.text = n[t % n.length];
                        this.s(e(e({}, i, t >= r ? u : l[t].default), s, o));
                    }
                    this.s({
                        rolling: false,
                        wheelDeg: 0,
                        freeze: true
                    });
                    setTimeout(() => {
                        this.s({
                            wheelDeg: 0,
                            freeze: false
                        });
                    }, 0);
                }, 1500);
            }, 4000);
        },
        closeDialog() {
            if (this.rolling) {
                return false;
            }
            this.t('close');
        },
        kY() {
            if (this.rolling) {
                return false;
            }
            this.$click({
                page_el_sn: 4092979,
                extParams: {
                    wheelId: this.wheelId
                }
            });
            this.t('myPrize');
        }
    }
});
</script>
<style>
.ax {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0bfb.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 0;
    top: -86rpx;
    width: 48rpx;
}
.ay {
    display: flex;
    flex-direction: row;
    justify-content: center;
    margin-bottom: 26rpx;
}
.ay .az {
    background: linear-gradient(180deg, #fffaf5, #ffe4bd);
    -webkit-background-clip: text;
    color: transparent;
    font-size: 44rpx;
    font-weight: 700;
    height: 44rpx;
    line-height: 44rpx;
    text-align: center;
    width: 528rpx;
}
.a1 {
    align-items: center;
    border: 2rpx solid rgba(255, 219, 182, 0.5);
    border-radius: 8rpx;
    color: #ffdbb6;
    display: flex;
    font-size: 26rpx;
    height: 46rpx;
    justify-content: center;
    position: absolute;
    right: 0rpx;
    top: 84rpx;
    width: 128rpx;
}
.a1,
.a2 {
    z-index: 1;
}
.a2 {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/8b3b.png.slim.png') no-repeat;
    background-size: 170rpx 176rpx;
    height: 176rpx;
    left: 406rpx;
    top: 114rpx;
    width: 170rpx;
}
.a2,
.a3 {
    position: relative;
}
.a3 {
    border-radius: 16rpx;
    height: 666rpx;
    width: 664rpx;
    z-index: 0;
}
.a3 .a4 {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/cc8f.png.slim.png') no-repeat;
    background-size: 546rpx 546rpx;
    height: 546rpx;
    left: 58rpx;
    top: 62rpx;
    width: 546rpx;
}
.a3 .a4,
.a3 .a5 {
    position: absolute;
}
.a3 .a5 {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/4125.png.slim.png') no-repeat;
    background-size: 664rpx 664rpx;
    height: 664rpx;
    left: 0;
    top: 0;
    width: 664rpx;
}
.a3 .a6 {
    align-items: flex-end;
    background: url('https://promotion.pddpic.com/promo/ktt/wx/3ac4.png.slim.png') no-repeat;
    background-size: 542rpx 302rpx;
    display: flex;
    flex-direction: row;
    height: 302rpx;
    justify-content: center;
    left: 60rpx;
    position: relative;
    top: -84rpx;
    width: 542rpx;
    z-index: -1;
}
.a3 .a7 {
    height: 664rpx;
    padding: 62rpx 60rpx 58rpx 58rpx;
    width: 664rpx;
    z-index: 2;
}
.a3 .a8 {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/c7d0.png.slim.png') no-repeat;
    background-size: 192rpx 246rpx;
    height: 246rpx;
    left: 50%;
    text-align: center;
    top: 322rpx;
    transform: translate(-50%, -50%);
    width: 192rpx;
    z-index: 10;
}
.a3 .a8,
.a3 .a9 {
    position: absolute;
}
.a3 .a9 {
    border-radius: 50%;
    height: 546rpx;
    left: 58rpx;
    overflow: hidden;
    top: 62rpx;
    transition: transform 4s cubic-bezier(0, 0.5, 0.44, 0.96);
    width: 546rpx;
}
.a3 .a9.a_ {
    transition: none;
}
.a3 .a- {
    height: 100%;
    position: relative;
    text-align: center;
    width: 100%;
}
.a3 .ba {
    height: 50%;
    top: 0;
    width: 51%;
}
.a3 .ba,
.a3 .bb {
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
}
.a3 .bb {
    height: 273rpx;
    width: 386rpx;
}
.a3 .bc {
    transform-origin: bottom;
}
.a3 .bc,
.a3 .bc .be {
    height: 100%;
    position: relative;
    width: 100%;
}
.a3 .bc .bf {
    height: 36rpx;
    left: 35%;
    left: 112rpx;
    line-height: 36rpx;
    top: 50rpx;
}
.a3 .bc .bf,
.a3 .bc .bg {
    color: #ff9748;
    font-size: 36rpx;
    font-weight: 600;
    position: absolute;
    width: 144rpx;
}
.a3 .bc .bg {
    height: 112rpx;
    left: 64rpx;
    top: 40rpx;
}
.a3 .bc .bh {
    left: 139rpx;
}
.a3 .bc .bh,
.a3 .bc .bi {
    height: 112rpx;
    position: absolute;
    top: 40rpx;
    width: 108rpx;
}
.a3 .bc .bi {
    left: 86rpx;
}
.a3 .bj {
    bottom: 0;
    color: #fff;
    font-size: 24rpx;
    font-weight: 400;
    height: 24rpx;
    line-height: 24rpx;
    margin-bottom: 50rpx;
    position: absolute;
    text-align: center;
}
</style>
