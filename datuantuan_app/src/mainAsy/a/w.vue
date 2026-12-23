<template>
    <view>
        <c useDefaultBg @close="close" closeType="inner">
            <v class="a4v">
                <v class="t">口碑等级预警</v>
                <v class="lq">
                    及时关注数据，防止
                    <a :src="womLvlImg"></a>
                    降级
                </v>
                <v class="a4w">
                    <v class="a4x a4y">
                        <v class="a4z a40">口碑指标</v>
                        <v class="a4z">当前数据</v>
                        <v class="a4z">{{ womLvlText }}要求</v>
                    </v>
                    <v class="a4x" v-if="needShpRto">
                        <v class="a4z a40">72小时发货率</v>
                        <v class="a4z a41">{{ shpRto }}%</v>
                        <v class="a4z">≥{{ needShpRto }}%</v>
                    </v>
                    <v class="a4x" v-if="needWeightedCrtAfsRto">
                        <v class="a4z a40">售后率排名</v>
                        <v class="a4z a41">前{{ weightedCrtAfsRto }}%</v>
                        <v class="a4z">前{{ needWeightedCrtAfsRto }}%</v>
                    </v>
                    <v class="a4x" v-if="needNgtiveScrRto">
                        <v class="a4z a40">团长差评率</v>
                        <v class="a4z a41">{{ ngtiveScrRto }}%</v>
                        <v class="a4z">≤{{ needNgtiveScrRto }}%</v>
                    </v>
                    <v class="a4x" v-if="needScrCnt">
                        <v class="a4z a40">评论数</v>
                        <v class="a4z a41">{{ scrCnt }}条</v>
                        <v class="a4z">≥{{ needScrCnt }}条</v>
                    </v>
                </v>
                <v @tap.native="tP" class="a42">前往查看</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
var o = {
    4: 'https://promotion.pddpic.com/promo/ktt/wx/7108.png.slim.png',
    1: 'https://promotion.pddpic.com/promo/ktt/wx/3506.png.slim.png',
    2: 'https://promotion.pddpic.com/promo/ktt/wx/8cc9.png.slim.png',
    3: 'https://promotion.pddpic.com/promo/ktt/wx/369d.png.slim.png'
};
var e = {
    4: '白银',
    1: '黄金',
    2: '铂金',
    3: '黑金'
};
function n(t) {
    return t ? parseFloat((100 * t).toFixed(2)) : 0;
}
(0, t.p)({
    p: {
        bizToastData: [
            3,
            {},
            function (t) {
                if (t) {
                    var { ngtiveScrRto: p, needNgtiveScrRto: i, needScrCnt: r, scrCnt: s, shpRto: d, needShpRto: c, womLvl: m, needWeightedCrtAfsRto: g, weightedCrtAfsRto: h } = t;
                    this.s({
                        womLvlImg: o[m],
                        shpRto: n(d),
                        needShpRto: n(c),
                        weightedCrtAfsRto: n(h),
                        needWeightedCrtAfsRto: n(g),
                        ngtiveScrRto: n(p),
                        needNgtiveScrRto: n(i),
                        scrCnt: s,
                        needScrCnt: r,
                        womLvlText: e[m]
                    });
                }
            }
        ]
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    d: {
        womLvlImg: '',
        womLvlText: '',
        scrCnt: null,
        needScrCnt: null,
        ngtiveScrRto: 0,
        weightedCrtAfsRto: 0,
        needWeightedCrtAfsRto: 0,
        shpRto: 0,
        needNgtiveScrRto: 0,
        needShpRto: 0
    },
    m: {
        close() {
            this.t('close');
        },
        tP() {
            this.close();
            (0, t.T)({
                pageName: 'ktt_help_sell_word_of_mouth'
            });
        }
    }
});
</script>
<style>
.a4v {
    padding: 40rpx;
}
.a4v .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.a4v .lq {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    justify-content: center;
    line-height: 42rpx;
    margin-top: 16rpx;
}
.a4v .lq image {
    height: 32rpx;
    margin: 0 4rpx;
    width: 128rpx;
}
.a4v .a4w {
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 24rpx;
}
.a4v .a4w .a4x {
    align-items: center;
    display: flex;
}
.a4v .a4w .a4x:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.a4v .a4w .a4x.a4y {
    background: rgba(0, 0, 0, 0.02);
}
.a4v .a4w .a4x.a4y .a4z {
    color: #151516;
}
.a4v .a4w .a4z {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 80rpx;
    justify-content: center;
    width: 146rpx;
}
.a4v .a4w .a4z:not(:first-child) {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
}
.a4v .a4w .a4z.a40 {
    width: 208rpx;
}
.a4v .a4w .a4z.a41 {
    color: #ff6722;
}
.a4v .a42 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 500rpx;
}
</style>
