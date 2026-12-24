<template>
    <view>
        <e useNew :log="isIndex ? 7992841 : 7992889" v-if="fifthGameRank.hasSupplyEntry && fifthGameRank.status === 30">
            <v @tap.native="n8" class="bw6 bw7 wrap-class">
                <v class="c7v" v-if="fifthGameRank.leaderSalesData.diffGmvYuan || fifthGameRank.leaderSalesData.currBonusYuan || fifthGameRank.leaderSalesData.nextStageBonusYuan">
                    <block v-if="!fifthGameRank.hasAdmissionTicket">
                        <text>再卖</text>
                        <text class="bw8 a5d">¥</text>
                        <text class="bw- bw8 dj">{{ fifthGameRank.leaderSalesData.diffGmvYuan }}</text>
                        <text class="bw_">即可解锁活动入场券</text>
                    </block>
                    <block v-else-if="fifthGameRank.leaderSalesData.nextStageBonusYuan === 0">
                        奖金涨至
                        <text class="bw8 dj bw-">{{ fifthGameRank.leaderSalesData.currBonusYuan }}</text>
                        ,恭喜您全部解锁！
                    </block>
                    <block v-else>
                        <text>再卖</text>
                        <text class="bw8 a5d">¥</text>
                        <text class="bw- bw8 dj">{{ fifthGameRank.leaderSalesData.diffGmvYuan }}</text>
                        <text class="bw_">奖金涨至</text>
                        <text class="bw8 a5d">¥</text>
                        <text class="bw- bw8 dj">{{ fifthGameRank.leaderSalesData.nextStageBonusYuan }}</text>
                    </block>
                </v>
            </v>
        </e>
    </view>
</template>

<script>
import __wtu_imp_e from '../../../e/b1/b';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    externalClasses: ['wrap-class'],
    pageLifetimes: {
        show() {
            this.initData();
        }
    },
    b: [
        (0, e.bI)({
            mapState: {
                fifthGameRank: e.fK
            }
        })
    ],
    d: {
        isIndex: false
    },
    m: {
        initData() {
            var a;
            var t = (null === (a = this.$currentPage) || void 0 === a ? void 0 : a.pageProperties.page_name) === e.bA.page_name;
            this.s({
                isIndex: t
            });
            this.$baseRequest({
                url: '/api/ktt_gameplay/season/sales_rank/entry/query',
                $c: true,
                noNeedProxy: !!t
            }).then((a) => {
                var {
                    result: {
                        hasSupplyEntry: t,
                        hasEntry: s,
                        conference: n,
                        status: r,
                        hasAdmissionTicket: i,
                        leaderSalesData: { currGmv: u = 0, nextStageGmv: c = 0, currBonus: o, nextStageBonus: p } = {}
                    }
                } = a;
                (0, e.b5)(
                    (0, e.fI)({
                        fifthGameRank: {
                            hasSupplyEntry: s || t,
                            status: r,
                            hasAdmissionTicket: i,
                            conferenceYuan: [0, 10, 15, 50, 50][n || 0],
                            leaderSalesData: {
                                diffGmvYuan: (0, e.fJ)((c - u || 0) / 100, true),
                                currGmvYuan: Math.round(e.N.price(u, 100)),
                                nextStageGmvYuan: Math.round(e.N.price(c, 100)),
                                currBonusYuan: Math.round(e.N.price(o, 100)),
                                nextStageBonusYuan: Math.round(e.N.price(p, 100))
                            }
                        }
                    })
                );
            });
        },
        n8() {
            var { isIndex: a } = this;
            this.$click({
                page_el_sn: a ? 7992841 : 7992889
            });
            (0, e.O)({
                url: e.L.summerRankActivity,
                params: a
                    ? {
                          scene_user_no: (0, e.ae)()
                      }
                    : {}
            });
        }
    }
});
</script>
<style>
.bw6 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f74a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    color: #fff;
    font-size: 28rpx;
    height: 168rpx;
    line-height: 1;
    margin: 24rpx auto 20rpx;
    padding: 94rpx 0 0 24rpx;
    position: relative;
    width: 702rpx;
}
.bw6.bw7 {
    padding-left: 38rpx;
}
.bw6 .a5d {
    font-weight: 700;
}
.bw6 .dj {
    font-family: ktt-number;
}
.bw6 .bw8 {
    color: #fff700;
}
.bw6 .bw_ {
    margin-left: 8rpx;
}
.bw6 .bw- {
    font-size: 38rpx;
}
</style>
