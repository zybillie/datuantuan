<template>
    <view>
        <c @close="handleClose" closeType="inner">
            <v @tap.native="handleClose" class="bxp">
                <a src="wx/746f" vClass="bxw"></a>
                <v class="ka">{{ completedTaskNum }}项</v>
                <v class="bxx">
                    获得
                    <v class="a59">{{ modalReward }}</v>
                    <text class="a4o">元</text>
                    红包
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
var e = require('../../../c');
require('../../../n/bh/a');
(0, e.p)({
    p: {
        bizToastData: [3, {}]
    },
    d: {
        modalReward: 0,
        completedTaskNum: 0
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
            var { bizToastData: a } = this;
            var t = (0, e.k)(a, 'rewardAmount');
            var r = (0, e.k)(a, 'num');
            this.s({
                modalReward: e.N.price(t || 0, 100),
                completedTaskNum: r || 0
            });
        }
    },
    m: {
        handleClose() {
            this.t('close');
            (0, e.O)({
                url: e.L.newcomerStrategyNewVersion
            });
        }
    }
});
</script>
<style>
.bxp {
    position: relative;
}
.bxp,
.bxp .bxw {
    height: 670rpx;
    width: 560rpx;
}
.bxp .ka {
    bottom: 356rpx;
    color: #f22;
    font-family: HYYakuHei-GEW;
    font-size: 56rpx;
    font-weight: 700;
    left: 182rpx;
    line-height: 52rpx;
    position: absolute;
}
.bxp .bxx {
    align-items: center;
    bottom: 228rpx;
    color: #3f0505;
    display: flex;
    font-family: PingFangSC-Semibold;
    font-size: 42rpx;
    font-weight: 600;
    justify-content: center;
    line-height: 42rpx;
    position: absolute;
    text-align: center;
    width: 100%;
}
.bxp .bxx .a4o {
    color: #f22;
}
.bxp .bxx .a59 {
    color: #f22;
    font-family: PingFangSC-Semibold;
    font-size: 102rpx;
    font-weight: 600;
    line-height: 102rpx;
    margin: 0 6rpx;
    text-align: center;
}
</style>
