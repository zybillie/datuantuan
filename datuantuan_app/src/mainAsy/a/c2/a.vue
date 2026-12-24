<template>
    <view>
        <c @close="handleClose">
            <v @tap.native="agf" class="byd">
                <v class="bye">供货商系统结算赢奖金</v>
                <v class="byf">
                    预计
                    <text style="color: #e90404">可领取奖励</text>
                </v>
                <v class="byg">
                    ¥
                    <text class="byh">{{ awardAmount }}</text>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
var t = require('../../../c');
(0, t.p)({
    p: {
        bizToastData: [3, {}]
    },
    d: {
        awardAmount: 0
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
            var { bizToastData: a } = this;
            var { awardAmount: e } = a;
            this.s({
                awardAmount: t.N.price(e || 0, 100)
            });
        }
    },
    m: {
        handleClose() {
            this.t('close');
        },
        agf() {
            this.handleClose();
            (0, t.O)({
                url: t.L.settleRedPacket
            });
        }
    }
});
</script>
<style>
.byd {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5c48.png.slim.png');
    background-size: 100% 100%;
    display: flex;
    flex-direction: column;
    height: 612rpx;
    position: relative;
    width: 580rpx;
}
.byd .bye {
    color: #994d40;
    font-size: 32rpx;
    font-weight: 600;
    margin-top: 219rpx;
}
.byd .byf {
    color: #712918;
    font-size: 36rpx;
    font-weight: 600;
    margin-top: 36rpx;
}
.byd .byg {
    color: #e90404;
    font-size: 36rpx;
    font-weight: 700;
    margin-top: 8rpx;
}
.byd .byg .byh {
    font-family: ktt-number;
    font-size: 92rpx;
    font-weight: 400;
    margin-left: 2rpx;
}
</style>
