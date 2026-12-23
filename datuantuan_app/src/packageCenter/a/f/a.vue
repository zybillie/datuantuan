<template>
    <view>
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
                            近{{ lotteryInfo.daysConsumptionAmount.timeDiff }}天消费金额满{{ lotteryInfo.daysConsumptionAmount.consumptionAmountYuan }}元的团员中奖率提升{{
                                lotteryInfo.daysConsumptionAmount.multiple
                            }}倍；
                        </block>
                        <block v-else>无</block>
                    </text>
                </v>
            </v>
        </v>
    </view>
</template>

<style></style>
