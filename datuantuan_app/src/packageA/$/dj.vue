<template>
    <view>
        <v @tap.native="qm" :class="'ahe ' + (canReceive ? 'ahf' : '')" v-if="showRedPacketEntry">
            <v class="ahg" v-if="!canReceive">
                <q hideHour notStart @activityStart="qp" splitStyle="_p" :startTime="startTime" timeWrapStyle="ahh"></q>
            </v>
        </v>
        <c @close="qn" closeType="act" v-if="showRedPacketDialog">
            <v class="gz" v-if="receiveStatus === RECEIVE_STAUS.CAN">
                <j externalClass="ahi" :src="ownerAvatar"></j>
                <v class="ahj">
                    <v class="j2">{{ ownerNickName }}</v>
                    的红包
                </v>
                <v class="g5">
                    {{ couponAmount }}
                    <text>元</text>
                </v>
                <v class="dl" v-if="isNormal">无门槛</v>
                <v class="dl" v-else>满{{ couponThreshold }}可用</v>
                <v @tap.native="qo" class="btn" v-if="viewDuration && !canReceive">
                    再看
                    <q hideHour notStart @activityStart="qp" splitStyle="_p" :startTime="startTime" timeWrapStyle="ahk"></q>
                    后可领
                </v>
                <a
                    @tap.native="qo"
                    src="/static/packageA/$/wx/54d1.gif"
                    vClass="ahl"
                    v-else-if="needSubscribe && (!isSubscribed || (locationSubscribeMessage && lockSubStatusVal !== SUBSCRIBE_STATUS.ACCEPT))"
                ></a>
                <a @tap.native="qo" src="/static/packageA/$/wx/0040.gif" vClass="ahl" v-else></a>
            </v>
            <v class="ahm" v-else-if="receiveStatus === RECEIVE_STAUS.HAS">
                <v class="jn">
                    <v class="ahn">
                        <v class="aho">
                            <text>¥</text>
                            {{ couponAmount }}
                        </v>
                        <v class="ahp">
                            <block v-if="isNormal">无门槛</block>
                            <block v-else>满{{ couponThreshold }}可用</block>
                        </v>
                    </v>
                    <v class="ahq">
                        <v class="ahr" v-if="activityTitle">仅该团长的指定团购可用：{{ activityTitle }}</v>
                        <v class="ahs" v-else>仅该团长团可用</v>
                        <v class="aht">{{ expireTime }}前有效</v>
                    </v>
                </v>
                <v @tap.native="qq" class="ahu"></v>
            </v>
            <v @tap.native="qn" class="ahv" v-else></v>
        </c>
        <bp @onSubscribeChange="onSubscribeChange($event, { tagId: 'follow' })" id="follow" :locationSubscribeMessage="locationSubscribeMessage" useExternal="0"></bp>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import bp from '../../e/bf/a';
