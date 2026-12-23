<template>
    <view>
        <v class="h93 external-class">
            <block v-if="redPacketInfo">
                <v @tap.native="showSuperiseReceiveRecord" class="gz" v-if="isB && redPacketInfo.totalNum">
                    <g externalClass="h94" src="https://promotion.pddpic.com/promo/ktt/wx/ded8.png.slim.png"></g>
                    <v class="h95">
                        <v class="h96">惊喜红包领取进度{{ redPacketInfo.sendNum }}/{{ redPacketInfo.totalNum }}</v>
                        <v class="ev"></v>
                    </v>
                </v>
                <v @tap.native="openSuperiseRedpacket" :class="'de ' + (redPacketInfo.hasValidCoupon ? 'awy' : '')" v-else-if="redPacketInfo.totalNum">
                    <block v-if="redPacketInfo.hasValidCoupon || redPacketInfo.canReceiveCoupon">
                        <v :class="'d_g ' + (hasDoubleElevenActivity ? 'aww' : '')">
                            <g
                                externalClass="h97"
                                :src="
                                    redPacketInfo.canReceiveCoupon
                                        ? 'https://promotion.pddpic.com/promo/ktt/wx/a0aa.png.slim.png'
                                        : 'https://promotion.pddpic.com/promo/ktt/wx/a34a.png.slim.png'
                                "
                                v-if="hasDoubleElevenActivity"
                            ></g>
                            惊喜红包{{ redPacketInfo.sendNum }}/{{ redPacketInfo.totalNum }}
                        </v>
                        <v :class="'eiy ' + (hasDoubleElevenActivity ? 'awx' : '')">
                            <e useNew @onImpr="ad6">{{ redPacketInfo.canReceiveCoupon ? '领取' : '已领' }}</e>
                        </v>
                    </block>
                    <block v-else>
                        <v class="d_g ctp" v-if="redPacketInfo.totalNum">惊喜红包{{ redPacketInfo.sendNum }}/{{ redPacketInfo.totalNum }}</v>
                    </block>
                </v>
            </block>
            <v @tap.native="showReceiveRecord" class="h98" v-if="isB && mallCouponEventInfo && mallCouponEventInfo.couponAmountDesc">
                <v class="first-coupon-progress">新人立减{{ mallCouponEventInfo.couponAmountDesc }}元</v>
                <v class="ev"></v>
            </v>
            <v @tap.native="openFirstRedpacket" :class="'de ' + (validFirstCoupon ? 'awy' : '')" v-else-if="validFirstCoupon || (mallCouponVO && mallCouponVO.duration)">
                <v class="d_g hd7">新人立减{{ mallCouponVO.couponAmountDesc || 0 }}元</v>
                <v class="eiy">
                    <e useNew @onImpr="ad7">{{ validFirstCoupon ? '已领' : '领取' }}</e>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../../e/bz/d';
import __wtu_imp_e from '../../../../e/b1/b';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    externalClasses: ['external-class'],
    p: {
        redPacketInfo: [3, {}],
        isB: [2, false],
        mallCouponEventInfo: [3, {}],
        validFirstCoupon: [2, false],
        mallCouponVO: [3, {}],
        hasDoubleElevenActivity: [2, false]
    },
    d: {},
    lifetimes: {
        attached() {}
    },
    m: {
        ad6() {
            var { redPacketInfo: t, isB: s } = this;
            s ||
                this.$impr({
                    page_el_sn: 7617083
                });
            if (t && t.canReceiveCoupon) {
                (0, e.K)({
                    type: 'red_packet',
                    tags: {
                        redpacket: 'subscribe-total'
                    }
                });
            }
        },
        ad7() {
            var { validFirstCoupon: t } = this;
            t ||
                (this.$impr({
                    page_el_sn: 5960072
                }),
                (0, e.K)({
                    type: 'newer_discount',
                    tags: {
                        newerDiscount: 'activity-total'
                    }
                }));
        },
        showSuperiseReceiveRecord() {
            this.t('showSuperiseReceiveRecord');
        },
        openSuperiseRedpacket() {
            this.t('openSuperiseRedpacket');
        },
        showReceiveRecord() {
            this.t('showReceiveRecord');
        },
        openFirstRedpacket() {
            this.t('openFirstRedpacket');
        }
    }
});
</script>
<style>
.h93,
.h93 .gz {
    align-items: center;
    display: flex;
}
.h93 .gz {
    height: 48rpx;
    margin-right: 8rpx;
    position: relative;
}
.h93 .gz .h94 {
    height: 48rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 38rpx;
}
.h93 .gz .h95 {
    align-items: center;
    background: linear-gradient(90deg, #ff794f 0, #ff4b33);
    border-radius: 6rpx;
    display: flex;
    height: 48rpx;
    padding-left: 40rpx;
    padding-right: 16rpx;
}
.h93 .gz .h96 {
    color: #fff;
    font-size: 24rpx;
    line-height: 1;
}
.h93 .gz .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2c46.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 16rpx;
    margin-left: 8rpx;
    width: 8rpx;
}
.h93 .de {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    margin-right: 8rpx;
}
.h93 .de .d_g,
.h93 .de .eiy {
    align-items: center;
    border-radius: 6rpx;
    display: flex;
    height: 44rpx;
    justify-content: center;
}
.h93 .de .d_g {
    align-items: center;
    background: linear-gradient(90deg, #ff794f, #ff4b33);
    border-right: 1px dashed hsla(0, 0%, 100%, 0.5);
    display: flex;
    padding: 0 8rpx 0 12rpx;
}
.h93 .de .d_g .h97 {
    height: 28rpx;
    margin-right: 8rpx;
    width: 74rpx;
}
.h93 .de .d_g.aww {
    background: linear-gradient(#ff2643, #f43);
    border-right: 1px solid #f56e2d;
    position: relative;
}
.h93 .de .d_g.aww::after {
    border-right: 1px dashed hsla(0, 0%, 100%, 0.5);
    bottom: 2px;
    content: '';
    position: absolute;
    right: -1px;
    top: 2px;
    width: 1px;
}
.h93 .de .d_g.hd7 {
    background: linear-gradient(90deg, #ff7b23, #ff6722);
}
.h93 .de .d_g.ctp {
    border: none;
}
.h93 .de .eiy {
    background: #ff4c33;
    padding: 0 16rpx;
}
.h93 .de .eiy.awx {
    background: linear-gradient(#ff2643, #f43);
}
.h93 .de.awy .d_g {
    background: #ffece4;
    border: 1px solid #ffd6c4;
    border-right: 1px dashed #ffb695;
    color: #ff6722;
}
.h93 .de.awy .eiy {
    background: #ffece4;
    border: 1px solid #ffd6c4;
    border-left: none;
    color: #ffa983;
}
.h93 .de.awy .aww {
    background: rgba(255, 64, 80, 0.1);
    border: 1px solid rgba(255, 64, 80, 0.16);
    border-right-color: transparent;
    color: #ff3b4b;
}
.h93 .de.awy .aww::after {
    border-right: 1px dashed rgba(255, 64, 80, 0.16);
}
.h93 .de.awy .awx {
    background: rgba(255, 64, 80, 0.1);
    border: 1px solid rgba(255, 64, 80, 0.16);
    border-left: none;
    color: rgba(255, 59, 75, 0.5);
}
.h98 {
    align-items: center;
    background: linear-gradient(90deg, #ff7b23, #ff6722);
    border-radius: 6rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 48rpx;
    padding: 0 16rpx;
}
.h98 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ad4e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 16rpx;
    margin-left: 8rpx;
    width: 8rpx;
}
</style>
