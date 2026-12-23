<template>
    <view>
        <v class="hau">
            <v class="hav"></v>
            <v class="ehq">
                <v class="ehr">
                    <v class="ehs">
                        <g @tap.native="j2" externalClass="h" resizeWidth="120" :src="organizer.avatar"></g>
                        <v class="eht">
                            <v class="ehu">
                                <v class="ehv">{{ organizer.userName }}</v>
                                <g externalClass="adj" src="https://promotion.pddpic.com/promo/ktt/wx/297a.png.slim.png"></g>
                            </v>
                            <v class="c06">
                                <v class="hkb">
                                    成员
                                    <text style="margin-left: 4rpx">{{ ownerFansNum || 0 }}</text>
                                </v>
                                <v class="_w"></v>
                                <v class="hka">
                                    跟团人次
                                    <text style="margin-left: 4rpx">{{ ownerHisOrderNum || 0 }}</text>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="ehx">
                    <v class="ehy" v-if="!isB">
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
                                    externalClass="ehz"
                                    :src="imgUtil.getCDNImgURL('wx/1ef8')"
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
                    <v @tap.native="goToChat" class="c6t" v-if="!isGroupAdmin">
                        <g
                            externalClass="td"
                            :src="$isAcgTheme ? 'https://promotion.pddpic.com/promo/ktt/wx/904b.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/f545.png.slim.png'"
                        ></g>
                        <v class="nl" v-if="chatRedPointValue"></v>
                    </v>
                </v>
            </v>
            <v
                class="g7d"
                v-if="
                    (!$isGroupAdmin && (vipEntryInfo.visible || pointMallEntryInfo.visible)) ||
                    (organizer.markExtInfo && organizer.markExtInfo.length && !hidePositiveInfo) ||
                    showHelpSellBtn
                "
            >
                <jn
                    isFromActivity
                    isBrand
                    @goToMyMemberCard="handleGoMyMemberCard"
                    @goToPointMall="handleGoToPointMall"
                    @showRecommendDialog="tm"
                    @submitApplyHelpSellDialog="submitApplyHelpSell"
                    :captainData="organizer"
                    :helpSellApplyIsUnderReview="helpSellApplyIsUnderReview"
                    :hidePositiveInfo="hidePositiveInfo"
                    :isB="isAdmin || isSelf"
                    :isHelpSell="isHelpSell && !isAdmin"
                    :isSelf="isSelf"
                    :markExtInfo="markExtInfo"
                    :pointMallEntryInfo="pointMallEntryInfo"
                    :showHelpSellBtn="showHelpSellBtn"
                    :showSupplyIntro="organizer.showSupplyIntro"
                    :userNo="organizer.userNo"
                    :vipEntryInfo="vipEntryInfo"
                ></jn>
            </v>
        </v>
    </view>
</template>

