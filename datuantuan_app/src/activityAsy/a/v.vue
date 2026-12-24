<template>
    <view>
        <c @close="closeDialog" :showClose="false" styles="top: 31%;  transform: translate(-50%, 0);">
            <v @tap.native="closeDialog" class="ax"></v>
            <v class="az">{{ lwStatus == 1 && times == 0 ? '去下单获得抽奖机会' : lwShowStatus[lwStatus] }}</v>
            <a :externalStyle="'z-index: ' + (pressUrlStatus ? 1 : 0)" src="wx/4ef4" vClass="he"></a>
            <a src="wx/deb8" vClass="he"></a>
            <v class="hf">
                <v @tap.native="kY" class="a1">{{ selfMock ? '奖品预览' : '我的奖品' }}</v>
                <v class="hg">
                    当前剩余
                    <text class="hh">{{ localTimes || 0 }}</text>
                    次抽奖机会
                </v>
                <v class="hn">
                    <v class="hm">
                        <v class="ho" v-for="(boxItem, index) in boxStatus" :key="index">
                            <v
                                class="hp"
                                id="wheel-boxs-container"
                                :style="
                                    'top: ' +
                                    (isStart
                                        ? -(prizeTargetMap[index] * goodsInterval + goodsInterval * (prizeCount < 3 ? 3 : prizeCount) * (cycleCount - 2)) + 'rpx'
                                        : -goodsInterval * (index + 1) + 'rpx') +
                                    '; transition-property: ' +
                                    (isStart ? 'all' : 'none') +
                                    '; transition-delay: ' +
                                    ((index + 1) * 150 + 'ms') +
                                    ';'
                                "
                            >
                                <a :src="item" vClass="fj" v-for="(item, index1) in prizeGoodsImgs[index]" :key="index1"></a>
                            </v>
                        </v>
                    </v>
                    <v
                        class="hl"
                        :style="
                            'background: url(' +
                            (coverImg ? 'https://promotion.pddpic.com/promo/ktt/wx/e3d9.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/29aa.png.slim.png') +
                            '); background-size: cover'
                        "
                    ></v>
                </v>
                <v class="start-box">
                    <v @tap.native="ln" class="hk"></v>
                </v>
                <v class="hi">快来抽奖吧，专属大奖等你来拿～</v>
                <slot name="bottom"></slot>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../c');
