<template>
    <view>
        <v class="by5">
            <g externalClass="h" :src="avatar"></g>
            <v class="g4">{{ nickName }}</v>
            <v class="by6">{{ '个人主页' }}</v>
            <block v-if="!isPast">
                <v class="a5c" v-if="needCountDown">
                    <v>距开播还有：</v>
                    <v class="a5d a04">{{ hour }}</v>
                    <v class="a5e">时</v>
                    <v class="a5d a04">{{ min }}</v>
                    <v class="a5e">分</v>
                    <v class="a5d a04">{{ sec }}</v>
                    <v class="a5f">秒</v>
                </v>
                <v class="a5c" v-else>
                    <v>开播时间：</v>
                    <v class="a5d">{{ dateArr[0] }}</v>
                    <v class="a5e">月</v>
                    <v class="a5d">{{ dateArr[1] }}</v>
                    <v class="a5e">日</v>
                    <v class="a5d">{{ dateArr[2] }}</v>
                    <v class="a5f">:</v>
                    <v class="a5d">{{ dateArr[3] }}</v>
                </v>
            </block>
            <block v-if="isB">
                <v class="by7" v-if="isPast">已过开播时间</v>
                <v class="by8" v-else-if="canSubscribe">
                    <v @tap.native="handleSubscribe" :class="'aac ' + (subscribeAccept ? 'by-' : '')">
                        <g externalClass="avv" :src="subscribeAccept ? imgUtil.getCDNImgURL('wx/fb66') : imgUtil.getCDNImgURL('wx/59c2')"></g>
                        {{ subscribeAccept ? '已设置开播提醒' : '提醒我开播' }}
                    </v>
                    <v @tap.native="handleRedPacketDetail" class="by9" v-if="reserveRedPacketVo.eventNo">
                        <v>{{ reserveRedPacketVo.isUsing ? '预约红包已设置' : '预约红包已停发' }}</v>
                        <g externalClass="by_" src="https://promotion.pddpic.com/promo/ktt/wx/2500.png.slim.png"></g>
                    </v>
                </v>
            </block>
            <block v-else>
                <block v-if="isPast">
                    <v class="bza" v-if="!isExceed30Min">
                        <g externalClass="avv" src="https://promotion.pddpic.com/promo/ktt/wx/3092.png.slim.png"></g>
                        团长火速赶来中
                    </v>
                    <v class="bzb" v-else>
                        <v class="gr">本场直播已失效</v>
                        <v @tap.native="go2Home" class="bzc">返回首页</v>
                    </v>
                </block>
            </block>
            <v class="bzd">
                <block v-if="isB">
                    <v @tap.native="v0" :class="'btn biw ' + (isPast ? 'bzf' : '')">立即开播</v>
                    <v @tap.native="handleShare" class="btn _g" v-if="!isPast">
                        <g externalClass="as-" src="https://promotion.pddpic.com/promo/ktt/wx/111a.png.slim.png"></g>
                        分享
                    </v>
                </block>
                <v @tap.native="handleSubscribe" :class="'btn _g ' + (!canSubscribe || subscribeAccept ? 'ab' : '')" v-else-if="!isPast && showCustomSubscribe">
                    <g externalClass="as-" src="https://promotion.pddpic.com/promo/ktt/wx/0c7c.png.slim.png"></g>
                    <e useNew @onImpr="v1">{{ !canSubscribe ? '直播即将开始' : subscribeAccept ? '已设置提醒' : '提醒我' }}</e>
                    <g
                        externalClass="bze"
                        src="https://promotion.pddpic.com/promo/ktt/wx/eb4a.png.slim.png"
                        v-if="receiveStatus === RECEIVE_STAUS.CAN && canSubscribe && !subscribeAccept"
                    ></g>
                </v>
            </v>
        </v>
        <d8
            @changeSubscribeGuide="tf($event, { tagId: 'subscribeGuide' })"
            @onSubscribeChange="updateLockSubStatus($event, { tagId: 'subscribeGuide' })"
            @updateLockSubStatus="updateLockSubStatus($event, { tagId: 'subscribeGuide' })"
            :guideSrc="imgUtil.getCDNImgURL('wx/8772')"
            id="subscribeGuide"
            scene="liveReservation"
            templateName="liveSub"
            :triggerSubscribe="triggerSubscribe"
            :unAuthGuideSrc="imgUtil.getCDNImgURL('wx/03fc.gif')"
            unAuthGuideTitle="两步操作，直播开播不错过"
        ></d8>
        <c @close="qn" closeType="act" v-if="showRedPacketDialog">
            <v class="vv">
                <v class="bzg">预约成功</v>
                <v class="bzh">直播开始前3分钟将会提醒你</v>
                <v @tap.native="v4" class="bzi" v-if="receiveStatus === RECEIVE_STAUS.HAS">
                    <v class="bzj">
                        <v class="bzk">
                            <v class="bzl">
                                <text>¥</text>
                                {{ couponAmountYuan }}
                            </v>
                            <v class="vx" v-if="couponThresholdYuan">满{{ couponThresholdYuan }}可用</v>
                            <v class="vx" v-else>无门槛</v>
                        </v>
                        <v class="bzm">
                            <v class="bzo" v-if="activityTitle">仅该团长的指定团购可用：{{ activityTitle }}</v>
                            <v class="bzn" v-else>仅该团长团可用</v>
                            <v class="d1">{{ expireTime }}前有效</v>
                        </v>
                    </v>
                </v>
                <g @tap.native="qn" externalClass="bzp" src="https://promotion.pddpic.com/promo/ktt/wx/092d.png.slim.png" v-else></g>
            </v>
        </c>
    </view>
