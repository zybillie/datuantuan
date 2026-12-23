<template>
    <view>
        <v @tap.native.stop.prevent="handleSwitch" class="aop" v-if="isInHeader">
            {{ statusInfo.text }}
            <v class="aoq" v-if="supplyAndPurchaseStatus">{{ supplyAndPurchaseStatus }}</v>
            <v class="aor" v-if="canSwitch"></v>
        </v>
        <block v-else>
            <v class="aos" v-if="statusTips">
                <block v-if="preTips">
                    {{ preTips }}
                    <v class="h9"></v>
                </block>
                {{ statusTips }}
            </v>
        </block>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        isInHeader: [2, false],
        orderStatus: [
            1,
            t.U.PAY,
            function (t) {
                var r = this.ro(t);
                this.s({
                    statusInfo: r
                });
            }
        ],
        statusTips: [0, ''],
        supplyAndPurchaseStatus: [0, ''],
        preTips: [0, ''],
        canSwitch: [2, false]
    },
    d: {
        ORDER_STATUS: t.U,
        statusInfo: {}
    },
    m: {
        handleSwitch() {
            var { canSwitch: t, statusInfo: r } = this;
            if (t) {
                this.t('onSwitch', r);
            }
        },
        ro(r) {
            switch (r) {
                case t.U.TO_PAY:
                    return {
                        text: '未支付',
                        url: (0, t.u)('wx/0245')
                    };
                case t.U.PAY:
                    return {
                        text: '已支付',
                        url: (0, t.u)('wx/0245')
                    };
                case t.U.SHIP:
                    return {
                        text: '已发货',
                        url: (0, t.u)('wx/c147')
                    };
                case t.U.PICK:
                    return {
                        text: '已提货',
                        url: (0, t.u)('wx/df7b')
                    };
                case t.U.PART_PICK:
                    return {
                        text: '部分提货',
                        url: (0, t.u)('wx/6d4d')
                    };
                case t.U.CANCEL:
                    return {
                        text: '已取消',
                        url: (0, t.u)('wx/7cbc')
                    };
                case t.U.PART_SHIP:
                    return {
                        text: '部分发货',
                        url: (0, t.u)('wx/c147')
                    };
                case t.U.RECEIVED:
                    return {
                        text: '已收货',
                        url: (0, t.u)('wx/8e48')
                    };
                default:
                    return {};
            }
        }
    }
});
</script>
<style>
.aop {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 40rpx;
    font-weight: 700;
    justify-content: center;
    line-height: 1;
    width: 100vw;
}
.aop .aoq {
    background-color: #ff6722;
    border-radius: 20rpx;
    color: #fff;
    font-size: 22rpx;
    font-weight: 400;
    height: 38rpx;
    line-height: 38rpx;
    margin-left: 12rpx;
    padding: 0 9rpx;
}
.aop .aor {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 22rpx;
    margin-left: 10rpx;
    transform: rotate(90deg);
    width: 22rpx;
}
.aos {
    align-items: center;
    background-color: #fff;
    color: #58585b;
    display: flex;
    font-size: 24rpx;
    justify-content: center;
    line-height: 1;
    padding-bottom: 24rpx;
    width: 100%;
}
.aos .h9 {
    background: #000;
    height: 20rpx;
    margin: 0 8rpx;
    opacity: 0.12;
    width: 2rpx;
}
</style>
