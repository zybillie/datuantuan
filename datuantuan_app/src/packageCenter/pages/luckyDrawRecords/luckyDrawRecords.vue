<template>
    <view>
        <r style="display: contents">
            <el usePlace title="中奖记录"></el>
            <v class="lucky-draw-wrapper">
                <ke
                    :canFetchDrawRecord="lotteryInfo.canFetchDrawRecord"
                    :drawMethod="lotteryInfo.drawMethod"
                    id="winRecords"
                    :lotteryId="lotteryInfo.lotteryId"
                    :lotteryStatsData="lotteryInfo.statsData"
                ></ke>
                <!-- parse <include src="../../a/f/a.wxml"></include> -->
                <block>
                    <v class="aiy ctt">
                        <v class="b4s ctp">
                            <text class="baf">奖品</text>
                            <block v-if="showWinCount">
                                <v class="ctq">
                                    还剩
                                    <text>{{ lotteryInfo.statsData.restPrizeQuantity }}</text>
                                    /{{ lotteryInfo.statsData.allPrizeQuantity }} 份
                                </v>
                                <v @tap.native="handleConfirm" class="aa">奖品核销</v>
                            </block>
                        </v>
                        <v class="ctr">
                            <kf :item="item" :itemClass="'bc ' + (index === 0 ? 'uh' : '')" :showWinCount="showWinCount" v-for="(item, index) in prizeList" :key="index"></kf>
                        </v>
                    </v>
                    <v class="aiy ctu">
                        <v class="b4s ctp">
                            <text class="baf">抽奖规则</text>
                        </v>
                        <v class="ctr">
                            <v class="vy">
                                <text class="lj">开奖方式</text>
                                <text class="lk">{{ LUCKY_DRAWING_METHODS_MAP[lotteryInfo.drawMethod].label }}</text>
                            </v>
                            <v class="vy">
                                <text class="lj">抽奖名称</text>
                                <text class="lk">{{ lotteryInfo.lotteryName || '默认活动名称' }}</text>
                            </v>
                            <v class="vy">
                                <text class="lj">抽奖资格</text>
                                <text class="lk">{{ LUCKY_DRAWING_JOIN_TYPE_MAP[lotteryInfo.participateUserType].label }}</text>
                            </v>
                            <v class="vy">
                                <text class="lj">总中奖率</text>
                                <text class="lk">
                                    {{ luckyRate }}%(
                                    <block v-if="lotteryInfo.winRateType === WIN_RATE_TYPE.EQUAL">所有奖品中奖率相同</block>
                                    <block v-else>每个奖品单独设置中奖率</block>
                                    )
                                </text>
                            </v>
                            <v class="vy">
                                <text class="lj">截止时间</text>
                                <text class="lk">{{ lotteryInfo.expiredAtStr }}</text>
                            </v>
                            <v class="vy">
                                <text class="lj">奖品总数</text>
                                <text class="lk">{{ prizeTotalCount }}</text>
                            </v>
                            <v class="vy">
                                <text class="lj">中奖加权规则</text>
                                <text class="lk">
                                    <block v-if="lotteryInfo.lotteryWeightedRuleCode === 1">
                                        近{{ lotteryInfo.daysConsumptionAmount.timeDiff }}天消费金额满{{
                                            lotteryInfo.daysConsumptionAmount.consumptionAmountYuan
                                        }}元的团员中奖率提升{{ lotteryInfo.daysConsumptionAmount.multiple }}倍；
                                    </block>
                                    <block v-else>无</block>
                                </text>
                            </v>
                        </v>
                    </v>
                </block>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var e = require('../../c');
(0, t.f_)({
    pageProperties: e.bz,
    data: {
        LUCKY_DRAWING_PLAYING_STYLE: e.bA,
        LUCKY_DRAWING_PLAYING_STYLE_MAP: e.bB,
        LUCKY_DRAWING_JOIN_TYPE: e.bs,
        LUCKY_DRAWING_METHODS_MAP: e.bu,
        LUCKY_DRAWING_JOIN_TYPE_MAP: e.bC,
        LUCKY_DRAWING_SHARE_CHANCE: e.bD,
        WIN_RATE_TYPE: e.bE,
        LUCKY_DRAWING_SHARE_CHANCE_MAP: e.bF,
        showWinCount: true,
        lotteryInfo: {
            lotteryId: ''
        },
        prizeList: [],
        prizeTotalCount: 0,
        luckyRate: 0
    },
    methods: {
        onSign() {
            (0, t.g2)();
            if (this.$query.lottery_id) {
                this.s({
                    'lotteryInfo.lotteryId': this.$query.lottery_id
                });
                this.DS();
            }
        },
        onPullDownRefresh: (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                Promise.all([
                    (0, t._)(function () {
                        var r = that.zpSelectComponent('#winRecords');
                        return (0, t.f)(r && r.resetData(), function (t) {}, !r);
                    })(),
                    that.DS()
                ]),
                function () {
                    setTimeout(uni.stopPullDownRefresh);
                }
            );
        }),
        DS: (0, t._)(function () {
            var that = this;
            var {
                lotteryInfo: { lotteryId: o }
            } = that;
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gameplay/lottery/bis/get_lottery_detail',
                        $c: true,
                        $s: true,
                        $e: true,
                        data: {
                            lotteryId: o
                        }
                    })
                    .catch(t.e),
                function (t) {
                    if (t && t.result) {
                        var { lotteryInfo: o = {}, lotteryPrizes: i = [] } = t.result;
                        var l = e.bG.sourceToView(o);
                        var n = 0;
                        var a = i.map((t) => ((n += +t.totalQuantity), e.bH.sourceToView(t)));
                        that.s({
                            lotteryInfo: l,
                            prizeList: a,
                            prizeTotalCount: n,
                            luckyRate: (0, e.bI)(a, l.winRateType, l.totalWinRateDecimal)
                        });
                    }
                }
            );
        }),
        handleConfirm() {
            (0, t.O)({
                url: t.L.luckyDrawConfirm,
                params: {
                    lottery_id: this.lotteryInfo.lotteryId
                }
            });
        }
    }
});
</script>
<style>
.aiy {
    background-color: #fff;
    line-height: 1;
    margin-top: 24rpx;
}
.aiy:first-child {
    margin-top: 0;
}
.aiy .b4s {
    min-height: 96rpx;
    padding: 0 32rpx;
}
.aiy .b4s:not(.ctp) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.aiy .b4s {
    align-items: center;
    display: flex;
}
.aiy .b4s .baf {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.aiy .b4s .ctq {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 28rpx;
    line-height: 32rpx;
    margin-left: 8rpx;
}
.aiy .b4s .ctq text {
    color: #58595b;
}
.aiy .b4s .aa {
    align-items: center;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    padding: 0 12rpx;
}
.aiy .ctr {
    padding: 0 32rpx;
}
.ctt .ctr,
.ctu .ctr {
    padding-bottom: 32rpx;
}
.bc {
    margin-top: 16rpx;
}
.bc.uh {
    margin-top: 0;
}
.vy {
    display: flex;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 24rpx;
}
.vy:first-child {
    margin-top: 0;
}
.vy .lj {
    color: #58595b;
    flex-shrink: 0;
    width: 244rpx;
}
.vy .lk {
    color: #151516;
    flex-grow: 1;
}
</style>