</template>

<script>
import __wtu_imp_e from '../../../e/b1/b';
import c from '../../../e/b4/e/a';
import d8 from '../../../mainAsy/a/cj';
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../c');
var t = 3600000;
var i = 8413266;
var s = 'test' === e.aC.env ? ['xb_DXbpokf7zlG5sDeZ3MCuHINSsE9Yc9vE9PvNCEkg'] : ['50O-0veuxio0nNruoWArPYcJVBiW7oAu86CKvn0FthY'];
var o = {
    CAN: 1,
    HAS: 2,
    CLOSE: 3
};
(0, e.p)({
    b: [e.du, e.dF],
    p: {
        avatar: [0, ''],
        nickName: [0, ''],
        title: [0, ''],
        isPast: [2, false],
        needCountDown: [2, false],
        dateArr: [4, []],
        liveShowStartTime: [
            1,
            Date.now(),
            function (e) {
                this.vZ(e);
            }
        ],
        isB: [2, false],
        subscribeAccept: [2, false],
        showId: [0, ''],
        externalSourceId: [0, ''],
        showCustomSubscribe: [2, false],
        reserveRedPacketVo: [
            3,
            {},
            function () {
                var { reserveRedPacketVo: e, isB: t } = this;
                if (!t && e.eventNo) {
                    this.queryLiveCouponInfo();
                }
            }
        ],
        ownerUserNo: [0, '']
    },
    pageLifetimes: {
        show() {
            var e;
            if (null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$hasShow) {
                this.checkSettingBackCaptainSubscribe();
            }
        }
    },
    subscribeGuideComp: null,
    isSubscribeLoading: false,
    d: {
        isPast: false,
        needCountDown: false,
        dateArr: [],
        canSubscribe: false,
        triggerSubscribe: false,
        showSupplyGroupSubscribeDialog: false,
        receiveStatus: 0,
        couponAmountYuan: '',
        couponThresholdYuan: '',
        couponPeriod: 0,
        activityNo: '',
        activityTitle: '',
        expireTime: '',
        RECEIVE_STAUS: o
    },
    m: {
        vZ(i) {
            var s = Date.now();
            var o = s > i;
            var r = !o && i - s <= t;
            var a = e.N.formatTime(i / 1000, 'MM/dd hh:mm');
            var [u, n] = (a || '').split(' ');
            var [c, h] = u.split('/');
            var [d, b] = n.split(':');
            var l = t / (this.isB ? 4 : 20);
            var v = !o && i - s > l;
            var p = s - i > 1800000;
            this.s({
                isPast: o,
                needCountDown: r,
                dateArr: [c, h, d, b],
                canSubscribe: v,
                isExceed30Min: p
            });
        },
        handleSubscribe() {
            var { isB: e, subscribeAccept: t, canSubscribe: i } = this;
            (e && t) || !i || (e || !t ? this.showSubscribeGuide() : this.v3(false));
        },
        v0() {
            this.t('start');
        },
        handleShare() {
            this.t('onShare');
        },
        aG() {
            this.t('end');
            this.s({
                isPast: true,
                needCountDown: false
            });
        },
        v1() {
            this.$impr({
                page_el_sn: i
            });
        },
        v2() {
            this.s({
                canSubscribe: false
            });
        },
        aH() {
            var { liveShowStartTime: e, isB: i, needCountDown: s } = this;
            var o = [];
            if (s) {
                var r = t / (i ? 4 : 20);
                o.push({
                    endTime: {
                        time: e - r,
                        callback: this.v2.bind(this)
                    }
                });
            }
            return o;
        },
        showSubscribeGuide() {
            this.s({
                triggerSubscribe: !this.triggerSubscribe
            });
        },
        updateLockSubStatus(t) {
            var { isFollow: i } = (0, e.g)(t);
            if (i) {
                this.v3(true);
            }
        },
        go2Home() {
            (0, e.dz)({
                url: e.L.index
            });
        },
        v3(e) {
            this.isSubscribeLoading = true;
            var { showId: t, externalSourceId: s, isB: r, receiveStatus: a } = this;
            this.$baseRequest({
                url: '/api/ktt_group/live_show/subscribe',
                data: {
                    ktt_show_id: t,
                    external_source_id: s,
                    operate_type: e ? 1 : 2
                },
                $c: true
            })
                .then(() => {
                    this.isSubscribeLoading = false;
                    this.s({
                        subscribeAccept: e
                    });
                    !r && e && a === o.CAN
                        ? this.sx()
                        : this.$showToast({
                              title: r ? '设置提醒成功，直播开始前15分钟提醒你' : e ? '设置提醒成功，直播开始前3分钟提醒你' : '已取消提醒'
                          });
                    if (!r && e) {
                        this.$click({
                            page_el_sn: i,
                            extParams: {
                                ktt_show_id: t,
                                external_source_id: s
                            }
                        });
                    }
                })
                .catch((e) => {
                    this.isSubscribeLoading = false;
                    this.$showToast({
                        title: e.errorMsg
                    });
                });
        },
        tf(t) {
            var { showSubscribeGuide: i } = (0, e.g)(t);
            this.s({
                showSupplyGroupSubscribeDialog: i
            });
        },
        getSubscribeGuideComp() {
            this.subscribeGuideComp || (this.subscribeGuideComp = this.zpSelectComponent('#subscribeGuide'));
            return this.subscribeGuideComp;
        },
        checkSettingBackCaptainSubscribe: (0, e._)(function () {
            var t;
            var that = this;
            return (0, e.f)(that.settingBackSubscribeStatusChange([s]), function (e) {
                var [s] = e;
                var { showSupplyGroupSubscribeDialog: o } = that;
                if (s && o) {
                    that.$showToast({
                        title: '设置成功，请点击订阅'
                    });
                    that.s({
                        showSupplyGroupSubscribeDialog: false
                    });
                    var r = that.getSubscribeGuideComp();
                    if (r && (null === (t = null == r ? void 0 : r.data) || void 0 === t ? void 0 : t.showSubscribeGuidePanel)) {
                        null == r || r.switchGuidePanel();
                    }
                }
            });
        }),
        handleRedPacketDetail() {
            this.t('handleRedPacketDetail');
        },
        queryLiveCouponInfo: (0, e._)(function () {
            var that = this;
            var {
                ownerUserNo: i,
                reserveRedPacketVo: { eventNo: s }
            } = that;
            if (s && i) {
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/live_show/red_packet/query_reserve_coupon_info',
                            $c: true,
                            $e: true,
                            data: {
                                owner_user_no: i,
                                event_no: s
                            }
                        })
                        .catch(e.e),
                    function (e) {
                        if (null == e ? void 0 : e.result) {
                            var { receiveStatus: i, couponAmount: s, eventType: o, couponThreshold: r, couponPeriod: a, activityNo: u, title: n } = e.result;
                            that.s({
                                receiveStatus: i,
                                couponAmountYuan: s,
                                couponThresholdYuan: 38 === o ? '' : r,
                                couponPeriod: a,
                                activityNo: u,
                                activityTitle: n
                            });
                        }
                    }
                );
            }
        }),
        sx: (0, e._)(function () {
            var that = this;
            var {
                reserveRedPacketVo: { eventNo: i },
                ownerUserNo: s
            } = that;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/live_show/red_packet/send_coupon',
                        $c: true,
                        $e: true,
                        data: {
                            owner_user_no: s,
                            event_no: i
                        }
                    })
                    .catch((e) => {
                        var { errorCode: i, errorMsg: s } = e;
                        900002 === i || 410000 === i
                            ? that.s({
                                  receiveStatus: o.CLOSE,
                                  showRedPacketDialog: true
                              })
                            : that.$showToast({
                                  title: s
                              });
                    }),
                function (i) {
                    if (null == i ? void 0 : i.result) {
                        var { sendSuccess: s, couponInfoVo: r } = i.result;
                        var { expireTime: a } = r || {};
                        that.s({
                            receiveStatus: s ? o.HAS : o.CLOSE,
                            showRedPacketDialog: true,
                            expireTime: e.N.formatTime(a / 1000, 'YYYY/MM/dd hh:mm')
                        });
                    }
                }
            );
        }),
        qn() {
            this.s({
                showRedPacketDialog: false
            });
        },
        v4() {
            var { ownerUserNo: t, activityNo: i } = this;
            (0, e.O)(
                i
                    ? {
                          url: e.L.activity,
                          params: {
                              collection_activity_no: i
                          }
                      }
                    : {
                          url: e.L.captain,
                          params: {
                              user_no: t
                          }
                      }
            );
        }
    }
});
</script>
<style>
.by5 {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 100vh;
    justify-content: center;
    text-align: center;
    width: 100vw;
}
.h {
    border-radius: 50%;
    display: block;
    height: 132rpx;
    margin: 0 auto;
    width: 132rpx;
}
.g4 {
    font-size: 28rpx;
    font-weight: 700;
    margin-top: 28rpx;
}
.by6,
.g4 {
    color: #fff;
}
.by6 {
    font-size: 40rpx;
    font-weight: 500;
    line-height: 40rpx;
    margin-top: 128rpx;
}
.by7 {
    color: #fff;
    opacity: 0.75;
}
.a5c,
.by7 {
    font-size: 28rpx;
    margin-top: 48rpx;
}
.a5c {
    color: hsla(0, 0%, 100%, 0.75);
    display: inline-flex;
    font-family: ktt-number;
    line-height: 40rpx;
}
.a5c .a5d {
    color: #fff;
    font-size: 40rpx;
    position: relative;
    top: -2px;
}
.a5c .a04 {
    color: #ff6722;
}
.a5c .a5e {
    margin: 0 8rpx;
}
.a5c .a5f {
    margin: 0 4rpx;
}
.by8 {
    justify-content: center;
    margin-top: 24rpx;
}
.by8,
.by8 .by9 {
    align-items: center;
    display: flex;
}
.by8 .by9 {
    background: hsla(0, 0%, 100%, 0.1);
    border-radius: 8rpx;
    color: #fff;
    font-size: 24rpx;
    height: 40rpx;
    line-height: 1;
    margin-left: 16rpx;
    padding: 0 12rpx 0 16rpx;
}
.by8 .by9 .by_ {
    height: 24rpx;
    width: 24rpx;
}
.aac {
    align-items: center;
    background: hsla(0, 0%, 100%, 0.1);
    border-radius: 8rpx;
    color: hsla(0, 0%, 100%, 0.95);
    display: inline-flex;
    font-size: 24rpx;
    height: 40rpx;
    justify-content: center;
    line-height: 1;
    width: 184rpx;
}
.aac.by- {
    color: hsla(0, 0%, 100%, 0.5);
    width: 232rpx;
}
.aac .avv {
    height: 24rpx;
    margin-right: 8rpx;
    width: 24rpx;
}
.bza {
    align-items: center;
    color: hsla(0, 0%, 100%, 0.75);
    display: inline-flex;
    font-size: 34rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 48rpx;
}
.bza .avv {
    height: 34rpx;
    margin-right: 16rpx;
    width: 34rpx;
}
.bzb {
    margin-top: 48rpx;
    width: 100%;
}
.bzb .gr {
    color: hsla(0, 0%, 100%, 0.75);
    font-size: 28rpx;
    line-height: 1;
}
.bzb .bzc {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin: 128rpx 48rpx 0;
}
.bzb .bzc,
.bzd {
    align-items: center;
    display: flex;
}
.bzd {
    justify-content: space-between;
    margin-top: 128rpx;
    padding: 0 48rpx;
    width: 100%;
}
.bzd .btn {
    align-items: center;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex-grow: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    margin-right: 22rpx;
    position: relative;
}
.bzd .btn:last-child {
    margin-right: 0;
}
.bzd .btn.ab {
    opacity: 0.5;
}
.bzd .btn .bze {
    animation: btnTips 1.6s linear 0s infinite;
    height: 56rpx;
    left: 50%;
    position: absolute;
    top: -64rpx;
    transform: translateX(-50%);
    width: 196rpx;
}
.bzd .biw {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    color: #07c160;
}
.bzd .as- {
    height: 34rpx;
    margin-right: 12rpx;
    width: 34rpx;
}
.bzd ._g,
.bzd .bzf {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
}
.vv .bzg {
    color: #ffe6ae;
    font-size: 48rpx;
    font-weight: 700;
}
.vv .bzg,
.vv .bzh {
    line-height: 1;
    text-align: center;
}
.vv .bzh {
    color: #fec;
    font-size: 30rpx;
    margin-top: 24rpx;
}
.vv .bzi {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0003.png.slim.png');
    height: 656rpx;
    margin-top: 48rpx;
    padding-top: 174rpx;
    width: 578rpx;
}
.vv .bzi,
.vv .bzi .bzj {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.vv .bzi .bzj {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/85e3.png.slim.png');
    display: flex;
    height: 148rpx;
    margin: 0 auto;
    width: 428rpx;
}
.vv .bzi .bzj .bzk {
    text-align: center;
    width: 154rpx;
}
.vv .bzi .bzj .bzl {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 56rpx;
    line-height: 1;
}
.vv .bzi .bzj .bzl text {
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
}
.vv .bzi .bzj .vx {
    color: #ff6722;
    font-size: 22rpx;
    line-height: 24rpx;
    margin-top: 8rpx;
}
.vv .bzi .bzj .bzm {
    padding-left: 24rpx;
}
.vv .bzi .bzj .bzm .bzn {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
}
.vv .bzi .bzj .bzm .bzo {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 26rpx;
    font-weight: 700;
    line-height: 34rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 236rpx;
    word-break: break-all;
}
.vv .bzi .bzj .bzm .d1 {
    color: #9c9c9c;
    font-size: 20rpx;
    line-height: 24rpx;
    margin-top: 16rpx;
}
.vv .bzp {
    height: 656rpx;
    margin-top: 48rpx;
    width: 578rpx;
}
@keyframes btnTips {
    0% {
        top: -64rpx;
    }
    50% {
        top: -90rpx;
    }
    100% {
        top: -64rpx;
    }
}
</style>