import q from '../../e/eg/b';
import j from '../../e/b6/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/a');
var t = require('../../c');
var i = require('./k.js');
var a = {
    CAN: 1,
    HAS: 2,
    CLOSE: 3
};
(0, t.p)({
    b: [t.v, i.f],
    p: {
        showId: [0, ''],
        ownerUserNo: [0, ''],
        locationSubscribeMessage: [2, false],
        isSubscribed: [2, false]
    },
    d: {
        showRedPacketEntry: false,
        receiveStatus: 0,
        eventNo: '',
        couponAmount: '',
        isNormal: true,
        couponThreshold: '',
        ownerNickName: '',
        ownerAvatar: '',
        activityNo: '',
        activityTitle: '',
        viewDuration: 0,
        needSubscribe: false,
        expireTime: '',
        RECEIVE_STAUS: a,
        showRedPacketDialog: false,
        canReceive: false,
        startTime: 0,
        serverTime: 0
    },
    intervalOut: 0,
    lastRedPacketInfo: {
        lastReceiveStatus: 0,
        lastEventNo: ''
    },
    hasViewRedPacketMp: {},
    lifetimes: {
        attached() {
            var e = (0, t.aF)(() => JSON.parse(t.w.getStorageSync('150')), {});
            this.hasViewRedPacketMp = e || {};
            this.ql();
        },
        detached() {
            if (this.intervalOut) {
                clearInterval(this.intervalOut);
            }
        }
    },
    m: {
        ql: (0, t._)(function () {
            var that = this;
            return (0, t.f)(that.queryLiveCouponInfo(), function () {
                if (that.intervalOut) {
                    clearInterval(that.intervalOut);
                }
                that.intervalOut = setInterval(() => {
                    that.queryLiveCouponInfo();
                }, 5000);
            });
        }),
        queryLiveCouponInfo: (0, t._)(function () {
            var that = this;
            var { showId: i, ownerUserNo: o } = that;
            if (i && o) {
                return (0, t.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/live_show/red_packet/query_coupon_info',
                            $c: true,
                            $e: true,
                            noRequestLog: true,
                            data: {
                                ktt_show_id: i,
                                owner_user_no: o
                            }
                        })
                        .catch(t.e),
                    function (t) {
                        if (null == t ? void 0 : t.result) {
                            var {
                                receiveStatus: i,
                                eventNo: o,
                                couponAmount: r,
                                eventType: s,
                                couponThreshold: n,
                                activityNo: c,
                                title: u,
                                ownerNickName: v,
                                ownerAvatar: l,
                                viewDuration: h = 0,
                                needSubscribe: d
                            } = t.result;
                            var S = new Date().getTime();
                            var { lastReceiveStatus: w, lastEventNo: p } = that.lastRedPacketInfo || {};
                            if (w === i && p === o) {
                                return;
                            }
                            that.lastRedPacketInfo = {
                                lastReceiveStatus: i,
                                lastEventNo: o
                            };
                            var b = that.hasViewRedPacketMp[o];
                            that.s({
                                showRedPacketEntry: i === a.CAN,
                                receiveStatus: i,
                                eventNo: o,
                                couponAmount: r,
                                isNormal: 38 === s,
                                couponThreshold: n,
                                ownerNickName: v,
                                ownerAvatar: l,
                                activityNo: c,
                                activityTitle: u || '',
                                viewDuration: h,
                                needSubscribe: d,
                                startTime: S + 1000 * h,
                                serverTime: S,
                                canReceive: !h || !!b
                            });
                        }
                    }
                );
            }
        }),
        qm() {
            this.s({
                showRedPacketDialog: true
            });
            if (this.intervalOut) {
                clearInterval(this.intervalOut);
            }
        },
        qn() {
            this.s({
                showRedPacketDialog: false
            });
            this.ql();
        },
        onSubscribeChange(e) {
            var { isFollow: i } = (0, t.g)(e);
            if (i) {
                this.t('changeSubscribed', {
                    isSubscribed: i
                });
                this.receiveCoupon();
            }
        },
        qo() {
            var { needSubscribe: e, canReceive: t, locationSubscribeMessage: i, isSubscribed: a, lockSubStatusVal: o, SUBSCRIBE_STATUS: r, ownerUserNo: s } = this;
            if (t) {
                e && (!a || (i && o !== r.ACCEPT)) ? this.triggerFollowSubscribe(s, a) : this.receiveCoupon();
            }
        },
        receiveCoupon: (0, t._)(function () {
            var that = this;
            var { eventNo: i, ownerUserNo: o } = that;
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/live_show/red_packet/send_coupon',
                        $c: true,
                        data: {
                            owner_user_no: o,
                            event_no: i
                        }
                    })
                    .catch(t.e),
                function (i) {
                    if (null == i ? void 0 : i.result) {
                        var { sendSuccess: o, couponInfoVo: r } = i.result;
                        var { expireTime: s } = r || {};
                        that.s({
                            receiveStatus: o ? a.HAS : a.CLOSE,
                            expireTime: t.N.formatTime(s / 1000, 'YYYY/MM/dd hh:mm')
                        });
                    }
                }
            );
        }),
        qp() {
            var { eventNo: i } = this;
            var a = e({}, i, true);
            t.w.setStorageSync('150', JSON.stringify(a));
            this.s({
                canReceive: true
            });
        },
        qq() {
            this.qn();
            this.t('toggleGoodsList');
        }
    }
});
</script>
<style>
.ahe {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d109.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 108rpx;
    left: 24rpx;
    position: fixed;
    top: 269rpx;
    width: 108rpx;
    z-index: 101;
}
.ahe.ahf {
    animation: shake 3s linear infinite;
}
.ahe .ahg {
    align-items: center;
    background: linear-gradient(109deg, #eef4f8, #f0fefa);
    border-radius: 18rpx;
    bottom: 4rpx;
    display: flex;
    height: 34rpx;
    justify-content: center;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 98rpx;
    z-index: 9;
}
.ahe .ahg,
.ahe .ahg .ahh {
    color: #ff6722;
    font-size: 26rpx;
    font-weight: 700;
}
.ahe .ahg .ahh {
    line-height: 1;
}
.gz {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fca2.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
    flex-direction: column;
    height: 718rpx;
    padding-top: 66rpx;
    position: relative;
    width: 586rpx;
}
.gz .ahi {
    border-radius: 50%;
    height: 96rpx;
    width: 96rpx;
}
.gz .ahj {
    align-items: center;
    color: #fff4df;
    display: flex;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 36rpx;
    margin-top: 24rpx;
}
.gz .ahj .j2 {
    max-width: 380rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gz .g5 {
    align-items: baseline;
    color: #ffe6ae;
    display: flex;
    font-family: ktt-number;
    font-size: 96rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 48rpx;
}
.gz .g5 text {
    font-size: 30rpx;
    transform: translateY(-4rpx);
}
.gz .dl,
.gz .g5 text {
    font-weight: 700;
    line-height: 1;
}
.gz .dl {
    color: #ffe6ae;
    font-size: 26rpx;
    margin-top: 8rpx;
}
.gz .btn {
    align-items: center;
    background: #ff3435;
    border: 2px solid #ffdaa3;
    border-radius: 54rpx;
    display: flex;
    height: 108rpx;
    justify-content: center;
    margin-top: 70rpx;
    width: 396rpx;
}
.gz .btn,
.gz .btn .ahk {
    color: #ffe0b3;
    font-size: 40rpx;
    font-weight: 700;
}
.gz .btn .ahk {
    line-height: 1;
}
.gz .ahl {
    height: 154rpx;
    margin-top: 44rpx;
    width: 472rpx;
}
._p {
    margin: 0 !important;
}
.ahm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/79aa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 656rpx;
    padding-top: 174rpx;
    position: relative;
    width: 578rpx;
}
.ahm .jn {
    align-items: center;
    display: flex;
    height: 148rpx;
    margin: 0 auto;
    width: 428rpx;
}
.ahm .jn .ahn {
    text-align: center;
    width: 154rpx;
}
.ahm .jn .ahn .aho {
    align-items: baseline;
    color: #ff6722;
    display: flex;
    font-family: ktt-number;
    font-size: 56rpx;
    justify-content: center;
    line-height: 1;
}
.ahm .jn .ahn .aho text {
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
}
.ahm .jn .ahn .ahp {
    color: #ff6722;
    font-size: 22rpx;
    line-height: 24rpx;
    margin-top: 4rpx;
}
.ahm .jn .ahq {
    margin-left: 24rpx;
    padding-top: 2rpx;
}
.ahm .jn .ahq .ahr {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 26rpx;
    font-weight: 700;
    line-height: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 236rpx;
    word-break: break-all;
}
.ahm .jn .ahq .ahs {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
}
.ahm .jn .ahq .aht {
    color: #9c9c9c;
    font-size: 20rpx;
    line-height: 24rpx;
    margin-top: 16rpx;
}
.ahm .ahu {
    bottom: 48rpx;
    height: 120rpx;
    left: 40rpx;
    position: absolute;
    width: 500rpx;
}
.ahv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/445b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 656rpx;
    width: 578rpx;
}
@keyframes shake {
    55% {
        transform: rotate(0);
    }
    60% {
        transform: rotate(7deg);
    }
    65% {
        transform: rotate(-7deg);
    }
    70% {
        transform: rotate(7deg);
    }
    75% {
        transform: rotate(-7deg);
    }
    80% {
        transform: rotate(7deg);
    }
    85% {
        transform: rotate(0);
    }
}
</style>
