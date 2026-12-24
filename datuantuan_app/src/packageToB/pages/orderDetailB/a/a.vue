<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="a5p">
                <v class="t">解冻规则</v>
                <v class="dd">
                    <v class="ai2" v-for="(item, index) in ORDER_FREEZE_TIP_MAP[freezeReason]" :key="index">
                        <text class="h1">{{ item.subTitle }}</text>

                        <text>{{ item.text }}</text>
                    </v>
                </v>
                <v @tap.native="close" class="lm">知道了</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/a');
var t = require('../../../../c');
var i = require('../../../c');
(0, t.p)({
    p: {
        freezeReason: [1]
    },
    d: {
        ORDER_FREEZE_TIP_MAP: e(
            e(
                e(
                    e(
                        e({}, i.c5.HEAD_CAPTAIN, [
                            {
                                subTitle: '【快递订单】满足以下任一条件解除限制：',
                                text: '1.订单发货满7天（部分发货订单以最迟发货时间计算）; 2.团员支付满15天; 3.保护期内团员确认收货。'
                            },
                            {
                                subTitle: '【同城配送/顾客自提/无需物流订单】满足以下任一条件解除限制：',
                                title: '1.团员支付满7天; 2.保护期内团员确认收货。'
                            }
                        ]),
                        i.c5.HIGH_AMOUNT_RISK_CAPTAIN,
                        [
                            {
                                subTitle: '订单满足以下任一条件解除限制：',
                                text: '1. 团员支付满180天；2.保护期内团员确认收货。'
                            }
                        ]
                    ),
                    i.c5.LOCAL_LIFE,
                    [
                        {
                            subTitle: '订单满足以下任一条件解除限制：',
                            text: '1.商品核销时间+3天；2.订单全额退款。'
                        }
                    ]
                ),
                i.c5.PRE_SALE,
                [
                    {
                        subTitle: '订单满足以下任一条件解除限制：',
                        text: '1.订单确认收货+3天；2.订单全额退款。'
                    }
                ]
            ),
            i.c5.WHOLESALER,
            [
                {
                    subTitle: '订单满足以下任一条件解除限制：',
                    text: '1.订单确认收货+3天；2.订单全额退款；3.订单支付满15天。'
                }
            ]
        )
    },
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.a5p {
    background: #fff;
    border-radius: 16rpx;
    color: #58595b;
    font-size: 28rpx;
    overflow: hidden;
    padding: 40rpx;
    width: 580rpx;
}
.a5p .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-bottom: 32rpx;
    text-align: center;
}
.a5p .dd {
    margin-bottom: 40rpx;
}
.a5p .dd .ai2 {
    font-size: 28rpx;
    line-height: 40rpx;
}
.a5p .dd .ai2:not(:last-child) {
    margin-bottom: 16rpx;
}
.a5p .dd .ai2 .h1 {
    color: #151516;
    font-weight: 700;
}
.a5p .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 100%;
}
</style>
