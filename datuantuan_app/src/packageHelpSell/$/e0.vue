<template>
    <view>
        <p show slow @close="close">
            <v class="a3x" slot="body">
                <a @tap.native="close" src="wx/3331" vClass="bq"></a>
                <v class="a3y">
                    <v class="d1">{{ startTime }}-{{ endTime }}</v>
                    <v class="a3z">
                        <v class="a30" v-if="aftrgrpRatio !== null">
                            <v class="apx">
                                <v class="j2">30天帮卖复团率{{ aftrgrpRatio }}%</v>
                                <v :class="'a31 ' + (aftrgrpRatio >= lastAftrgrpRatio ? '' : 'a32')" v-if="aftrgrpRatioDymc !== null">
                                    较上周
                                    <block v-if="aftrgrpRatioDymc">
                                        <v class="acv"></v>
                                        {{ aftrgrpRatioDymc }}%
                                    </block>
                                    <block v-else>无变化</block>
                                </v>
                            </v>
                            <v class="q4">
                                <v class="ah-">本周 {{ aftrgrpRatio }}%</v>
                                <v class="ah-" v-if="lastAftrgrpRatio !== null">上周 {{ lastAftrgrpRatio }}%</v>
                            </v>
                            <v class="f1">
                                <a src="wx/f678"></a>
                                你超越了
                                <text>{{ aftrgrpRatioDist }}%</text>
                                的同期团长！加油！
                            </v>
                        </v>
                        <v class="a30">
                            <v class="apx">
                                <v class="j2">即将流失团长{{ runOffUsrCnt }}人</v>
                                <v :class="'a31 ' + (runOffUsrCnt >= lastRunOffUsrCnt ? '' : 'a32')">
                                    较上周
                                    <block v-if="runOffUsrCntDymc">
                                        <v class="acv"></v>
                                        {{ runOffUsrCntDymc }}
                                    </block>
                                    <block v-else>无变化</block>
                                </v>
                            </v>
                            <v class="q4">
                                <v class="ah-">本周 {{ runOffUsrCnt }}人</v>
                                <v class="ah-">上周 {{ lastRunOffUsrCnt }}人</v>
                            </v>
                        </v>
                        <v class="a30">
                            <v class="apx">
                                <v class="j2">下降需关注团长{{ dclnHsellUsrCnt }}人</v>
                                <v :class="'a31 ' + (dclnHsellUsrCnt >= lastDclnHsellUsrCnt ? '' : 'a32')" v-if="dclnHsellUsrCntDymc !== null">
                                    较上周
                                    <block v-if="dclnHsellUsrCntDymc">
                                        <v class="acv"></v>
                                        {{ dclnHsellUsrCntDymc }}
                                    </block>
                                    <block v-else>无变化</block>
                                </v>
                            </v>
                            <v class="q4">
                                <v class="ah-">本周 {{ dclnHsellUsrCnt }}人</v>
                                <v class="ah-" v-if="dclnHsellUsrCntDymc !== null">上周 {{ lastDclnHsellUsrCnt }}人</v>
                            </v>
                        </v>
                        <v class="a30">
                            <v class="apx">
                                <v class="j2">高粘性团长{{ highVscstyHsellUsrCnt }}人</v>
                                <v :class="'a31 ' + (highVscstyHsellUsrCnt >= lastHighVscstyHsellUsrCnt ? '' : 'a32')" v-if="highVscstyHsellUsrCntDymc !== null">
                                    较上周
                                    <block v-if="highVscstyHsellUsrCntDymc">
                                        <v class="acv"></v>
                                        {{ highVscstyHsellUsrCntDymc }}
                                    </block>
                                    <block v-else>无变化</block>
                                </v>
                            </v>
                            <v class="q4">
                                <v class="ah-">本周 {{ highVscstyHsellUsrCnt }}人</v>
                                <v class="ah-" v-if="highVscstyHsellUsrCntDymc !== null">上周 {{ lastHighVscstyHsellUsrCnt }}人</v>
                            </v>
                        </v>
                        <v class="a30">
                            <v class="apx">
                                <v class="j2">新增帮卖团长{{ newHsellUsrCnt }}人</v>
                                <v :class="'a31 ' + (newHsellUsrCnt >= lastNewHsellUsrCnt ? '' : 'a32')" v-if="newHsellUsrCntDymc !== null">
                                    较上周
                                    <block v-if="newHsellUsrCntDymc">
                                        <v class="acv"></v>
                                        {{ newHsellUsrCntDymc }}
                                    </block>
                                    <block v-else>无变化</block>
                                </v>
                            </v>
                            <v class="q4">
                                <v class="ah-">本周 {{ newHsellUsrCnt }}人</v>
                                <v class="ah-" v-if="newHsellUsrCntDymc !== null">上周 {{ lastNewHsellUsrCnt }}人</v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="jr">
                    <a src="wx/3a43" vClass="gr"></a>
                    <v @tap.native="tF" class="btn">去提升数据</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import __wtu_imp_t from '../../e/b4/a/a';
