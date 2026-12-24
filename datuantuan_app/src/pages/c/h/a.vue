<template>
    <view>
        <v :class="'hau ' + (activityTopBgUrl ? (isDefaultBg ? 'hbt' : 'hbu') : '')">
            <v class="ehq">
                <v class="ehr">
                    <g @tap.native="j2" externalClass="h" resizeWidth="120" :src="organizer.avatar"></g>
                    <v class="ehv">{{ organizer.userName }}</v>
                </v>
                <v class="ehx">
                    <v class="bj9" v-if="!isB">
                        <bp
                            needPendingAfterFollow
                            @onSubscribeChange="handleSubscribeChange"
                            :followTrackingEle="followTrackingEle"
                            :isFollow="hasFollow"
                            :locationSubscribeMessage="$gray.locationSubscribeMessage"
                            useExternal="0"
                            :userNo="organizer.userNo"
                        >
                            <v :class="'eh0 ' + (hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? 'oc' : '')">
                                <g
                                    externalClass="td"
                                    :src="imgUtil.getCDNImgURL('wx/e541')"
                                    v-if="!(hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true))"
                                ></g>
                                <v>
                                    <e useNew @onImpr="CN">
                                        {{ hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? '已订阅' : '订阅' }}
                                    </e>
                                </v>
                            </v>
                        </bp>
                        <i8
                            @onSubscribeChange="handleSubscribeChange"
                            @updateSubscribeRedpacketInfo="updateSubscribeRedpacketInfo"
                            :followTrackingEle="followTrackingEle"
                            :isFollow="hasFollow"
                            position="top"
                            :storageKey="followToastActivityKey"
                            :subscribeChange="subscribeChange"
                            :userNo="organizer.userNo"
                            v-if="organizer.userNo && pageLoadFinish"
                        ></i8>
                    </v>
                    <v @tap.native="goToChat" class="c6t" v-if="!noChat">
                        <g externalClass="td" :src="imgUtil.getCDNImgURL('wx/4148')"></g>
                        <v class="nl" v-if="chatRedPointValue"></v>
                    </v>
                </v>
            </v>
            <v class="hay">
                <v class="haz">
                    <g externalClass="a6g" :src="imgUtil.getCDNImgURL('wx/9b99')"></g>
                    官方保障
                </v>
                <v class="g2r">
                    <v class="ack">高额佣金</v>
                    <v class="_w"></v>
                    <v class="ack">品牌货源</v>
                    <v class="_w"></v>
                    <v class="ack">假一罚三</v>
                    <v class="_w"></v>
                    <v class="ack">极速售后</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import bp from '../../../e/bf/a';
