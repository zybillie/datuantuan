<template>
    <view>
        <c @close="closeDialog" closeType="act">
            <v class="kh">
                <v @tap.native="handleReceive" class="ki" v-if="inputCouponInfo.receiveStatus === RECEIVE_STATUS.canReceive && !clickCanReceive"></v>
                <v
                    @tap.native="closeDialog"
                    class="kj"
                    :style="inputCouponInfo.receiveStatus === RECEIVE_STATUS.received ? 'background-image: url(https://promotion.pddpic.com/promo/ktt/wx/362d.png.slim.png)' : ''"
                    v-else-if="clickCanReceive || inputCouponInfo.receiveStatus === RECEIVE_STATUS.received"
                >
                    <v class="kk">
                        <v class="dh">
                            <v class="km" :style="'font-size: ' + tools.getAmountFontSize(inputCouponInfo.couponAmountYuan) + 'rpx'">
                                <text :style="'font-size: ' + tools.getSubFontSize(inputCouponInfo.couponAmountYuan) + 'rpx'">¥</text>
                                {{ inputCouponInfo.couponAmountYuan }}
                            </v>
                            <v class="kn">
                                <text v-if="inputCouponInfo.isNormal">无门槛</text>
                                <text v-else>满{{ inputCouponInfo.couponThresholdYuan }}可用</text>
                            </v>
                        </v>
                        <v class="jn">
                            <v class="ko">本团下单专享</v>
                            <v class="kp" v-if="inputCouponInfo.expireTime">{{ inputCouponInfo.expireTime }}前可用</v>
                        </v>
                    </v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var o = require('../../c');
var n = {
    url: '/api/ktt_group/red_packet/input_method/send_coupon',
    $c: true,
    $s: true
};
var i = {
    message: 100104,
    shortLink: 100106,
    poster: 100105
};
(0, o.p)({
    p: {
        inputCouponInfo: [3, {}],
        organizer: [3, {}]
    },
    d: {
        RECEIVE_STATUS: {
            canReceive: 1,
            received: 2,
            noCoupon: 3
        },
        clickCanReceive: false
    },
    m: {
        closeDialog() {
            this.t('close');
        },
        handleReceive: (0, o._)(function () {
            var t;
            var that = this;
            var {
                organizer: { userNo: a } = {},
                inputCouponInfo: { eventNo: s }
            } = that;
            var { ref_share_channel: u = 'message' } = (null === (t = that.$currentPage) || void 0 === t ? void 0 : t.$query) || {};
            if (a && s) {
                that.$showLoading({
                    title: '加载中'
                });
                return (0, o.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, n),
                                {},
                                {
                                    data: {
                                        eventNo: s,
                                        ownerUserNo: a,
                                        sceneType: i[u]
                                    }
                                }
                            )
                        )
                        .catch(o.e),
                    function (e) {
                        var { result: { sendSuccess: n = false, couponInfoVo: i = {} } = {} } = e || {};
                        if (n) {
                            var { expireTime: t = '' } = i;
                            var { inputCouponInfo: a } = that;
                            a.expireTime = t ? o.N.formatTime(+t / 1000, 'YYYY/M/d hh:mm') : '';
                            that.s({
                                clickCanReceive: true,
                                inputCouponInfo: a
                            });
                        } else {
                            that.$showToast({
                                title: '请稍后重试'
                            });
                        }
                        that.$hideLoading();
                    }
                );
            }
        })
    }
});
</script>
<style>
.kh {
    border-radius: 16rpx;
    position: relative;
    width: 572rpx;
}
.kh .ki {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/084a.png.slim.png');
    height: 718rpx;
    width: 572rpx;
}
.kh .ki,
.kh .kj {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.kh .kj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5364.png.slim.png');
    height: 658rpx;
    position: relative;
    width: 576rpx;
}
.kh .kj .kk {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4464.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
    height: 172rpx;
    left: 50%;
    margin: 0 auto;
    position: absolute;
    top: 162rpx;
    transform: translateX(-50%);
    width: 452rpx;
    z-index: 11;
}
.kh .kj .kk .dh {
    color: #ff6722;
    margin-left: 16rpx;
    text-align: center;
    width: 156rpx;
}
.kh .kj .kk .dh .km {
    font-family: ktt-number;
    line-height: 1;
}
.kh .kj .kk .dh .km text {
    margin-right: 4rpx;
}
.kh .kj .kk .dh .kn {
    font-size: 22rpx;
    line-height: 1;
    margin-top: 10rpx;
}
.kh .kj .kk .jn {
    padding-left: 20rpx;
}
.kh .kj .kk .jn .ko {
    color: #151516;
    font-size: 26rpx;
    line-height: 1;
}
.kh .kj .kk .jn .kp {
    color: #58595b;
    font-size: 20rpx;
    line-height: 1;
    margin-top: 16rpx;
}
</style>
