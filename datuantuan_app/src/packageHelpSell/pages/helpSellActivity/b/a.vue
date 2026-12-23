<template>
    <view>
        <c @close="close" :showClose="false">
            <v class="hrr">
                <v @tap.native="close" class="bq"></v>
                <v class="hrs">{{ missionTitle }}</v>
                <v class="hrt">
                    <v class="bo4">
                        再帮卖
                        <text>{{ valueDiff }}</text>
                        团
                    </v>
                    <v class="esr">即可完成今日开团目标</v>
                </v>
                <v class="cpl">
                    <v class="hru" :style="'left: ' + (hadAchieveNumber - 62) + 'rpx'" v-if="doneValue > 0 && targetValue !== doneValue">
                        仅差{{ valueDiff }}团
                        <v class="gr"></v>
                    </v>
                    <v class="bbe" :style="'width: ' + totalProgressBarWidthRpx + 'rpx'">
                        <v class="hrv" :style="'width: ' + hadAchieveNumber + 'rpx'"></v>
                    </v>
                </v>
                <v @tap.native="close" class="c2f">继续帮卖</v>
                <v @tap.native="handleBack" class="dml">暂时退出</v>
            </v>
        </c>
    </view>
</template>

<script>
import __wtu_imp_c from '../../../../e/b4/e/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../c');
var a = require('../../../c');
require('../../../../n/bh/a');
(0, e.p)({
    p: {
        todayMission: [
            4,
            [],
            function (e) {
                this.Ih(e);
            }
        ]
    },
    d: {
        missionTitle: '',
        doneValue: 0,
        targetValue: 0,
        valueDiff: 0,
        hadAchieveNumber: 0,
        totalProgressBarWidthRpx: 516
    },
    m: {
        close() {
            this.t('close');
        },
        handleBack() {
            (0, e.dy)();
        },
        Ih(r) {
            var s = r.filter((e) => e.missionType === a.y.CREATE_GROUP_COUNT);
            var t = (0, e.k)(s, '[0].doneValue');
            var i = (0, e.k)(s, '[0].targetValue');
            var c = '今日已帮卖' + t + '团';
            if (t <= 10) {
                c += '，超过' + this.Ij(t) + '%的团长';
            }
            this.s({
                missionTitle: c,
                doneValue: t,
                targetValue: i,
                valueDiff: Math.ceil(i - t)
            });
            this.Ii({
                doneValue: t,
                targetValue: i
            });
        },
        Ii(e) {
            var { doneValue: a = 0, targetValue: r = 0 } = e;
            var { totalProgressBarWidthRpx: s } = this;
            var t = parseInt(String((s * a) / r), 10);
            this.s({
                hadAchieveNumber: t
            });
        },
        Ij(e) {
            var a = 0;
            switch (e) {
                case 1:
                    a = 7;
                    break;
                case 2:
                    a = 13;
                    break;
                case 3:
                    a = 17;
                    break;
                case 4:
                    a = 22;
                    break;
                case 5:
                    a = 27;
                    break;
                case 6:
                    a = 33;
                    break;
                case 7:
                    a = 36;
                    break;
                case 8:
                    a = 41;
                    break;
                case 9:
                    a = 44;
                    break;
                case 10:
                    a = 49;
            }
            return a;
        }
    }
});
</script>
<style>
.hrr {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8194.png.slim.png');
    display: flex;
    flex-direction: column;
    height: 1064rpx;
    position: relative;
    width: 750rpx;
}
.hrr,
.hrr .bq {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.hrr .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1b49.png');
    height: 48rpx;
    position: absolute;
    right: 104rpx;
    top: 280rpx;
    width: 48rpx;
}
.hrr .hrs {
    background-image: linear-gradient(118deg, #faf897, #febb54 59%, #fcc970);
    border-radius: 20rpx;
    color: #9d1618;
    font-size: 26rpx;
    height: 40rpx;
    line-height: 40rpx;
    margin-top: 194rpx;
    padding: 0 17rpx;
}
.hrr .hrs,
.hrr .hrt {
    font-weight: 700;
    text-align: center;
}
.hrr .hrt {
    color: #fff;
    font-size: 36rpx;
    height: 104rpx;
    line-height: 52rpx;
    margin-top: 72rpx;
    width: 369rpx;
}
.hrr .hrt .bo4 text {
    color: #fce37e;
}
.hrr .cpl {
    display: flex;
    justify-content: center;
    margin-top: 174rpx;
    position: relative;
    width: 570rpx;
}
.hrr .cpl .hru {
    background-color: #fcde6a;
    border-radius: 8rpx;
    color: #9d1618;
    font-size: 28rpx;
    height: 40rpx;
    left: 404rpx;
    line-height: 24rpx;
    padding: 6rpx;
    position: absolute;
    top: -60rpx;
}
.hrr .cpl .hru .gr {
    border: 16rpx solid transparent;
    border-top-color: #fcde6a;
    bottom: -25rpx;
    height: 0;
    left: 73rpx;
    position: absolute;
    width: 0;
}
.hrr .cpl .bbe {
    align-items: center;
    background-color: rgba(208, 14, 53, 0.96);
    border-radius: 16rpx;
    display: flex;
    height: 32rpx;
    overflow: hidden;
}
.hrr .cpl .bbe .hrv {
    background-image: linear-gradient(-43deg, #ffdd3c, #fcde6a);
    border: 4rpx solid #d0293b;
    border-radius: 16rpx;
    box-sizing: initial;
    height: 24rpx;
}
.hrr .c2f {
    align-items: center;
    background-image: linear-gradient(125deg, #ffcc4d 1%, #fae04b);
    border-radius: 8rpx;
    box-shadow: inset 0 2px 0 0 hsla(0, 0%, 100%, 0.66);
    color: #9d1618;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    margin-top: 76rpx;
    width: 516rpx;
}
.hrr .dml {
    color: hsla(0, 0%, 93%, 0.7);
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 24rpx;
}
</style>