import p from '../../e/b7/c';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        weekReportData: [
            3,
            {},
            function (t) {
                if (t) {
                    this.initData(t);
                }
            }
        ]
    },
    d: {},
    lifetimes: {
        attached() {
            this.$impr({
                page_el_sn: 8492309
            });
        }
    },
    m: {
        initData(s) {
            var {
                week: l,
                aftrgrpRatio: r,
                aftrgrpRatioDymc: e,
                aftrgrpRatioDist: a,
                highVscstyHsellUsrCnt: n,
                runOffUsrCntDymc: i,
                newHsellUsrCnt: c,
                dclnHsellUsrCntDymc: o,
                newHsellUsrCntDymc: f,
                dclnHsellUsrCnt: h,
                highVscstyHsellUsrCntDymc: m,
                runOffUsrCnt: C
            } = s || {};
            var U = r - e;
            this.s({
                startTime: t.N.formatTime(l, 'YYYY/MM/dd'),
                endTime: t.N.formatTime(l + 604800 - 1, 'YYYY/MM/dd'),
                aftrgrpRatio: r ? parseFloat((100 * r).toFixed(1)) : r,
                aftrgrpRatioDymc: e ? Math.abs(+(100 * e).toFixed(1)) : e,
                lastAftrgrpRatio: null !== e ? parseFloat((100 * U).toFixed(1)) : null,
                aftrgrpRatioDist: a ? parseFloat((100 * a).toFixed(1)) : a,
                runOffUsrCnt: C,
                runOffUsrCntDymc: Math.abs(i),
                lastRunOffUsrCnt: C - i,
                dclnHsellUsrCnt: h,
                dclnHsellUsrCntDymc: Math.abs(o),
                lastDclnHsellUsrCnt: h - o,
                highVscstyHsellUsrCnt: n,
                highVscstyHsellUsrCntDymc: Math.abs(m),
                lastHighVscstyHsellUsrCnt: n - m,
                newHsellUsrCnt: c,
                newHsellUsrCntDymc: Math.abs(f),
                lastNewHsellUsrCnt: c - f
            });
        },
        tF() {
            this.$click({
                page_el_sn: 8492310
            });
            this.t('promote');
        },
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.a3x {
    background: #fff;
    border-radius: 24rpx 24rpx 0 0;
    position: relative;
}
.a3x .bq {
    height: 50rpx;
    position: absolute;
    right: 32rpx;
    top: 32rpx;
    width: 48rpx;
}
.a3x .a3y {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9c48.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 1072rpx;
    padding-top: 120rpx;
    width: 750rpx;
}
.a3x .a3y .d1 {
    color: #fff;
    font-size: 26rpx;
    font-weight: 700;
    line-height: 1;
    padding: 0 40rpx;
}
.a3x .a3y .a3z {
    background: #fff;
    border-radius: 24rpx;
    margin: 28rpx auto 0;
    padding: 48rpx 40rpx;
    width: 710rpx;
}
.a3x .a3y .a3z .a30 {
    margin-top: 60rpx;
}
.a3x .a3y .a3z .a30:first-child {
    margin-top: 0;
}
.a3x .a3y .a3z .apx {
    align-items: center;
    display: flex;
}
.a3x .a3y .a3z .apx .j2 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.a3x .a3y .a3z .apx .a31 {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 24rpx;
    font-weight: 700;
    line-height: 1;
    margin-left: 12rpx;
}
.a3x .a3y .a3z .apx .a31 .acv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0f4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 22rpx;
    margin: 0 4rpx;
    width: 22rpx;
}
.a3x .a3y .a3z .apx .a31.a32 {
    color: var(--theme-color-green, #07c160);
}
.a3x .a3y .a3z .apx .a31.a32 .acv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d03a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 22rpx;
    width: 22rpx;
}
.a3x .a3y .a3z .q4 {
    align-items: center;
    display: flex;
    margin-top: 20rpx;
}
.a3x .a3y .a3z .q4 .ah- {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-right: 32rpx;
}
.a3x .a3y .a3z .f1 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 28rpx;
    color: #58595b;
    display: inline-flex;
    font-size: 26rpx;
    height: 58rpx;
    line-height: 1;
    margin-top: 20rpx;
    padding: 0 24rpx;
}
.a3x .a3y .a3z .f1 image {
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.a3x .a3y .a3z .f1 text {
    color: #ff6722;
}
.a3x .jr {
    background: #fff;
    margin-top: -100rpx;
    padding: 24rpx;
    position: relative;
}
.a3x .jr .gr {
    height: 40rpx;
    position: absolute;
    right: 70rpx;
    top: 4rpx;
    width: 224rpx;
}
.a3x .jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
</style>
