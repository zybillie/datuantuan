<template>
    <view>
        <v class="kk" v-if="showSuprisePacket || showFirstCoupon">
            <v @tap.native="openSuperiseRedpacket" :class="'de ' + (redPacketInfo.hasValidCoupon ? 'awy' : '')" v-if="showSuprisePacket">
                <v class="d_g">惊喜红包{{ redPacketInfo.sendNum }}/{{ redPacketInfo.totalNum }}</v>
                <v class="eiy">{{ redPacketInfo.canReceiveCoupon ? '领取' : '已领' }}</v>
            </v>
            <v @tap.native="openFirstRedpacket" :class="'de ' + (validFirstCoupon ? 'awy' : '')" v-if="showFirstCoupon">
                <v class="d_g hd7">新人立减{{ mallCouponVO.couponAmountDesc || 0 }}元</v>
                <v class="eiy">{{ validFirstCoupon ? '已领' : '领取' }}</v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        redPacketInfo: [
            3,
            {},
            function (t, e) {
                var { totalNum: o, canReceiveCoupon: i, hasValidCoupon: s } = t || {};
                if (o && i) {
                    this.s({
                        showSuprisePacket: true
                    });
                }
                if (s && !(null == e ? void 0 : e.hasValidCoupon)) {
                    this.t('handleUpdate');
                }
            }
        ],
        mallCouponVO: [
            3,
            {},
            function (t) {
                var { duration: e } = t || {};
                if (e && !this.validFirstCoupon) {
                    this.s({
                        showFirstCoupon: true
                    });
                }
            }
        ],
        validFirstCoupon: [
            2,
            false,
            function (t, e) {
                if (t && !e) {
                    this.t('handleUpdate');
                }
            }
        ]
    },
    d: {
        showSuprisePacket: false,
        showFirstCoupon: false
    },
    m: {
        openSuperiseRedpacket() {
            this.t('openSuperiseRedpacket');
        },
        openFirstRedpacket() {
            this.t('openFirstRedpacket');
        }
    }
});
</script>
<style>
.kk {
    margin-top: 32rpx;
    padding: 0 32rpx;
}
.kk,
.kk .de {
    align-items: center;
    display: flex;
}
.kk .de {
    color: #fff;
    font-size: 26rpx;
    line-height: 1;
    margin-right: 8rpx;
}
.kk .de .d_g,
.kk .de .eiy {
    align-items: center;
    border-radius: 6rpx;
    display: flex;
    height: 44rpx;
    justify-content: center;
}
.kk .de .d_g {
    background: linear-gradient(90deg, #ff794f, #ff4b33);
    border-right: 1px dashed hsla(0, 0%, 100%, 0.5);
    padding: 0 8rpx 0 12rpx;
}
.kk .de .d_g.hd7 {
    background: linear-gradient(90deg, #ff7b23, #ff6722);
}
.kk .de .eiy {
    background: #ff4c33;
    padding: 0 16rpx;
}
.kk .de.awy .d_g {
    background: #ffece4;
    border: 1px solid #ffd6c4;
    border-right: 1px dashed #ffb695;
    color: #ff6722;
}
.kk .de.awy .eiy {
    background: #ffece4;
    border: 1px solid #ffd6c4;
    border-left: none;
    color: #ffa983;
}
</style>
