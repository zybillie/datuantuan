<template>
    <view>
        <c overHeader @close="handleClose" closeType="inner">
            <v class="v2">
                <v class="fo">发专属红包</v>
                <v class="rt">
                    <v
                        @tap.native="handleStandardBlur($event, { path: 'couponType', value: EXCLUSIVE_COUPON_TYPE.normal })"
                        class="ld"
                        data-path="couponType"
                        :data-value="EXCLUSIVE_COUPON_TYPE.normal"
                    >
                        <m :select="couponType === EXCLUSIVE_COUPON_TYPE.normal"></m>
                        <v class="lj">无门槛红包</v>
                    </v>
                    <v
                        @tap.native="handleStandardBlur($event, { path: 'couponType', value: EXCLUSIVE_COUPON_TYPE.reduce })"
                        class="ld"
                        data-path="couponType"
                        :data-value="EXCLUSIVE_COUPON_TYPE.reduce"
                    >
                        <m :select="couponType === EXCLUSIVE_COUPON_TYPE.reduce"></m>
                        <v class="lj">满减红包</v>
                    </v>
                </v>
                <v class="rt">
                    <v class="v3">单个金额(元)</v>
                    <input
                        @blur="handleStandardBlur"
                        @input="L"
                        data-path="componAmount"
                        data-type="price"
                        placeholder="请输入金额"
                        placeholderClass="v4"
                        type="digit"
                        :value="componAmount || null"
                        v-if="couponType === EXCLUSIVE_COUPON_TYPE.normal"
                    />
                    <block v-else>
                        <v class="v5">
                            <text class="eo">满</text>
                            <input
                                @blur="handleStandardBlur"
                                @input="L"
                                data-path="couponThreshold"
                                data-type="price"
                                placeholder="输入"
                                placeholderClass="v4"
                                type="digit"
                                :value="couponThreshold || null"
                            />
                            <text class="v6">元</text>
                        </v>
                        <v class="v5">
                            <text class="eo">减</text>
                            <input
                                @blur="handleStandardBlur"
                                @input="L"
                                data-path="componAmount"
                                data-type="price"
                                placeholder="输入"
                                placeholderClass="v4"
                                type="digit"
                                :value="componAmount || null"
                            />
                            <text class="v6">元</text>
                        </v>
                    </block>
                </v>
                <v class="rt">
                    <v class="v3">有效期(天)</v>
                    <input
                        @blur="handleStandardBlur"
                        @input="L"
                        data-path="couponPeriod"
                        data-type="number"
                        placeholder="发送次日0点开始计算"
                        placeholderClass="v4"
                        type="number"
                        :value="couponPeriod || null"
                    />
                </v>
                <v class="rt" v-if="sceneType === EXCLUSIVE_COUPON_SCENE.highPotentialUser">
                    <v class="v3">适用范围</v>
                    <v>仅本团购</v>
                </v>
                <v class="lq">专属红包将直接发给团员，无需领取；专属红包成本由团长承担</v>
                <v class="ha">
                    <v @tap.native="lO" class="lm">立即发送</v>
                </v>
            </v>
        </c>
        <ca @cancel="lS" @confirm="aQ" v-if="showCouponControlModal"></ca>
    </view>
</template>

<script>
import m from '../../e/b4/c/a';
import c from '../../e/b4/e/a';
import ca from './cl';
import a from '../../e/bv/e';
var o = require('../../c');
var e = require('./gb.js');
var r = require('./ga.js');
var t = require('./i.js');
var n = require('./g.js');
(0, o.p)({
    b: [o.s, t.e, n.c, o.cj],
    p: {
        followerUserNo: [
            0,
            '',
            function (o) {
                this.s({
                    packetUserList: o ? [o] : []
                });
            }
        ],
        sceneType: [1, r.E.normal],
        clickPageElSn: [1, 0],
        currentActivityNo: [0, '']
    },
    d: {
        EXCLUSIVE_COUPON_SCENE: r.E,
        EXCLUSIVE_COUPON_TYPE: e.E,
        couponType: e.E.normal,
        couponThreshold: 0,
        componAmount: 0,
        couponPeriod: 0,
        packetUserList: [],
        noCreatedToast: true,
        freqShowStore: {
            couponControlModal: false
        }
    },
    m: {
        handleClose() {
            this.t('close');
        },
        lO: (0, o.bV)(
            (0, o._)(function () {
                var that = this;
                if (that.validateExclusiveCoupon()) {
                    var { couponType: t, couponThreshold: n, componAmount: i } = that;
                    var u = t === e.E.reduce;
                    return (0, o.f)(
                        u && that.aP(n, i),
                        function (o) {
                            (u && !o) || that.lS();
                        },
                        !u
                    );
                }
            }),
            300
        ),
        validateExclusiveCoupon() {
            var { componAmount: o, couponThreshold: e, couponPeriod: r } = this;
            return this.lQ(e) && this.lP(o) && this.lR(r);
        },
        exclusiveCouponCreatedCallback(o) {
            this.t('exclusiveCouponCreated', {
                result: o
            });
            this.handleClose();
        }
    }
});
</script>
<style>
.v2 {
    background-color: #fff;
    border-radius: 16rpx;
    width: 580rpx;
}
.fo {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    padding: 48rpx 32rpx 32rpx;
    text-align: center;
}
.ha {
    padding: 40rpx 32rpx 48rpx;
}
.rt {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 48rpx;
    padding: 0 32rpx;
}
.ld,
.rt {
    align-items: center;
    display: flex;
}
.ld {
    margin-left: 40rpx;
}
.ld:first-child {
    margin-left: 0;
}
.ld .lj {
    margin-left: 12rpx;
}
.v3 {
    flex-shrink: 0;
    width: 194rpx;
}
.v4 {
    color: #9c9c9c;
}
input {
    flex-grow: 1;
    height: 48rpx;
    line-height: 48rpx;
}
.lq {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 24rpx;
    padding: 0 32rpx;
}
.v5 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.12);
    border-radius: 8rpx;
    display: flex;
    font-size: 28rpx;
    height: 64rpx;
    margin-right: 16rpx;
    padding: 0 12rpx;
}
.v5:last-child {
    margin-right: 0;
}
.v5 .eo,
.v5 .v6 {
    color: #58595b;
    flex-shrink: 0;
}
.v5 input {
    margin: 0 4rpx;
}
.lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
