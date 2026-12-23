<template>
    <view>
        <v class="gew">
            <v class="gex" v-if="showCommisssionDetail">
                <v>帮卖佣金：通过帮我销售商品，赚取的商品佣金</v>
                <v>自提点佣金：通过我的自提点出货的团长，赚取的佣金</v>
                <v>推荐佣金：由小团长推荐新团长产生的帮卖佣金</v>
                <v>团长专属佣金：给特定帮卖团长设置的帮卖专属佣金</v>
            </v>
            <v class="dd">
                <v class="gey">
                    <v class="aia">
                        <text class="gez">{{ commissionText }}</text>
                        <text class="ge0">
                            ￥
                            <text>{{ actualCommission }}</text>
                        </text>
                    </v>
                    <v @tap.native.stop.prevent="navToDelivered" class="b9s" v-if="showLookdetail">
                        <text>查看详情</text>
                        <v class="d"></v>
                    </v>
                </v>
                <v class="e0b">
                    <v class="ge1">
                        <v class="ge2">
                            <text class="o_">￥{{ actualOrderHelpSellCommission }}</text>
                            <text>帮卖佣金</text>
                        </v>
                        <v class="ge2">
                            <text class="o_">￥{{ actualHelpSiteCommission }}</text>
                            <text>自提点佣金</text>
                        </v>
                    </v>
                    <v class="ge1">
                        <v class="ge2">
                            <text class="o_">￥{{ recHelpSellCommission }}</text>
                            <text>推荐佣金</text>
                        </v>
                        <v class="ge2">
                            <text class="o_">￥{{ extraCommissionAmount }}</text>
                            <text>团长专属佣金</text>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
export default {
    components: {
        a
    },
    data() {
        return {};
    },
    props: {
        commissionText: {
            default: '',
            type: String
        },
        actualCommission: {
            default: '0',
            type: String
        },
        actualOrderHelpSellCommission: {
            default: '0',
            type: String
        },
        actualHelpSiteCommission: {
            default: '0',
            type: String
        },
        showCommisssionDetail: {
            default: true,
            type: Boolean
        },
        recHelpSellCommission: {
            default: '0',
            type: String
        },
        extraCommissionAmount: {
            default: '0',
            type: String
        },
        showLookdetail: {
            type: Boolean,
            default: false
        }
    },
    methods: {
        navToDelivered() {
            this.$emit('navToDelivered');
        }
    },
    created: function () {}
};
</script>
<style>
.gew {
    padding: 0;
}
.gew .gex {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-bottom: 24rpx;
    padding: 32rpx;
}
.gew .dd,
.gew .gex {
    background: #fff;
}
.gew .gey {
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.gew .gey,
.gew .gey .aia {
    align-items: center;
    display: flex;
}
.gew .gey .gez {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
.gew .gey .ge0 {
    color: #ff6722;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 48rpx;
    margin-left: 16rpx;
}
.gew .gey .ge0 text {
    font-family: ktt-number;
    font-size: 48rpx;
}
.gew .gey .b9s {
    align-items: center;
    display: flex;
}
.gew .gey .b9s text {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
}
.gew .gey .b9s .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 12rpx;
    width: 24rpx;
}
.gew .e0b .ge1 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.gew .e0b .ge1,
.gew .e0b .ge2 {
    align-items: center;
    display: flex;
}
.gew .e0b .ge2 {
    flex: 0 0 50%;
    flex-direction: column;
    justify-content: center;
    padding: 32rpx 0;
}
.gew .e0b .ge2 text {
    color: #151516;
    font-size: 28rpx;
    line-height: 28rpx;
}
.gew .e0b .ge2 .o_ {
    font-weight: 500;
    line-height: 40rpx;
    margin-bottom: 8rpx;
}
.gew .e0b .ge2:nth-of-type(1) {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
}
</style>
