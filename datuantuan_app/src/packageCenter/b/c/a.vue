<template>
    <view>
        <v :class="'akd ' + (discountItem.status === DISCOUNT_STATUS.using ? '' : 'ct4')">
            <v class="gn">
                <v class="vy">
                    <v class="ka">{{ discountItem.receivedNum || 0 }}</v>
                    <v class="dl">领取人数</v>
                </v>
                <v class="vy">
                    <v class="ka">{{ discountItem.usedNum || 0 }}</v>
                    <v class="dl">使用人数</v>
                </v>
            </v>
            <v class="aiy">
                <v class="left">
                    <v class="g5">新人首单立减{{ discountItem.couponAmountYuan }}元</v>
                    <v class="ct5">有效期{{ discountItem.period }}天，主页所有团购通用</v>
                    <v class="fq">领取进度{{ discountItem.receivedNum }}/{{ discountItem.totalNum }}</v>
                </v>
                <v class="right">
                    <v class="d1">{{ discountItem.createdTime }}创建</v>
                    <v @tap.native="handleEnd" class="btn">{{ discountItem.status === DISCOUNT_STATUS.using ? '结束' : '已结束' }}</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var s = require('../../c');
(0, t.p)({
    p: {
        discountItem: [3, {}]
    },
    d: {
        DISCOUNT_STATUS: s.D
    },
    lifetimes: {
        created() {
            this.handleEnd = (0, t.bM)(this.handleEnd);
        }
    },
    m: {
        handleEnd: (0, t._)(function () {
            var that = this;
            var { discountItem: a } = that;
            if (a.status === s.D.using) {
                return (0, t.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, s.s),
                                {},
                                {
                                    data: {
                                        event_no: a.eventNo
                                    }
                                }
                            )
                        )
                        .catch(t.e),
                    function (e) {
                        var { success: t } = e || {};
                        if (t) {
                            that.$showToast({
                                title: '已结束'
                            });
                            that.s({
                                'discountItem.status': s.D.end
                            });
                            that.t('handleEnd');
                        }
                    }
                );
            }
        })
    }
});
</script>
<style>
.akd {
    background: #fff;
    border-radius: 8rpx;
    padding: 24rpx;
    width: 100%;
}
.akd.ct4 {
    opacity: 0.6;
}
.akd .gn {
    align-items: center;
    display: flex;
    justify-content: center;
}
.akd .gn .vy {
    padding-top: 8rpx;
    text-align: center;
    width: 226rpx;
}
.akd .gn .vy .ka {
    color: #151516;
    font-family: ktt-nummber;
    font-size: 32rpx;
    line-height: 32rpx;
}
.akd .gn .vy .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 18rpx;
}
.akd .aiy {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 6rpx;
    display: flex;
    justify-content: space-between;
    margin-top: 40rpx;
    padding: 20rpx;
    width: 100%;
}
.akd .aiy .right {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
}
.akd .aiy .g5 {
    color: #000;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 40rpx;
}
.akd .aiy .ct5 {
    color: var(--theme-color-green, #07c160);
    font-size: 22rpx;
    line-height: 32rpx;
    margin-top: 4rpx;
}
.akd .aiy .d1,
.akd .aiy .fq {
    color: #9c9c9c;
    font-size: 22rpx;
}
.akd .aiy .fq {
    margin-top: 4rpx;
}
.akd .aiy .btn {
    align-items: center;
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 48rpx;
    justify-content: center;
    margin-top: 24rpx;
    width: 120rpx;
}
</style>