var e = require('../$/ij');
var i = require('../$/g6');
var r = {
    empty2: 'https://promotion.pddpic.com/promo/ktt/wx/80da.png.slim.png',
    empty1: 'https://promotion.pddpic.com/promo/ktt/wx/d646.png.slim.png',
    1: 'https://promotion.pddpic.com/promo/ktt/wx/ac54.png.slim.png',
    2: 'https://promotion.pddpic.com/promo/ktt/wx/12bb.png.slim.png',
    3: 'https://promotion.pddpic.com/promo/ktt/wx/07a0.png.slim.png',
    4: 'https://promotion.pddpic.com/promo/ktt/wx/2dc4.png.slim.png'
};
(0, t.p)({
    options: {
        multipleSlots: true
    },
    p: {
        times: [
            1,
            0,
            function (t) {
                if (t) {
                    this.s({
                        localTimes: t
                    });
                }
            }
        ],
        wheelId: [0, ''],
        lwStatus: [1, 1],
        prizeCount: [1, 1],
        lwPrizelist: [
            4,
            [],
            function (t) {
                if (t && t.length) {
                    this.lm(t);
                }
            }
        ],
        status: [1, t.M.DOING],
        selfMock: [2, false]
    },
    d: {
        isStart: false,
        localTimes: 0,
        coverImg: false,
        goodsInterval: 90,
        pressUrlStatus: false,
        dialogId: 1,
        lwShowStatus: i.l,
        cycleCount: 13,
        prizeTargetMap: {},
        prizeGoodsImgs: {},
        boxStatus: [0, 1, 2],
        prizeInfo: {}
    },
    lifetimes: {
        attached() {
            this.ll();
        }
    },
    m: {
        ll() {
            var e = uni.createSelectorQuery().in(this);
            e.select('#wheel-boxs-container').boundingClientRect();
            e.exec((e) => {
                var { prizeCount: i } = this;
                var r = (0, t.k)(e, '0.height');
                r = (0, t.ab)(r);
                if ((r /= 13 * (i < 3 ? 3 : i))) {
                    this.s({
                        goodsInterval: r
                    });
                }
            });
        },
        lm(t) {
            if (void 0 === t) {
                t = [];
            }
            var e = {};
            if (t.length) {
                if (1 === t.length) {
                    var i = t[0];
                    e = {
                        0: [r[i.prizeType], r.empty2, r.empty1],
                        1: [r[i.prizeType], r.empty2, r.empty1],
                        2: [r[i.prizeType], r.empty2, r.empty1]
                    };
                } else {
                    var o = [];
                    if (2 === t.length) {
                        var s = t[0];
                        var a = t[1];
                        o = [r[s.prizeType], r[a.prizeType], r.empty1];
                    } else {
                        t.forEach((t) => {
                            o.push(r[t.prizeType]);
                        });
                    }
                    e = {
                        0: o,
                        1: o,
                        2: o
                    };
                }
                for (
                    var p = {
                            0: [],
                            1: [],
                            2: []
                        },
                        l = 0;
                    l < 13;
                    l++
                ) {
                    Object.keys(e).forEach((t) => {
                        p[t] = p[t].concat(e[t]);
                    });
                }
                this.s({
                    prizeGoodsImgs: p
                });
            }
        },
        ln: (0, t._)(function () {
            var that = this;
            var { isStart: i, localTimes: r, lwStatus: o, selfMock: s } = that;
            if (i || 1 !== o || r < 1) {
                return r < 1 && 1 === o
                    ? void that.t('rollingEnd', {
                          prizeLevel: 0,
                          noChance: true
                      })
                    : void 0;
            }
            try {
                uni.vibrateShort({
                    type: 'medium'
                });
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
            }
            return (0, t.d)(
                function () {
                    if (!s) {
                        return (0, t.f)(that.kT(), function (i) {
                            if (i) {
                                var r = ((0, t.k)(that, 'prizeInfo.prizeLevel') || 0) - 1;
                                that.rollUp({
                                    luckyNum: r
                                });
                                (0, t.K)({
                                    type: 'rotate_lucky_wheel',
                                    tags: {
                                        rotateLuckyWheel: 'slotMachine'
                                    }
                                });
                            } else {
                                that.s({
                                    isStart: false,
                                    lwStatus: 999
                                });
                                (0, t.h)({
                                    title: '暂不可抽奖',
                                    icon: 'none',
                                    image: '',
                                    duration: 1500
                                });
                            }
                        });
                    }
                    var { prizeCount: i } = that;
                    var r = that.lo(i + 2);
                    if (r > i) {
                        r = 0;
                    }
                    that.s({
                        prizeInfo: {
                            prizeLevel: r
                        }
                    });
                    that.rollUp({
                        luckyNum: r - 1
                    });
                },
                function () {
                    that.s({
                        pressUrlStatus: true,
                        localTimes: --that.localTimes,
                        isStart: true
                    });
                }
            );
        }),
        closeDialog() {
            if (this.isStart) {
                return false;
            }
            this.t('close');
        },
        lo: (t) => Math.ceil(Math.random() * t),
        lp(t) {
            var e = [];
            var i = {};
            for (t = t > 3 ? t : 3; e.length < 3; ) {
                var r = this.lo(t);
                if (-1 === e.indexOf(r)) {
                    e.push(r);
                }
                e.forEach((t, e) => {
                    i[e] = t;
                });
            }
            return i;
        },
        rollUp(t) {
            var { luckyNum: e = -1 } = void 0 === t ? {} : t;
            var { prizeCount: i } = this;
            var r = this.lp(i);
            var o = {
                0: e,
                1: e,
                2: e
            };
            e < 0
                ? this.s({
                      prizeTargetMap: r
                  })
                : this.s({
                      prizeTargetMap: o
                  });
            var s = null;
            setTimeout(() => {
                s = setInterval(() => {
                    this.s({
                        coverImg: !this.coverImg
                    });
                }, 150);
            }, 2950);
            setTimeout(() => {
                this.s({
                    isStart: false
                });
                if (s) {
                    clearInterval(s);
                }
                this.t('rollingEnd', this.prizeInfo);
                this.s({
                    pressUrlStatus: false,
                    coverImg: false
                });
            }, 3700);
        },
        kT: (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                (0, e.l)({
                    data: {
                        wheel_id: that.wheelId
                    }
                }).catch(t.e),
                function (e) {
                    var r = (0, t.k)((e = e || {}), 'result.rotateStatus');
                    var o = (0, t.k)(e, 'result.prizeInfo');
                    that.s({
                        prizeInfo: o || {}
                    });
                    return !![1, 2].includes(r) && e;
                }
            );
        }),
        kY() {
            if (this.isStart) {
                return false;
            }
            this.t('myPrize');
        }
    }
});
</script>
<style>
.he {
    height: 766rpx;
    width: 640rpx;
}
.az,
.he {
    position: absolute;
}
.az {
    background: linear-gradient(180deg, #fffaf5, #ffe4bd);
    -webkit-background-clip: text;
    background-repeat: no-repeat;
    background-size: contain;
    color: transparent;
    font-size: 44rpx;
    font-weight: 700;
    height: 44rpx;
    line-height: 44rpx;
    text-align: center;
    top: -166rpx;
    width: 528rpx;
    width: 100%;
}
.hf {
    height: 766rpx;
    margin: auto;
    position: relative;
    width: 640rpx;
    z-index: 10;
}
.hf .a1 {
    align-items: center;
    border: 2rpx solid rgba(255, 219, 182, 0.5);
    border-radius: 8rpx;
    color: #ffdbb6;
    display: flex;
    font-size: 26rpx;
    height: 46rpx;
    justify-content: center;
    right: 24rpx;
    top: -78rpx;
    width: 128rpx;
    z-index: 1;
}
.hf .a1,
.hf .hg {
    position: absolute;
}
.hf .hg {
    color: hsla(0, 0%, 100%, 0.8);
    font-size: 24rpx;
    height: 54rpx;
    line-height: 54rpx;
    text-align: center;
    top: 6rpx;
    width: 621rpx;
}
.hf .hg .hh {
    color: #ffc601;
    font-size: 30rpx;
    font-weight: 500;
    height: 30rpx;
    line-height: 30rpx;
}
.hf .hi {
    bottom: 370rpx;
    color: hsla(0, 0%, 100%, 0.6);
    font-size: 24rpx;
    line-height: 46rpx;
    text-align: center;
    width: 610rpx;
}
.hf .hi,
.hf .hk {
    position: absolute;
}
.hf .hk {
    bottom: 0;
    height: 270rpx;
    left: 204rpx;
    width: 200rpx;
}
.hf .hl,
.hf .hm {
    height: 180rpx;
    position: absolute;
    width: 394rpx;
}
.hf .hm {
    align-items: flex-start;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 50rpx 10rpx 0;
}
.hf .hn {
    height: 180rpx;
    margin-left: 108rpx;
    overflow: hidden;
    position: absolute;
    top: 118rpx;
    width: 394rpx;
}
.hf .hn .ho {
    height: 80rpx;
    width: 80rpx;
}
.hf .hn .ho .hp {
    display: flex;
    flex-direction: column;
    position: relative;
    transition-duration: 2.5s;
    transition-timing-function: ease-in-out;
}
.hf .hn .ho .hp .fj {
    height: 80rpx;
    margin-bottom: 10rpx;
    width: 80rpx;
}
.ax {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0ca9.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 48rpx;
    top: -260rpx;
    width: 48rpx;
}
</style>
