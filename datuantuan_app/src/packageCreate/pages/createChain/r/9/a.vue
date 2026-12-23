<template>
    <view>
        <v @tap.native="handleSettingIgnoreVip" class="dot d0q" v-if="vipOpend && activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER && activityType !== SHRAE_HELP_SELL">
            <text class="bfw">会员折扣范围设置</text>
            <v class="dym">
                <text class="cyy" v-if="vipDiscountGoodsRangeType === VIP_DISCOUNT_GOODS_RANGE_TYPE.ALL">
                    {{ isLotteryChain ? '抽奖商品参与会员折扣' : '全部商品参与会员折扣' }}
                </text>
                <text class="cyy" v-else-if="vipDiscountGoodsRangeType === VIP_DISCOUNT_GOODS_RANGE_TYPE.NO">
                    {{ isLotteryChain ? '抽奖商品不参与会员折扣' : '全部商品均不参与会员折扣' }}
                </text>
                <text class="cyy" v-else>部分商品参与会员折扣</text>
                <v class="d"></v>
            </v>
        </v>
    </view>
</template>

<style></style>
