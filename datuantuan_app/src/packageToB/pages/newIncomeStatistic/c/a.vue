<template>
    <view>
        <v class="gom gqm">
            <v class="gon">
                <v class="gqg">复制帮卖佣金分析</v>
                <v @tap.native="nvToCommissionDetail" class="goo">
                    <v class="gop">查看</v>
                    <v class="goq"></v>
                </v>
            </v>
            <v class="go-">
                <v class="gor">
                    <v class="gos">
                        <v class="got">帮卖收入</v>
                        <v class="gou">
                            <text class="gov">¥</text>
                            {{ incomeAnalysis.helpSellCommissionIn || 0 }}
                        </v>
                    </v>
                </v>
                <v class="goz">
                    <v class="go1">
                        <v class="go2">{{ participationAnalysis.orderCount || 0 }}</v>
                        <v class="go4">跟团订单数</v>
                    </v>
                    <v class="go1">
                        <v class="go2">{{ participationAnalysis.orderTotAmtYuan || 0 }}</v>
                        <v class="go4">订单总金额</v>
                    </v>
                    <v class="go1" v-if="participationAnalysis.supplyType === SUPPLY_TYPE.FIXED">
                        <v class="go2">{{ participationAnalysis.rateRange || 0 }}%</v>
                        <v class="go4">当前佣金比例</v>
                    </v>
                    <v class="go1" v-else>
                        <v class="go2">{{ participationAnalysis.deltaPriceRange || 0 }}</v>
                        <v class="go4">当前佣金</v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<style></style>
