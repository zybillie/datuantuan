<template>
    <view>
        <v class="eho">
            <v class="ehp">
                <v class="ehq">
                    <v class="ehr">
                        <v class="ehs">
                            <v @tap.native="j2" class="bjb">
                                <g externalClass="h" resizeWidth="120" :src="organizer.avatar"></g>
                                <bs size="70" style="position: absolute; pointer-events: none; left: 0; top: 0" v-if="organizer.liveStatus === 1"></bs>
                            </v>
                            <v class="eht">
                                <v @tap.native="aek" class="ehu">
                                    <v class="ehv">{{ organizer.userName }}</v>
                                    <v class="ha2" v-if="showWholesaleTag">批发商</v>
                                    <g externalClass="ehw" src="https://promotion.pddpic.com/promo/ktt/wx/e838.png.slim.png"></g>
                                </v>
                                <v class="c06" v-if="ownerFansNum || ownerHisOrderNum">
                                    <v class="hkb" v-if="ownerFansNum">
                                        成员
                                        <text style="margin-left: 4rpx">{{ ownerFansNum || 0 }}</text>
                                    </v>
                                    <block v-if="ownerHisOrderNum && ownerFansNum">
                                        <v class="_w" v-if="ownerFansNum"></v>
                                        <v class="hka">
                                            跟团人次
                                            <text style="margin-left: 4rpx">{{ ownerHisOrderNum || 0 }}</text>
                                        </v>
                                    </block>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="ehx">
                        <v @tap.native="goToChat" :class="'c6t ' + ($isAcgTheme ? 'gc' : '')" v-if="!isGroupAdmin">
                            <v class="td"></v>
                            客服
                            <b4 dot externalClass="bic" v-if="chatRedPointValue"></b4>
                        </v>
                        <v class="ehy" v-if="!isB">
                            <bp
                                needPendingAfterFollow
                                @onSubscribeChange="handleSubscribeChange($event, { tagId: 'follow' })"
                                :followTemplateData="followTemplateData"
                                :followTrackingEle="followTrackingEle"
                                id="follow"
                                :isFollow="hasFollow"
                                :locationSubscribeMessage="locationSubscribeMessage"
                                useExternal="1"
                                :userNo="organizer.userNo"
                            >
                                <v :class="'eh0 ' + (hasFollow && (locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? 'oc' : 'ha3')">
                                    <g
                                        externalClass="ehz"
                                        :src="imgUtil.getCDNImgURL('wx/1ef8')"
                                        v-if="!(hasFollow && (locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true))"
                                    ></g>
                                    <e useNew @onImpr="CN">
                                        {{ hasFollow && (locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? '已订阅' : '订阅' }}
                                    </e>
                                </v>
                            </bp>
                            <i8
                                useIsSubscribe
                                @onSubscribeChange="handleSubscribeChange"
                                @triggerSubscribe="triggerSubscribe"
                                @updateSubscribeRedpacketInfo="updateSubscribeRedpacketInfo"
                                :followTrackingEle="followTrackingEle"
                                :isFollow="hasFollow"
                                :loadDataFinish="pageLoadFinish"
                                position="top"
                                :storageKey="followToastActivityKey"
                                :subscribeChange="subscribeChange"
                                :userNo="organizer.userNo"
                                v-if="organizer.userNo && pageLoadFinish"
                            ></i8>
                        </v>
                    </v>
                </v>
                <v class="cz8" v-if="labelList.length || showHelpSellIntroduce || showCaptainIntro || showHelpSellSection || showSupplyIntro || showCaptainIntroSection">
                    <wc
                        @share="tm"
                        @submitApplyHelpSellDialog="submitApplyHelpSell"
                        :captainData="organizer"
                        from="activityDetail"
                        :hasHelpSellRate="hasHelpSellRate"
                        :helpSellApplyIsUnderReview="helpSellApplyIsUnderReview"
                        :introTextPreview="introTextPreview"
                        :isHelpSell="isHelpSell"
                        :isSelf="isAdmin || isB"
                        :noBtn="noBtn"
                        :showSupplyIntro="organizer.showSupplyIntro"
                        :tagList="labelList"
                        :tagListWithWrap="labelListWithWrap"
                    ></wc>
                </v>
                <v class="ha0" v-if="!$isGroupAdmin && (vipEntryInfo.visible || pointMallEntryInfo.visible || organizer.markExtInfo.length)"></v>
                <v class="ha1" v-else></v>
                <v
                    class="g7d"
                    v-if="(!$isGroupAdmin && (vipEntryInfo.visible || pointMallEntryInfo.visible)) || (organizer.markExtInfo && organizer.markExtInfo.length && !hidePositiveInfo)"
                >
                    <jn
                        isFromActivity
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
        </v>
    </view>
</template>

<script>
import bp from '../../../e/bf/a';
import wc from './b/a';
import jn from '../../$/ey';
import i8 from '../../../activityAsy/a/f';
import __wtu_imp_e from '../../../e/b1/b';
import g from '../../../e/bz/d';
import b4 from '../../../e/p/a';
import bs from '../../../mainAsy/a/bt';
import a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var o = require('../../../c');
var t = require('..');
(0, o.p)({
    b: [o.v, t.W],
    p: {
        organizer: [
            3,
            {},
            function (t) {
                if (t) {
                    var { tagList: i = [], markExtInfo: s = [], labelList: a = [] } = t || {};
                    var l = o.d5.call(this, i, t);
                    var r = (0, o.k9)(l || [], 606);
                    var n = (0, o.ka)(s);
                    var c = (function (t, i) {
                        if (void 0 === t) {
                            t = [];
                        }
                        if ((t || []).length) {
                            var s = 0;
                            var { iconNum: a, tagStr: l } = (t || []).reduce(
                                (o, t) => {
                                    var { labelType: i, text: a, iconUrl: l } = t;
                                    if (2 === i) {
                                        s += 180;
                                    }
                                    if (l) {
                                        o.iconNum += 1;
                                    }
                                    o.tagStr += a;
                                    return e({}, o);
                                },
                                {
                                    iconNum: 0,
                                    tagStr: ''
                                }
                            );
                            var r = (0, o.ei)(l, 24);
                            return 36 * a + 20 * t.length + r + s > 606;
                        }
                    })(a || []);
                    this.s({
                        tagList: l,
                        tagListWithWrap: r,
                        showWholesaleTag: n,
                        labelList: a,
                        labelListWithWrap: c
                    });
                }
            }
        ],
        locationSubscribeMessage: [2, false],
        canShare: [2, false],
        showHelpSellBtn: [2, false],
        showHelpSellIntroduce: [2, false],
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
        showFollow: [2, false],
        followerCountText: [0, ''],
        followTrackingEle: [0, ''],
        markExtInfo: [4, []],
        vipEntryInfo: [3, {}],
        pointMallEntryInfo: [3, {}],
        isBrand: [2, false],
        marginTop: [0, ''],
        introImgPreview: [4, []],
        introTextPreview: [
            0,
            '',
            function (e) {
                if (e) {
                    this.s({
                        introTextPreview: e.replace(/\r?\n|\r/g, '')
                    });
                }
            }
        ],
        hasHelpSellRate: [2, false],
        noBtn: [2, false],
        disableVipForward: [2, false],
        hidePositiveInfo: [2, false],
        isB: [2, false],
        hasLogin: [2, true],
        isForward: [2, false],
        showXCMaterialIcon: [2, false],
        lockSubStatus: [2, false],
        lockSubStatusVal: [0, ''],
        isGroupAdmin: [2, false],
        chatRedPointValue: [1, 0],
        userNo: [0, ''],
        pageLoadFinish: [2, false],
        followTemplateData: [3, {}],
        roomId: [0, '']
    },
    d: {
        hasFollow: false,
        canReceiveSubscribeCoupon: false,
        showWholesaleTag: false,
        labelList: []
    },
    followComponent: null,
    m: {
        goToChat() {
            this.t('goToChat');
        },
        updateSubscribeRedpacketInfo(e) {
            var { canReceiveSubscribeCoupon: t, subscribeRedPacketInfo: i, showSubscribeRedpacketDialog: s = false } = (0, o.g)(e);
            this.s({
                canReceiveSubscribeCoupon: t
            });
            this.t('updateSubscribeRedpacketInfo', {
                canReceiveSubscribeCoupon: t,
                subscribeRedPacketInfo: i,
                showSubscribeRedpacketDialog: s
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
        triggerSubscribe() {
            this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
            if (this.followComponent) {
                this.followComponent.triggerSubscribe();
            }
        },
        handleSubscribeChange(e) {
            var { isFollow: t } = (0, o.g)(e);
            var { canReceiveSubscribeCoupon: i } = this;
            var s = !!t;
            this.s({
                hasFollow: s,
                subscribeChange: true
            });
            this.t('handleSubscribeStatus', {
                hasFollow: s
            });
            if (i && s) {
                this.t('showSubscribeRedPacket');
            }
            this.$click({
                page_el_sn: o.bC.feedsSubscribeEle,
                extParams: {
                    is_subscribe: s
                }
            });
        },
        createPoster() {
            this.t('handleShowPoster');
        },
        CN() {
            var { locationSubscribeMessage: e, lockSubStatus: t } = this;
            this.$impr({
                page_el_sn: o.bC.feedsSubscribeEle,
                extParams: {
                    is_subscribe_msg_show: e && !t
                }
            });
        },
        aek() {
            var { organizer: e } = this;
            (0, o.O)({
                url: o.L.captain,
                params: {
                    user_no: e.userNo
                }
            });
        }
    }
});
</script>
<style>
.eho {
    background-image: linear-gradient(180deg, hsla(0, 0%, 100%, 0), #f8f8f8 40rpx, #fff 98%);
    margin-bottom: 0rpx;
    margin-top: -40rpx;
    padding: 0 24rpx;
    position: relative;
    width: 750rpx;
}
.eho .ha0 {
    background: rgba(0, 0, 0, 0.03);
    display: block;
    height: 2rpx;
    margin-top: 24rpx;
    width: 650rpx;
}
.eho .ha1 {
    display: block;
    height: 32rpx;
}
.eho .ehp {
    background-image: linear-gradient(0deg, hsla(0, 0%, 96%, 0.82), #fff 66%, hsla(0, 0%, 100%, 0.84));
    border-radius: 16rpx;
    box-shadow: 0rpx -4rpx 0 0#fff;
    padding: 20rpx 24rpx 0rpx;
    position: relative;
}
.eho .ehp .ehq {
    align-items: center;
    display: flex;
    justify-content: space-between;
    position: relative;
}
.eho .ehp .ehq .ehr {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    padding: 12rpx 0;
}
.eho .ehp .ehq .ehs {
    align-items: stretch;
    display: flex;
    flex-direction: row;
    height: 72rpx;
    justify-content: flex-start;
    position: relative;
}
.eho .ehp .ehq .ehs .bjb {
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 72rpx;
    margin-right: 16rpx;
    width: 72rpx;
}
.eho .ehp .ehq .ehs .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 68rpx;
    width: 68rpx;
}
.eho .ehp .ehq .ehs .eht {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.eho .ehp .ehq .ehs .eht .ehu {
    align-items: center;
    display: flex;
    width: 308rpx;
}
.eho .ehp .ehq .ehs .eht .ehu .ehv {
    color: #151516;
    font-size: 32rpx;
    font-weight: 600;
    line-height: 1.3;
    max-width: 308rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.eho .ehp .ehq .ehs .eht .ehu .ehw {
    flex-shrink: 0;
    height: 30rpx;
    margin-left: 10rpx;
    width: 30rpx;
}
.eho .ehp .ehq .ehs .eht .ehu .ha2 {
    background-image: linear-gradient(135deg, #8da1be, #7a8fad);
    border-radius: 4rpx;
    color: #fff;
    flex-shrink: 0;
    font-size: 22rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-left: 8rpx;
    text-align: center;
    width: 82rpx;
}
.eho .ehp .ehq .ehx {
    align-items: center;
    display: flex;
    position: absolute;
    right: 0;
    top: 0;
}
.eho .ehp .ehq .ehx .ehy {
    margin-left: 16rpx;
    position: relative;
}
.eho .ehp .ehq .ehx .ehy .ehz {
    height: 20rpx;
    margin-right: 4rpx;
    width: 20rpx;
}
.eho .ehp .ehq .ehx .c6t {
    align-items: center;
    background: #fff;
    border: 2rpx solid rgba(7, 193, 96, 0.32);
    border-radius: 8rpx;
    box-sizing: border-box;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 24rpx;
    font-weight: 400;
    height: 44rpx;
    justify-content: center;
    line-height: 24rpx;
    position: relative;
    width: 108rpx;
}
.eho .ehp .ehq .ehx .c6t.gc {
    border: 2rpx solid rgba(123, 78, 255, 0.32) !important;
}
.eho .ehp .ehq .ehx .c6t.gc .td {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5842.png.slim.png') !important;
}
.eho .ehp .ehq .ehx .c6t .td {
    background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACoAAAAqBAMAAAA37dRoAAAAKlBMVEVHcEwGwV8JwmEGwWAHwmAJxGIJwmEHwWAHwmAGwmAIwmAHwWAHwmAIwmFI8ySWAAAADnRSTlMA/gXsghoz12m/VamWRICY9b8AAAGSSURBVHhepc+xaxNhGMfxLw/3hrSmw4+ThjQZXgIOHRyO0ihFISeR6nZUipNw4mBwO1ALZuli0c1kEie7tKtVJGt0FIfooP+Omjuau03xO37e531fHv49j3X3ux6roA2nWwpHR0mZ3W3lPU5KuCspPIgkXVvyT2l0tNe9NJxKOxQF0ut8xF5Knwv9pB1vxa+naufYUPv8a+/O9B7Ax5qxLNBFgFrUoVysFFjRq4quaAIch2lFXbQB/qxDtbgFLlqn2v0wYVUTqm3qLXXNoPYd7AdwL4GG+gTqe+K2Z1OH1KIeFhTqIqX+m57QCDtW6My7bKGTP4vlWtc7OL0KwZU57sNHuLB4ahssAfYAB9wN51i2QbXjpsfHLV/Vccfgjvpltrq2gUA9K6l/oD5gWZguh81lTZ8f9lj2sLi6FoWH5NNd6pHmFC+tg4F5Lo913QCw34u4Ew/YcKxWSp7Lnu6Go8GLwTRSeKNAW4u2VNS8iS90VdLBAkfPy9vo2f6jwddbJwn+XAO9IW+JUPvC39flP/oF6G9LSuKPTv4AAAAASUVORK5CYII=);
    background-size: contain;
    height: 28rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.eho .ehp .ehq .ehx .c6t .bic {
    position: absolute;
    right: 0;
    top: 0;
}
.eho .ehp .ehq .ehx .eh0 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    font-weight: 400;
    height: 44rpx;
    justify-content: center;
    line-height: 1;
    width: 108rpx;
}
.eho .ehp .ehq .ehx .eh0.ha3 {
    animation: BX_AniKey1-commonActivityHeader 2s steps(1) 0s 1 normal none;
}
@keyframes BX_AniKey1-commonActivityHeader {
    0.00% {
        transform: translate3D(0, 0, 0) rotate(0deg) scale(1, 1);
    }
    18.75% {
        transform: translate3D(0, 0, 0) rotate(-1.25deg) scale(1, 1);
    }
    20.83% {
        transform: translate3D(0, 0, 0) rotate(-2.5deg) scale(1, 1);
    }
    22.92% {
        transform: translate3D(0, 0, 0) rotate(-3.75deg) scale(1, 1);
    }
    25.00% {
        transform: translate3D(0, 0, 0) rotate(-2deg) scale(1, 1);
    }
    27.08% {
        transform: translate3D(0, 0, 0) rotate(0.5deg) scale(1, 1);
    }
    29.17% {
        transform: translate3D(0, 0, 0) rotate(3deg) scale(1, 1);
    }
    31.25% {
        transform: translate3D(0, 0, 0) rotate(2.5deg) scale(1, 1);
    }
    33.33% {
        transform: translate3D(0, 0, 0) rotate(0deg) scale(1, 1);
    }
    35.42% {
        transform: translate3D(0, 0, 0) rotate(-2.5deg) scale(1, 1);
    }
    37.50% {
        transform: translate3D(0, 0, 0) rotate(-3deg) scale(1, 1);
    }
    39.58% {
        transform: translate3D(0, 0, 0) rotate(-0.5deg) scale(1, 1);
    }
    41.67% {
        transform: translate3D(0, 0, 0) rotate(2deg) scale(1, 1);
    }
    43.75% {
        transform: translate3D(0, 0, 0) rotate(3.5deg) scale(1, 1);
    }
    45.83% {
        transform: translate3D(0, 0, 0) rotate(1deg) scale(1, 1);
    }
    47.92% {
        transform: translate3D(0, 0, 0) rotate(-1.5deg) scale(1, 1);
    }
    50.00% {
        transform: translate3D(0, 0, 0) rotate(-4deg) scale(1, 1);
    }
    52.08% {
        transform: translate3D(0, 0, 0) rotate(-2.75deg) scale(1, 1);
    }
    54.17% {
        transform: translate3D(0, 0, 0) rotate(-1.5deg) scale(1, 1);
    }
    56.25% {
        transform: translate3D(0, 0, 0) rotate(-0.25deg) scale(1, 1);
    }
    100.00%,
    58.33% {
        transform: translate3D(0, 0, 0) rotate(0deg) scale(1, 1);
    }
}
.eho .ehp .ehq .ehx .eh0.oc {
    opacity: 0.3;
}
.eho .ehp .ehq .ehx .eh0 .td {
    height: 20rpx;
    margin-right: 4rpx;
    width: 20rpx;
}
.eho .g7d {
    position: relative;
}
.eho .c06 {
    align-items: center;
    color: hsla(0, 0%, 61%, 0.7);
    display: flex;
    font-size: 24rpx;
    justify-content: flex-start;
    line-height: 1;
    margin-top: 18rpx;
    width: 100%;
}
.eho .c06 ._w {
    background-color: rgba(0, 0, 0, 0.16);
    height: 16rpx;
    margin: 0 12rpx;
    width: 1px;
}
</style>
