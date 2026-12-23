<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="freeChargeEntry" v-if="false">
            <e useNew log="7797818">
                <v @tap.native="hn($event, { tagId: 'freeChargeEntry' })" :class="'htx ' + (showFreeChargeEntry ? 'ht2' : '')" id="freeChargeEntry">
                    <v class="bs7">
                        <v class="a27">
                            服务费返还
                            <v class="ftm">
                                距离结束
                                <cx showDay @end="ho" :endTime="freeChargeInfo.expiredAt" :serverTime="freeChargeInfo.serverTime" v-if="freeChargeInfo.inDay"></cx>
                                <text v-else>{{ freeChargeInfo.leftTimeStr }}</text>
                            </v>
                        </v>
                        <v class="c0l">查看</v>
                        <v class="ev"></v>
                    </v>
                    <v class="c4h">
                        <v class="hty" v-if="freeChargeInfo.targetSalesAmount > 0">
                            <v class="ht0">
                                <text class="dl">本月销售额:</text>
                                <text class="di">¥</text>
                                <text class="km">{{ freeChargeInfo.curSalesAmountYuan }}</text>
                            </v>
                            <v class="ht1" v-if="freeChargeInfo.leftSaleAmount">
                                <text class="dl">还差金额:</text>
                                <text>¥</text>
                                <text>{{ freeChargeInfo.leftSaleAmountYuan }}</text>
                            </v>
                            <v class="ht1 bdg" v-else>暂已达标,请保持到月底</v>
                        </v>
                    </v>
                </v>
            </e>
        </block>
        <v class="htw" v-if="showFreeChargeEntry">
            <v class="t">
                <v class="xz">权益中心</v>
            </v>
            <!-- parse <template is="freeChargeEntry" :data="{showFreeChargeEntry:showFreeChargeEntry,freeChargeInfo:freeChargeInfo}" v-if="showFreeChargeEntry"></template> -->
            <block name="freeChargeEntry" v-if="showFreeChargeEntry">
                <e useNew log="7797818">
                    <v @tap.native="hn($event, { tagId: 'freeChargeEntry' })" :class="'htx ' + (showFreeChargeEntry ? 'ht2' : '')" id="freeChargeEntry">
                        <v class="bs7">
                            <v class="a27">
                                服务费返还
                                <v class="ftm">
                                    距离结束
                                    <cx showDay @end="ho" :endTime="freeChargeInfo.expiredAt" :serverTime="freeChargeInfo.serverTime" v-if="freeChargeInfo.inDay"></cx>
                                    <text v-else>{{ freeChargeInfo.leftTimeStr }}</text>
                                </v>
                            </v>
                            <v class="c0l">查看</v>
                            <v class="ev"></v>
                        </v>
                        <v class="c4h">
                            <v class="hty" v-if="freeChargeInfo.targetSalesAmount > 0">
                                <v class="ht0">
                                    <text class="dl">本月销售额:</text>
                                    <text class="di">¥</text>
                                    <text class="km">{{ freeChargeInfo.curSalesAmountYuan }}</text>
                                </v>
                                <v class="ht1" v-if="freeChargeInfo.leftSaleAmount">
                                    <text class="dl">还差金额:</text>
                                    <text>¥</text>
                                    <text>{{ freeChargeInfo.leftSaleAmountYuan }}</text>
                                </v>
                                <v class="ht1 bdg" v-else>暂已达标,请保持到月底</v>
                            </v>
                        </v>
                    </v>
                </e>
            </block>
        </v>
    </view>
</template>

<script>
import cx from '../../../../e/0/a';
import __wtu_imp_e from '../../../../e/b1/b';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    b: [
        (0, e.b$)({
            d: {
                showFreeChargeEntry: false,
                freeChargeInfo: {}
            },
            m: {
                hm: (0, e._)(function () {
                    var that = this;
                    return (0, e.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gameplay/query/subsidy/rights/mission/v2',
                                $e: true,
                                $c: true,
                                $s: true
                            })
                            .catch(e.e),
                        function (r) {
                            if (r && r.result) {
                                var { curMissionDigest: a, serverTimeTs: s, serverTime: i, isRisk: n } = r.result;
                                var { curSalesAmount: u = 0, targetSalesAmount: m = 0, expiredAt: h = 0, missionStatus: o } = a || {};
                                var l = Math.max(m - u, 0);
                                var c = parseInt(String(h / 1000));
                                var g = s - c;
                                that.setData({
                                    showFreeChargeEntry: m > 0 && 3 !== o && !n,
                                    freeChargeInfo: {
                                        inDay: g > 0 && g < 86400000,
                                        serverTime: i,
                                        expiredAt: h,
                                        leftTimeStr: e.N.timeSpan(s, c),
                                        curSalesAmount: u,
                                        leftSaleAmount: l,
                                        targetSalesAmount: m,
                                        curSalesAmountYuan: e.N.price(u, 100),
                                        leftSaleAmountYuan: e.N.price(l, 100),
                                        targetSalesAmountYuan: e.N.price(m, 100)
                                    }
                                });
                            }
                        }
                    );
                }),
                hn() {
                    this.$click({
                        page_el_sn: 7797819
                    });
                    (0, e.T)({
                        pageName: 'ktt_free_charge'
                    });
                },
                ho() {
                    this.hm();
                }
            }
        })
    ],
    p: {},
    d: {
        showMergeRightsEntry: false,
        exclusiveGrowthBarWidth: 654
    },
    m: {
        initData: (0, e._)(function () {
            return (0, e.a8)(Promise.all([this.hm()]));
        })
    }
});
</script>
<style>
@import '@/packageMain/pages/personCenter/d/b.css';
</style>