import i8 from '../../../activityAsy/a/f';
import __wtu_imp_e from '../../../e/b1/b';
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../c');
var i = require('..');
(0, e.p)({
    b: [e.v, i.W],
    p: {
        organizer: [3, {}],
        canShare: [2, false],
        collectionActivityNo: [0, ''],
        isFollow: [
            2,
            false,
            function (e) {
                if (e !== this.hasFollow) {
                    this.s({
                        hasFollow: e
                    });
                }
            }
        ],
        followTrackingEle: [0, ''],
        isB: [2, false],
        hasLogin: [2, true],
        isForward: [2, false],
        showXCMaterialIcon: [2, false],
        noChat: [2, false],
        chatRedPointValue: [1, 0],
        activityTopBgUrl: [
            0,
            '',
            function (i) {
                this.s({
                    isDefaultBg: i === e.kb
                });
            }
        ],
        pageLoadFinish: [2, false]
    },
    d: {
        hasFollow: false,
        canReceiveSubscribeCoupon: false,
        isDefaultBg: false,
        $gray: {
            locationSubscribeMessage: false
        }
    },
    m: {
        goToChat() {
            this.t('goToChat');
        },
        updateSubscribeRedpacketInfo(i) {
            var { canReceiveSubscribeCoupon: s, subscribeRedPacketInfo: o, showSubscribeRedpacketDialog: a = false } = (0, e.g)(i);
            this.s({
                canReceiveSubscribeCoupon: s
            });
            this.t('updateSubscribeRedpacketInfo', {
                canReceiveSubscribeCoupon: s,
                subscribeRedPacketInfo: o,
                showSubscribeRedpacketDialog: a
            });
        },
        handleSubscribeChange(i) {
            var { isFollow: s } = (0, e.g)(i);
            var { canReceiveSubscribeCoupon: o } = this;
            var a = !!s;
            this.s({
                hasFollow: a,
                subscribeChange: true
            });
            this.t('handleSubscribeStatus');
            if (o && a) {
                this.t('showSubscribeRedPacket');
            }
        },
        createPoster() {
            this.t('handleShowPoster');
        }
    }
});
</script>
<style>
.hau {
    height: 240rpx;
    margin-bottom: -24rpx;
    padding: 40rpx 32rpx;
    position: relative;
    width: 100vw;
}
.hau.hbt .ehq .ehx .eh0 {
    background: hsla(0, 0%, 100%, 0.12);
    border: 2rpx solid hsla(0, 0%, 100%, 0.5);
    border-radius: 8rpx;
    color: #fff;
}
.hau.hbu {
    background-image: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.24) 25%, rgba(0, 0, 0, 0.7));
}
.hau .ehq {
    border-bottom: 1px solid hsla(0, 0%, 100%, 0.12);
    justify-content: space-between;
    padding-bottom: 24rpx;
}
.hau .ehq,
.hau .ehq .ehr {
    align-items: center;
    display: flex;
}
.hau .ehq .ehr {
    font-size: 28rpx;
    line-height: 1;
}
.hau .ehq .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 72rpx;
    width: 72rpx;
}
.hau .ehq .ehv {
    color: #fff;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 1;
    margin-left: 16rpx;
    max-width: 280rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.hau .ehq .ehx {
    align-items: center;
    display: flex;
}
.hau .ehq .ehx,
.hau .ehq .ehx .bj9 {
    position: relative;
}
.hau .ehq .ehx .c6t {
    align-items: center;
    background: hsla(0, 0%, 100%, 0.2);
    border: 1px solid hsla(0, 0%, 100%, 0.5);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    height: 52rpx;
    justify-content: center;
    margin-left: 16rpx;
    position: relative;
    width: 52rpx;
}
.hau .ehq .ehx .c6t .td {
    height: 36rpx;
    width: 36rpx;
}
.hau .ehq .ehx .c6t .nl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9938.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 18rpx;
    position: absolute;
    right: -6rpx;
    top: -6rpx;
    width: 18rpx;
}
.hau .ehq .ehx .eh0 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 52rpx;
    justify-content: center;
    line-height: 1;
    width: 112rpx;
}
.hau .ehq .ehx .eh0.oc {
    opacity: 0.3;
}
.hau .ehq .ehx .eh0 .td {
    height: 20rpx;
    margin-right: 4rpx;
    width: 20rpx;
}
.hau .hay {
    justify-content: space-between;
    padding-top: 24rpx;
}
.hau .hay,
.hau .hay .haz {
    align-items: center;
    display: flex;
}
.hau .hay .haz {
    color: #fff;
    font-size: 24rpx;
    line-height: 28rpx;
}
.hau .hay .haz .a6g {
    height: 32rpx;
    margin-right: 6rpx;
    width: 32rpx;
}
.hau .hay .ack,
.hau .hay .g2r {
    align-items: center;
    display: flex;
}
.hau .hay .ack {
    color: hsla(0, 0%, 100%, 0.7);
    font-size: 24rpx;
    line-height: 28rpx;
}
.hau .hay ._w {
    background: hsla(0, 0%, 100%, 0.3);
    height: 16rpx;
    margin: 0 14rpx;
    width: 2rpx;
}
</style>
