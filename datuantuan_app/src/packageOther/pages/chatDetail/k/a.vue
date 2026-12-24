<template>
    <view>
        <v class="bj9" v-if="($gray.locationSubscribeMessage ? lockSubStatusVal !== SUBSCRIBE_STATUS.ACCEPT || !isSubscribed : !isSubscribed) && needShow">
            <v class="bno">
                <a :src="groupCommanderInfo.convInfo.avatar" vClass="gp"></a>
                <v class="d4">一键订阅</v>
                <a :src="subscribeConfig[subscribeHint].textEmoji" vClass="hv8"></a>
                <v class="d4" :style="!subscribeConfig[subscribeHint].text ? 'margin-left: -32rpx;' : ''">{{ subscribeConfig[subscribeHint].text || '获取通知' }}</v>
            </v>
            <v class="hv_">
                <e @onImpr="CN">
                    <bp
                        needPendingAfterFollow
                        @onSubscribeChange="handleSubscribeChange"
                        @updateLockSubStatus="updateLockSubStatus"
                        :followTrackingEle="followTrackingEle"
                        :isFollow="isSubscribed"
                        :locationSubscribeMessage="$gray.locationSubscribeMessage"
                        useExternal="0"
                        :userNo="groupCommanderInfo.convUid"
                    >
                        <v :class="'fn ' + (hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? 'oc' : 'ee')">
                            {{ hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? '已订阅' : '订阅' }}
                        </v>
                    </bp>
                </e>
                <a @tap.native="P1" src="/static/packageOther/pages/chatDetail/k/wx/5fa0.png" vClass="hv9"></a>
            </v>
        </v>
    </view>
</template>

<script>
import bp from '../../../../e/bf/a';
import __wtu_imp_e from '../../../../e/b1/b';
import a from '../../../../e/bv/e';
var s = require('../../../../c');
var e = require('../../../$/ks');
require('../../../../n/bh/a');
var i = {
    HAD_SUBSCRIBE: 0,
    RED_PACKET: 1,
    GROWTH_VALUE: 2,
    MALL_POINT: 3,
    NO_SUBSCRIBE: 4,
    SUBSCRIBE_DELAY_REDPACKET: 5
};
(0, s.p)({
    b: [s.v],
    p: {
        groupCommanderInfo: [
            3,
            {},
            function (s) {
                if (s) {
                    this.queryUserSubscribeBonusInfo();
                }
            }
        ]
    },
    d: {
        BOUNS_TYPE: i,
        needShow: true,
        lockSubStatus: false,
        subscribeHint: 0,
        isSubscribed: true,
        subscribeConfig: {
            2: {
                text: '领成长值',
                textEmoji: (0, s.u)('wx/650a')
            },
            3: {
                text: '领积分',
                textEmoji: (0, s.u)('wx/104f')
            }
        },
        $gray: {
            locationSubscribeMessage: false
        }
    },
    lifetimes: {},
    m: {
        queryUserSubscribeBonusInfo: (0, s._)(function () {
            var that = this;
            var { groupCommanderInfo: r, $gray: u, lockSubStatusVal: b, SUBSCRIBE_STATUS: a } = that;
            var S = (0, s.k)(r, 'convUid');
            if (S) {
                return (0, s.G)(
                    (0, s.o)(function () {
                        return (0, s.f)(
                            (0, e.q)({
                                data: {
                                    user_no: S
                                }
                            }),
                            function (s) {
                                if (s && s.result) {
                                    var { subscribeHint: e } = s.result || {};
                                    var r = [i.HAD_SUBSCRIBE, i.SUBSCRIBE_DELAY_REDPACKET].includes(e);
                                    that.s({
                                        subscribeHint: e,
                                        isSubscribed: r
                                    });
                                    if (!r || (u.locationSubscribeMessage && b !== a.ACCEPT)) {
                                        that.t('subscribeStatusChange', {
                                            showSubscribe: true
                                        });
                                    }
                                }
                            }
                        );
                    }, s.q)
                );
            }
        }),
        P1() {
            this.s({
                needShow: false
            });
            this.t('subscribeStatusChange', {
                showSubscribe: false
            });
        },
        handleSubscribeChange(e) {
            var { isFollow: i } = (0, s.g)(e);
            this.s({
                needShow: !i
            });
            this.t('subscribeStatusChange', {
                showSubscribe: this.needShow
            });
            this.$click({
                page_el_sn: s.bC.feedsSubscribeEle,
                extParams: {
                    is_subscribe: !!i
                }
            });
        },
        updateLockSubStatus(e) {
            var { action: i, isFollow: t } = (0, s.g)(e);
            var { isSubscribed: r } = this;
            if (r && (t || 'error' === i)) {
                this.t('subscribeStatusChange', {
                    showSubscribe: false
                });
            }
        },
        CN() {
            var { $gray: e, lockSubStatus: i } = this;
            this.$impr({
                page_el_sn: s.bC.feedsSubscribeEle,
                extParams: {
                    is_subscribe_msg_show: e.locationSubscribeMessage && !i
                }
            });
        }
    }
});
</script>
<style>
.bj9 {
    background: #fff;
    border-radius: 8rpx;
    height: 108rpx;
    justify-content: space-between;
    margin: 24rpx;
    padding: 0rpx 24rpx 0rpx 32rpx;
    width: 702rpx;
}
.bj9,
.bj9 .bno {
    align-items: center;
    display: flex;
    flex-direction: row;
}
.bj9 .bno .gp {
    border-radius: 8rpx;
    height: 60rpx;
    margin-right: 16rpx;
    width: 60rpx;
}
.bj9 .bno .d4 {
    color: #151516;
    font-size: 28rpx;
}
.bj9 .bno .hv8 {
    height: 40rpx;
    padding: 4rpx;
    width: 40rpx;
}
.bj9 .hv9 {
    height: 26rpx;
    margin-left: 24rpx;
    width: 26rpx;
}
.bj9 .hv_ {
    flex-direction: row;
    justify-content: flex-end;
}
.bj9 .hv_,
.bj9 .hv_ .fn {
    align-items: center;
    display: flex;
}
.bj9 .hv_ .fn {
    border-radius: 8rpx;
    color: #151516;
    height: 48rpx;
    justify-content: center;
    position: relative;
    width: 110rpx;
}
.bj9 .hv_ .ee,
.bj9 .hv_ .fn {
    background: var(--theme-color-green, #07c160);
}
.bj9 .hv_ .ee {
    color: #fff;
    font-size: 26rpx;
    line-height: 26rpx;
}
.bj9 .hv_ .ee::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2279.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 18rpx;
    margin-right: 4rpx;
    width: 18rpx;
}
.bj9 .hv_ .oc {
    background: #b5edd0;
    color: #fff;
    font-size: 26rpx;
    line-height: 26rpx;
}
</style>
