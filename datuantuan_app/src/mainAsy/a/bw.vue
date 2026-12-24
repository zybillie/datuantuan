<template>
    <view>
        <c @close="close" :showClose="false" v-if="showPublicPraisePopup">
            <v class="a8v">
                <v class="gl"></v>
                <v class="dd">
                    <v class="t">
                        在快团团活跃的近万个供货团长中，只发放
                        <text>50个</text>
                        ，发放率不足1%
                    </v>
                    <a src="wx/d1e0" vClass="a8w"></a>
                    <v class="abi">*标签基于大数据自动计算，仅供参考，不代表快团团官方对此标签做出任何保证或承诺</v>
                </v>
                <v @tap.native="close" class="ha">知道了</v>
            </v>
        </c>
        <p show slow @close="close" v-else>
            <v class="a81" slot="body">
                <v class="a8x">
                    <v class="t">{{ nickname }}的帮卖口碑</v>
                    <v class="a8y">
                        <a mode="heightFix" :src="markInfo.icon" v-if="markInfo.icon"></a>
                        <swiper autoplay circular vertical class="a8z" duration="300" easingFunction="easeInOutCubic" interval="3000">
                            <swiper-item>
                                <div class="a80">
                                    已超越同期
                                    <text>{{ markInfo.rate }}</text>
                                    的团长
                                </div>
                            </swiper-item>
                            <swiper-item>
                                <div class="a80">
                                    <a src="wx/016a"></a>
                                    已开启订单保护期
                                </div>
                            </swiper-item>
                        </swiper>
                    </v>
                    <v @tap.native="close" class="bq"></v>
                </v>
                <v class="a83">受春节期间物流影响， 2月9日-2月27日期间口碑数据暂停更新，2月28日起恢复更新。</v>
                <v class="item a82">
                    <a src="wx/a2ef" vClass="gp"></a>
                    <v class="dl">发货快</v>
                    <v class="gn">
                        <text>{{ shpRto }}%</text>
                        的订单72小时内发货
                    </v>
                </v>
                <v class="item">
                    <a src="wx/3e4d" vClass="gp"></a>
                    <v class="dl">评价好</v>
                    <v class="gn">
                        <text>{{ posEvalRto }}%</text>
                        的团长给出好评
                    </v>
                </v>
                <v class="item">
                    <a src="wx/58e9" vClass="gp"></a>
                    <v class="dl">售后优</v>
                    <v class="gn">
                        优于
                        <text>{{ weightedCrtAfsRto }}%</text>
                        的团长
                    </v>
                </v>
                <v class="item">
                    <a src="wx/45bf" vClass="gp"></a>
                    <v class="dl">订单保护</v>
                    <v class="gn">已开通订单保护期</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        showPublicPraisePopup: [2, false],
        publicPraiseInfo: [
            3,
            {},
            function (t) {
                this.af5(t);
            }
        ]
    },
    d: {
        posEvalRto: 0,
        shpRto: 0,
        nickname: '',
        markInfo: {},
        weightedCrtAfsRto: 0
    },
    m: {
        close() {
            this.t('close');
        },
        af5(e) {
            var { posEvalRto: o = 0, shpRto: s = 0, weightedCrtAfsRto: a = 0, isComputed: i = false, nickname: p = '', markExtInfo: r, subType: n } = e;
            var h = ((0, t.f0)(r) || {}).subType || n;
            var l = (0, t.eK)(p, 12);
            this.s({
                posEvalRto: i ? o : parseFloat((100 * o).toFixed(1)),
                shpRto: i ? s : parseFloat((100 * s).toFixed(1)),
                nickname: p.length === l.length ? l : l + '...',
                markInfo: t.cp[h] || {},
                weightedCrtAfsRto: i ? a : parseFloat((100 * a).toFixed(1))
            });
        }
    }
});
</script>
<style>
.a8v {
    background: #fff;
    border-radius: 16rpx;
    position: relative;
    width: 580rpx;
}
.a8v .dd {
    padding: 72rpx 40rpx 30rpx;
}
.a8v .dd .t {
    color: #151516;
    font-size: 28rpx;
    line-height: 40rpx;
}
.a8v .dd .t text {
    color: #ff6722;
}
.a8v .dd .a8w {
    display: block;
    height: 292rpx;
    margin-top: 20rpx;
    width: 100%;
}
.a8v .dd .abi {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 36rpx;
    margin-top: 20rpx;
}
.a8v .ha {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #07c160;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 112rpx;
    justify-content: center;
    line-height: 1;
    width: 100%;
}
.a8v .gl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2e9a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 232rpx;
    left: 48rpx;
    position: absolute;
    top: -170rpx;
    width: 480rpx;
}
.a8x {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
    position: relative;
}
.a8x .t {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 1;
}
.a8x .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9f98.png.slim.png');
    height: 48rpx;
    position: absolute;
    right: 32rpx;
    top: 26rpx;
    width: 48rpx;
}
.a8x .bq,
.a8y {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.a8y {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fa79.png.slim.png');
    display: flex;
    height: 64rpx;
    margin-top: 24rpx;
    padding: 0 24rpx;
    width: 686rpx;
}
.a8y image {
    height: 32rpx;
    margin-right: 16rpx;
    width: auto;
}
.a8y .a8z {
    flex-grow: 1;
    height: 28rpx;
}
.a8y .a80 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
}
.a8y .a80 text {
    color: #151516;
    font-family: ktt-number;
    font-size: 28rpx;
}
.a8y .a80 image {
    height: 28rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.a81 {
    background: #fff;
}
.a81 .item {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 28rpx;
    line-height: 44rpx;
    padding: 30rpx 32rpx;
}
.a81 .item.a82 {
    border-top: none;
}
.a81 .item .gp {
    height: 36rpx;
    margin-top: 4rpx;
    width: 36rpx;
}
.a81 .item .dl {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    margin-left: 8rpx;
    width: 136rpx;
}
.a81 .item .gn {
    color: #58595b;
    max-width: 516rpx;
}
.a81 .item .gn text,
.a83 {
    color: #ff6722;
}
.a83 {
    align-items: center;
    background: #fff9e4;
    display: flex;
    font-size: 26rpx;
    line-height: 32rpx;
    padding: 24rpx;
    width: 100%;
}
</style>
