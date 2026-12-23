<template>
    <view>
        <c @close="close" :showClose="false">
            <v
                :class="
                    'gz ' +
                    (showActivitySkin ? 'hb' : '') +
                    ' ' +
                    (isSuperise ? (doubleEleActivitiesRedPacket ? ' g9 g_' : 'g9') : '') +
                    ' ' +
                    (redPacketType === RED_PACKET_TYPE.subscribe ? 'g-' : '')
                "
            >
                <v class="g0">
                    <a @tap.native.stop.prevent="close" src="wx/a0bf" vClass="bq"></a>
                </v>
                <v class="g1" v-if="redPacketType === RED_PACKET_TYPE.exclusive">
                    <v class="g2">
                        <a :src="captainData.avatar" vClass="g3"></a>
                        <v class="g4">{{ captainData.nickName }}</v>
                    </v>
                    <v class="dd">“我送你一个专属红包快来领取吧”</v>
                </v>
                <block v-else>
                    <v :class="'t ' + (showActivitySkin ? 'g6' : '')" v-if="isSuperise"></v>
                </block>
                <v @tap.native.stop.prevent="lk" :class="'g7 ' + (showActivitySkin ? 'hd' : '')">
                    <a src="wx/dfc2" vClass="g8 hc" v-if="showActivitySkin"></a>
                    <block v-else-if="isSuperise">
                        <a src="wx/520b" vClass="g8" v-if="!doubleEleActivitiesRedPacket"></a>
                    </block>
                    <a src="wx/afba" vClass="g8" v-else></a>
                </v>
                <v class="ha">
                    <text v-if="isSuperise">
                        领取后
                        <block v-if="redPacketInfo.durationType === 2">{{ redPacketInfo.duration }}小时</block>
                        <block v-else>2日</block>
                        内可用
                    </text>
                    <text v-else-if="redPacketType === RED_PACKET_TYPE.subscribe">领取后{{ duration }}日内可用</text>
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
var a = 3771188;
var s = e(e(e({}, t.W.superise, 1), t.W.subscribe, 2), t.W.exclusive, 3);
(0, t.p)({
    p: {
        redPacketInfo: [3, {}],
        doubleEleActivitiesRedPacket: [2, false],
        redPacketType: [
            0,
            '',
            function (e) {
                this.s({
                    isSuperise: e === t.W.superise
                });
            }
        ],
        isExclusive: [2, false],
        captainData: [3, {}],
        showActivitySkin: [2, false]
    },
    d: {
        RED_PACKET_TYPE: t.W,
        isSuperise: false,
        duration: ''
    },
    ready() {
        var { redPacketType: e } = this;
        (0, t.K)({
            type: 'red_packet',
            tags: {
                redpacket: e + '-total'
            }
        });
        this.$impr({
            page_el_sn: a,
            extParams: {
                red_packet_type: s[e]
            }
        });
    },
    lifetimes: {
        attached() {
            this.lj();
        }
    },
    m: {
        lj: (0, t._)(function () {
            var that = this;
            var { redPacketType: a, captainData: s } = that;
            if (a === t.W.subscribe) {
                return (0, t.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/platform_subsidy/v2/subscribe_coupon/query',
                            data: {
                                userNo: s.userNo
                            },
                            $c: true,
                            $s: true
                        })
                        .catch(t.e),
                    function (a) {
                        var s = (0, t.k)(a, 'result.redPacketInfo.duration') || 0;
                        that.s({
                            duration: s + 1
                        });
                    }
                );
            }
        }),
        close() {
            this.t('close');
        },
        lk() {
            var { redPacketType: e } = this;
            this.t('receive');
            this.$click({
                page_el_sn: a,
                extParams: {
                    red_packet_type: s[e]
                }
            });
            (0, t.K)({
                type: 'red_packet',
                tags: {
                    redpacket: e + '-receive'
                }
            });
        }
    }
});
</script>
<style>
.gz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bb06.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    display: block;
    height: 766rpx;
    position: relative;
    text-align: center;
    width: 592rpx;
}
.gz .g0 {
    padding: 24rpx;
    position: absolute;
    right: -12rpx;
    top: -84rpx;
}
.gz .g0 .bq {
    height: 100%;
    height: 56rpx;
    width: 100%;
    width: 56rpx;
}
.gz .g1 {
    flex-direction: column;
    padding-top: 98rpx;
}
.gz .g1,
.gz .g2 {
    align-items: center;
    display: flex;
}
.gz .g2 {
    justify-content: center;
}
.gz .g2 .g3 {
    border-radius: 4rpx;
    height: 56rpx;
    width: 56rpx;
}
.gz .g2 .g4 {
    color: #ffeeb6;
    font-size: 40rpx;
    font-weight: 700;
    line-height: 40rpx;
    margin-left: 16rpx;
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gz .dd {
    font-weight: 700;
    line-height: 68rpx;
    margin-top: 96rpx;
    width: 462rpx;
}
.gz .dd,
.gz .t {
    color: #ffd275;
    font-size: 48rpx;
}
.gz .t {
    font-weight: 600;
    padding-top: 152rpx;
}
.gz .t.g6 {
    padding-top: 286rpx;
}
.gz .g7 {
    align-items: center;
    bottom: 10rpx;
    display: flex;
    height: 290rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    width: 592rpx;
}
.gz .g7 .g8 {
    animation: redScale 1.6s linear infinite;
    height: 190rpx;
    width: 208rpx;
}
.gz.g9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d8a6.png.slim.png');
    background-size: contain;
    height: 718rpx;
    width: 586rpx;
}
.gz.g9 .t {
    padding-top: 212rpx;
}
.gz.g9 .g0 {
    right: -24rpx;
    top: -130rpx;
}
.gz.g9 .g7 {
    bottom: 152rpx;
    left: 50%;
    transform: translateX(-50%);
}
.gz.g9 .g7,
.gz.g9 .g7 .g8 {
    height: 190rpx;
    width: 190rpx;
}
.gz.g9.g_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ea4d.gif');
    height: 788rpx;
    width: 580rpx;
}
.gz.g-,
.gz.g9.g_ {
    background-size: contain;
}
.gz.g- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/35f2.png.slim.png');
    height: 718rpx;
    width: 572rpx;
}
.gz.g- .g7 {
    bottom: 152rpx;
    left: 50%;
    transform: translateX(-50%);
}
.gz.g- .g7,
.gz.g- .g7 .g8 {
    height: 190rpx;
    width: 190rpx;
}
.gz .ha {
    bottom: 70rpx;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
}
.gz .ha text {
    color: #fe9d80;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.gz.hb {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/35a7.png.slim.png');
    background-size: contain;
    height: 903rpx;
    width: 700rpx;
}
.g8.hc {
    height: 182rpx;
    width: 182rpx;
}
.g7.hd {
    align-items: center;
    bottom: 184rpx;
    display: flex;
    height: 290rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    width: 700rpx;
}
@keyframes redScale {
    0% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.3);
    }
    100% {
        transform: scale(1);
    }
}
</style>