<script>
import bp from '../../../e/bf/a';
import jn from '../../$/ey';
import i8 from '../../../activityAsy/a/f';
import __wtu_imp_e from '../../../e/b1/b';
import g from '../../../e/bz/d';
import a from '../../../e/bv/e';
var e = require('../../../c');
var o = require('..');
(0, e.p)({
    b: [e.v, o.W],
    p: {
        organizer: [3, {}],
        canShare: [2, false],
        showHelpSellBtn: [2, false],
        collectionActivityNo: [0, ''],
        ownerFansNum: [0, ''],
        ownerHisOrderNum: [0, ''],
        isHelpSell: [2, false],
        isAdmin: [2, false],
        participateCount: [1, 0],
        helpSellApplyIsUnderReview: [2, false],
        followerCount: [1, 0],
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
        markExtInfo: [4, []],
        vipEntryInfo: [3, {}],
        pointMallEntryInfo: [3, {}],
        isBrand: [2, false],
        marginTop: [0, ''],
        disableVipForward: [2, false],
        hidePositiveInfo: [2, false],
        isB: [2, false],
        hasLogin: [2, true],
        isForward: [2, false],
        showXCMaterialIcon: [2, false],
        isGroupAdmin: [2, false],
        chatRedPointValue: [1, 0],
        userNo: [0, ''],
        pageLoadFinish: [2, false]
    },
    d: {
        hasFollow: false,
        canReceiveSubscribeCoupon: false,
        $gray: {
            locationSubscribeMessage: false
        }
    },
    m: {
        goToChat() {
            this.t('goToChat');
        },
        updateSubscribeRedpacketInfo(o) {
            var { canReceiveSubscribeCoupon: i, subscribeRedPacketInfo: s, showSubscribeRedpacketDialog: t = false } = (0, e.g)(o);
            this.s({
                canReceiveSubscribeCoupon: i
            });
            this.t('updateSubscribeRedpacketInfo', {
                canReceiveSubscribeCoupon: i,
                subscribeRedPacketInfo: s,
                showSubscribeRedpacketDialog: t
            });
        },
        tm() {
            this.t('showRecommendDialog');
        },
        handleGoMyMemberCard() {
            this.t('handleGoMyMemberCard');
        },
        submitApplyHelpSell() {
            this.t('submitApplyHelpSell');
        },
        topShareCreatePoster() {
            this.t('topShareCreatePoster');
        },
        handleGoToPointMall() {
            this.t('handleGoToPointMall');
        },
        handleSubscribeChange(o) {
            var { isFollow: i } = (0, e.g)(o);
            var { canReceiveSubscribeCoupon: s } = this;
            var t = !!i;
            this.s({
                hasFollow: t,
                subscribeChange: true
            });
            this.t('handleSubscribeStatus');
            if (s && t) {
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
    border-image: linear-gradient(hsla(0, 0%, 100%, 0.4), hsla(0, 0%, 100%, 0));
    border-radius: 16rpx 16rpx 0 0;
    margin-bottom: -24rpx;
    padding: 32rpx 0 56rpx;
    position: relative;
    width: 100vw;
}
.hau .hav {
    backdrop-filter: blur(6px);
    background: hsla(0, 0%, 100%, 0.82);
    border-radius: 16rpx 16rpx 0 0;
    bottom: 0;
    height: 100%;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    width: 100%;
}
.hau .ehq {
    justify-content: space-between;
    padding: 0 32rpx;
    position: relative;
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
.hau .ehq .ehs {
    align-items: stretch;
    display: flex;
    flex-direction: row;
    height: 96rpx;
    justify-content: flex-start;
}
.hau .ehq .ehs .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 96rpx;
    margin-right: 16rpx;
    width: 96rpx;
}
.hau .ehq .ehs .eht {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.hau .ehq .ehs .eht .ehv {
    color: #151516;
    font-size: 32rpx;
    font-weight: 600;
    line-height: 1.3;
    max-width: 360rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.hau .ehq .ehs .eht .ehu {
    align-items: center;
    display: flex;
    width: 350rpx;
}
.hau .ehq .ehs .eht .ehu .adj {
    flex-shrink: 0;
    height: 32rpx;
    margin-left: 4rpx;
    margin-top: -2rpx;
    width: 56rpx;
}
.hau .ehq .ehx {
    align-items: center;
    display: flex;
}
.hau .ehq .ehx,
.hau .ehq .ehx .ehy {
    position: relative;
}
.hau .ehq .ehx .ehy .ehz {
    height: 20rpx;
    margin-right: 4rpx;
    width: 20rpx;
}
.hau .ehq .ehx .c6t {
    align-items: center;
    background: hsla(0, 0%, 100%, 0.6);
    border-radius: 8rpx;
    display: flex;
    height: 56rpx;
    justify-content: center;
    margin-left: 16rpx;
    width: 56rpx;
}
.hau .ehq .ehx .c6t .td {
    height: 40rpx;
    width: 40rpx;
}
.hau .ehq .ehx .c6t {
    position: relative;
}
.hau .ehq .ehx .c6t .nl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/89a7.png.slim.png');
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
    font-size: 28rpx;
    font-weight: 500;
    height: 56rpx;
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
.g7d {
    padding-top: 24rpx;
    position: relative;
}
.c06 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    justify-content: flex-start;
    line-height: 1;
    margin-top: 18rpx;
    width: 100%;
}
.c06 ._w {
    background-color: rgba(0, 0, 0, 0.16);
    height: 16rpx;
    margin: 0 12rpx;
    width: 1px;
}
</style>
