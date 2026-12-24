<template>
    <view>
        <c @close="close" :showClose="false">
            <v :class="'de ' + (redPacketType === RED_PACKET_TYPE.subscribe ? 'dr' : '')">
                <a @tap.native.stop.prevent="close" src="wx/a0bf" :vClass="doubleEleActivitiesRedPacket ? 'df' : 'bq'"></a>
                <v :class="(doubleEleActivitiesRedPacket ? ' dg ds' : 'dg') + ' '">
                    <v class="t" v-if="!doubleEleActivitiesRedPacket">恭喜获得</v>
                    <v class="dh">
                        <v class="dt">
                            <text class="di">￥</text>
                            <text class="dj">{{ maxAmount }}</text>
                        </v>
                    </v>
                    <v class="dk" v-if="redPacketType === RED_PACKET_TYPE.exclusive && couponThresholdDesc">满{{ couponThresholdDesc }}元可用</v>
                    <v :class="'dl ' + (redPacketType === RED_PACKET_TYPE.subscribe ? 'dn' : '')" v-if="!doubleEleActivitiesRedPacket">
                        <text class="dm">{{ userName }}</text>
                        <text>团购活动内下单立减</text>
                    </v>
                    <v class="do" v-if="isHelpSell">订单满足一定金额可用</v>
                    <v @tap.native.stop.prevent="usePacket" class="btn">立即使用</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/a');
var t = require('../../c');
var a = e(e(e({}, t.W.superise, 1), t.W.subscribe, 2), t.W.exclusive, 3);
(0, t.p)({
    p: {
        maxAmount: [0, ''],
        userName: [0, ''],
        couponThresholdDesc: [0, ''],
        doubleEleActivitiesRedPacket: [2, false],
        redPacketType: [0, ''],
        isHelpSell: [2, false],
        redPacketInfo: [3, {}]
    },
    d: {
        name: '',
        RED_PACKET_TYPE: t.W
    },
    lifetimes: {
        attached() {
            this.$impr({
                page_el_sn: 9397896,
                extParams: {
                    red_packet_type: a[this.redPacketType]
                }
            });
        }
    },
    m: {
        close() {
            this.t('close');
        },
        usePacket() {
            this.$click({
                page_el_sn: 9397897,
                extParams: {
                    red_packet_type: a[this.redPacketType]
                }
            });
            this.t('usePacket');
        }
    }
});
</script>
<style>
.de .bq,
.de .df {
    height: 48rpx;
    position: absolute;
    right: 48rpx;
    top: -48rpx;
    width: 48rpx;
}
.dg {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d848.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    display: flex;
    flex-direction: column;
    height: 880rpx;
    width: 692rpx;
}
.dg .t {
    color: #7d432a;
    font-size: 40rpx;
    font-weight: 500;
    height: 40rpx;
    line-height: 40rpx;
    margin-top: 194rpx;
}
.dg .dh {
    color: #7d432a;
    font-weight: 700;
    height: 84rpx;
    line-height: 84rpx;
    margin-top: 32rpx;
}
.dg .dh .di {
    font-size: 44rpx;
}
.dg .dh .dj {
    font-size: 84rpx;
}
.dg .dk {
    color: #fc4e3a;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 8rpx;
}
.dg .dl {
    align-items: center;
    background: #fc4e3a;
    border-radius: 4rpx;
    color: #fff1c5;
    display: flex;
    font-size: 26rpx;
    font-weight: 400;
    margin-top: 30rpx;
    padding: 0 6rpx;
}
.dg .dl .dm {
    max-width: 180rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dg .dl.dn {
    background: none;
    bottom: 170rpx;
    color: #f8cd98;
    font-size: 24rpx;
    margin-top: auto;
    position: absolute;
}
.dg .do {
    color: rgba(125, 67, 42, 0.6);
    font-size: 28rpx;
    line-height: 1;
    margin-top: 58rpx;
}
.dg .btn {
    background: #ffde69;
    border-radius: 12rpx;
    bottom: 144rpx;
    box-shadow: 0 4px 5px 0 rgba(210, 21, 0, 0.43);
    color: #e02e24;
    font-size: 32rpx;
    font-weight: 700;
    height: 84rpx;
    line-height: 84rpx;
    position: absolute;
    text-align: center;
    width: 486rpx;
}
.dr {
    position: relative;
}
.dr .dg {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ce7b.png.slim.png');
    height: 650rpx;
    width: 574rpx;
}
.dr .dg.ds {
    background-image: url('https://promotion.pddpic.com/promo/ktt/mht/646ae6.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 754rpx;
    width: 674rpx;
}
.dr .dh {
    color: #ff6a50;
    font-size: 0;
    left: 50%;
    margin-top: 0;
    position: absolute;
    top: 204rpx;
    transform: translateX(-50%);
}
.dr .dh .dt {
    color: #ff3535;
}
.dr .dh .dt .dj {
    font-size: 112rpx;
}
.dr .dh .dt .di {
    font-size: 50rpx;
}
.dr .bq {
    right: 0rpx;
    top: -130rpx;
}
.dr .df {
    right: 46rpx;
    top: -72rpx;
}
.dr .dl,
.dr .do,
.dr .t {
    display: none;
}
.dr .btn {
    bottom: 70rpx;
    opacity: 0;
}
</style>
