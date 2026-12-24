<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="showPageData && couponSceneId ? '扫码领优惠' : '超值优惠券'"></el>
            <block v-if="showPageData">
                <v
                    class="g30"
                    :style="'width: 100vw;height:100vh; background-image:url(' + couponSceneBg.bg + ');background-size: contain;background-repeat: no-repeat; '"
                    v-if="receiveStatus === RECEIVE_STATUS.canReceive && couponSceneId"
                >
                    <v class="g31">
                        <v class="g32">请输入领券密码</v>
                        <input
                            @blur="bindCodeInputBlur"
                            @input="bindCodeChange"
                            class="dsc"
                            cursorSpacing="10"
                            maxlength="30"
                            placeholder="请输入密码"
                            placeholderStyle="color:#9C9C9C;font-size:30rpx;line-height:36rpx;text-align:center"
                            type="text"
                            :value="inputCode"
                        />
                        <v @tap.native="handleReceive" class="ca">立即领取</v>
                    </v>
                </v>
                <e useNew :log="trackingData.receiveEleImpr" v-else-if="receiveStatus === RECEIVE_STATUS.canReceive">
                    <v class="g3w">
                        <v class="dcq">
                            <v @tap.native="handleToCaptain" class="ahj">
                                <j externalClass="h" :src="ownerAvatar"></j>
                                <v class="j2">{{ ownerNickName }}</v>
                            </v>
                            <v class="dl">送您一张超值优惠券</v>
                            <v @tap.native="handleReceive" class="vv">
                                <v class="g5">
                                    <text>¥</text>
                                    {{ resCouponVolist[0].couponAmountYuan }}
                                </v>
                                <v class="g3z">
                                    <text v-if="resCouponVolist[0].isNormal">无门槛优惠券</text>
                                    <text v-else>满{{ resCouponVolist[0].couponThresholdYuan }}可用</text>
                                </v>
                            </v>
                            <v class="g3x" v-if="isDc"></v>
                            <v @tap.native="handleReceive" class="g3y">立即领取</v>
                        </v>
                    </v>
                </e>
                <v class="c1_" v-else>
                    <v class="g0z">
                        <v :class="'fo ' + ($gray.doubleEleActivitiesRedPacket ? 'bgd' : '')">
                            <v class="m3">
                                <j externalClass="h" :src="ownerAvatar"></j>
                                <text class="bxk">{{ ownerNickName }}</text>
                            </v>
                        </v>
                        <v :class="'g01 ' + (index === 0 ? 'a6a' : '')" v-for="(item, index) in resCouponVolist" :key="index">
                            <v class="left">
                                <v class="g5">
                                    <text>¥</text>
                                    {{ item.couponAmountYuan }}
                                </v>
                                <text class="lj" v-if="item.isNormal">无门槛</text>
                                <text class="lj" v-else>满{{ item.couponThresholdYuan }}可用</text>
                            </v>

                            <v class="right">
                                <v class="b6f">
                                    <v class="g02">超值优惠券</v>
                                    <v class="gn" v-if="item.expireTime">{{ item.expireTime }}前可使用</v>
                                    <v class="gn">
                                        仅限“
                                        <text>{{ ownerNickName }}</text>
                                        ”团购使用
                                    </v>
                                </v>
                                <v class="m">
                                    <a src="wx/4e4f" vClass="g03" v-if="receiveStatus === RECEIVE_STATUS.received"></a>
                                    <a src="wx/12c9" vClass="g03" v-else></a>
                                    <v @tap.native="handleToCaptain" class="g04" v-if="receiveStatus === RECEIVE_STATUS.received">去使用</v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <block v-if="ownerUserNo">
                        <f6 customHotFeedsHeader @loaded="handleHotSellLoaded" externalClass="g05" :ownerUserNo="ownerUserNo">
                            <v class="g06" slot="header">
                                <v class="ia"></v>
                                <v class="t">团长的爆款好货</v>
                            </v>
                        </f6>
                        <v class="tt" v-if="hotSellLoaded && !hasHotSellActs">
                            <bw hintText="暂无团购"></bw>
                        </v>
                    </block>
                </v>
            </block>
            <t></t>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var o = require('../../../c');
var t = require('../../$/a5');
var n = require('../../c');
var a = {
    canReceive: 1,
    received: 2,
    noCoupon: 3
};
var r = {
    receiveEleImpr: 5987016,
    receiveBtn: 5987017,
    resultEleImpr: 5987018,
    feedsClick: 5987019
};
var i = {
    mmxc_input: 100101,
    qy_wechat: 100102
};
var c = {
    message: 100104,
    shortLink: 100106,
    poster: 100105
};
(0, t.p)({
    pageProperties: n.L,
    withTicket: true,
    data: {
        couponAmountYuan: '',
        isNormal: true,
        couponThresholdYuan: '',
        couponPeriod: '',
        ownerNickName: '',
        ownerAvatar: '',
        showPageData: false,
        expireTime: '',
        receiveStatus: a.canReceive,
        RECEIVE_STATUS: a,
        fontSize: 72,
        subFontSize: Math.ceil(36),
        trackingData: r,
        resCouponVolist: [],
        isDc: false,
        hotSellLoaded: false,
        hasHotSellActs: false,
        TRACKING_INFO: {
            HOT_FEED_ITEM_CLICK: r.feedsClick
        },
        $gray: {
            doubleEleActivitiesRedPacket: false
        }
    },
    onLoad() {
        var { event_no: e, owner_user_no: o, _x_ext_src: t, ref_share_channel: n, activity_style: a } = this.$query;
        this.refShareChannel = n;
        var r = this.$query.coupon_scene_id || this.$query.couponSceneId;
        if (o && o.includes('m4Mgme7zkj6qt+d0o+UpfQ') && '1' === r && 'mqfyaxq' === t) {
            o = '28K5V0asJpjIw+CJrwy8Fw==';
        }
        this.setData({
            eventNo: e,
            couponSceneId: r,
            ownerUserNo: o,
            showHotFeedsHeader: false,
            xExtSrc: t,
            isDc: 'dc' === a || this.$gray.doubleEleActivitiesRedPacket
        });
        this.getSceneGray();
        this.queryInputCoupon();
        this.i({
            _x_rec_universal_src: '103'
        });
    },
    onLoadNoLogin() {
        this.handleReceive = (0, o.bM)(this.handleReceive);
    },
    queryInputCoupon: (0, o._)(function () {
        var that = this;
        var { eventNo: a, ownerUserNo: r, couponSceneId: i } = that;
        var c = i ? n.O : n.P;
        var s = i
            ? {
                  couponSceneId: i
              }
            : {
                  eventNo: a
              };
        (0, o.i)({
            title: '加载中'
        });
        return (0, o.f)(
            that
                .$baseRequest(
                    e(
                        e({}, c),
                        {},
                        {
                            data: e(
                                e({}, s),
                                {},
                                {
                                    ownerUserNo: r
                                }
                            )
                        }
                    )
                )
                .catch(() => {
                    that.setData({
                        showPageData: true
                    });
                }),
            function (e) {
                var { result: n } = e || {};
                (0, o.j)();
                if (n) {
                    var { receiveStatus: a, couponAmount: r, eventType: i, couponThreshold: c, couponPeriod: s, ownerNickName: u, ownerAvatar: d, expireTime: h } = n;
                    that.setData({
                        receiveStatus: a,
                        ownerNickName: u,
                        ownerAvatar: d,
                        showPageData: true
                    });
                    var p = [];
                    n.codeCouponVolist
                        ? n.codeCouponVolist.forEach((e) => {
                              p.push({
                                  couponAmountYuan: e.couponAmount,
                                  isNormal: 29 === e.eventType,
                                  couponThresholdYuan: e.couponThreshold,
                                  couponPeriod: e.couponPeriod,
                                  expireTime: e.expireTime ? o.N.formatTime(e.expireTime / 1000, 'YYYY/M/d hh:mm') : ''
                              });
                          })
                        : (p = [
                              {
                                  couponAmountYuan: r,
                                  isNormal: 29 === i,
                                  couponThresholdYuan: c,
                                  couponPeriod: s,
                                  expireTime: h ? o.N.formatTime(h / 1000, 'YYYY/M/d hh:mm') : ''
                              }
                          ]);
                    that.setData({
                        resCouponVolist: p
                    });
                    that.computedFontSize(r || (0, o.k)(p, '0.couponAmount'));
                }
            }
        );
    }),
    getSceneGray: (0, o._)(function () {
        var that = this;
        var t = ['coupon_scene_bg'];
        return (0, o.G)(
            (0, o.o)(function () {
                return (0, o.f)(
                    that.n({
                        userNo: that.ownerUserNo,
                        keyList: t
                    }),
                    function (o) {
                        o = o || {};
                        var { couponSceneBg: t } = o || {};
                        that.setData({
                            couponSceneBg: t
                        });
                    }
                );
            }, o.q)
        );
    }),
    handleToCaptain() {
        (0, o.O)({
            url: o.L.captain,
            params: {
                user_no: this.ownerUserNo
            }
        });
    },
    bindCodeChange(e) {
        var { value: o } = e.detail;
        this.setData({
            inputCode: o
        });
    },
    bindCodeInputBlur(e) {
        var { value: o } = e.detail;
        this.setData({
            inputCode: o
        });
    },
    computedFontSize(e) {
        var o = String(e).length;
        var t = Math.min(Math.max(o - 4, 0), 2);
        this.setData({
            fontSize: 72 - 14 * t,
            subFontSize: Math.ceil(36) - 6 * t
        });
    },
    handleReceive: (0, o._)(function () {
        var that = this;
        that.$click({
            page_el_sn: r.receiveBtn
        });
        var { eventNo: a, ownerUserNo: s, xExtSrc: u, couponSceneId: d } = that;
        var h = '';
        return (0, o.d)(
            function () {
                if (d) {
                    return (0, o.f)((0, o.cP)(100), function () {
                        h = (h = that.inputCode || '').trim().toUpperCase();
                    });
                }
            },
            function () {
                (0, o.i)({
                    title: '加载中'
                });
                var r = d
                    ? {
                          exchangeCode: h,
                          couponSceneId: d
                      }
                    : {
                          eventNo: a
                      };
                return (0, o.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, d ? n.M : n.N),
                                {},
                                {
                                    data: e(
                                        e(
                                            {
                                                ownerUserNo: s
                                            },
                                            r
                                        ),
                                        {},
                                        {
                                            sceneType: u ? i[u] : c[that.refShareChannel]
                                        }
                                    )
                                }
                            )
                        )
                        .catch((e) => {}),
                    function (e) {
                        var { result: n } = e || {};
                        n && n.sendSuccess
                            ? setTimeout(() => {
                                  (0, o.j)();
                                  that.queryInputCoupon();
                              }, 100)
                            : n &&
                              false === n.sendSuccess &&
                              that.$showToast({
                                  title: '请稍后重试'
                              });
                        (0, o.j)();
                    }
                );
            }
        );
    }),
    handleHotSellLoaded(e) {
        var { hasHotSellActs: t } = (0, o.g)(e);
        this.setData({
            hotSellLoaded: true,
            hasHotSellActs: !!t
        });
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.g3w {
    background: #fffaf1;
    height: 100vh;
}
.g3w .dcq {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2539.png.slim.png');
    display: flex;
    flex-direction: column;
    height: 1166rpx;
    padding-top: 64rpx;
    position: relative;
    width: 750rpx;
}
.g3w .dcq,
.g3w .dcq .g3x {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.g3w .dcq .g3x {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b70b.png.slim.png');
    height: 66rpx;
    top: 262rpx;
    width: 224rpx;
}
.g3w .dcq .g3x,
.g3w .dcq .g3y {
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
}
.g3w .dcq .g3y {
    background-image: linear-gradient(180deg, #fef7de 0, #ffbb64);
    border-radius: 45rpx;
    bottom: 174rpx;
    box-shadow: 0rpx -2rpx 8rpx 0rpx #ffaf2f;
    color: #c80116;
    font-size: 36rpx;
    font-weight: 500;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 598rpx;
}
@keyframes scaleAnimation {
    0% {
        transform: scale(1);
    }
    25% {
        transform: scale(1.08);
    }
    50% {
        transform: scale(1);
    }
    75% {
        transform: scale(1.08);
    }
}
.g3w .ahj {
    align-items: center;
    display: flex;
}
.g3w .ahj .h {
    border-radius: 8rpx;
    height: 64rpx;
    width: 64rpx;
}
.g3w .dl {
    color: #6a4f3d;
    font-size: 44rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 24rpx;
}
.g3w .vv {
    color: #fff1d2;
    margin-top: 68rpx;
    padding-top: 66rpx;
}
.g3w .vv .g5 {
    font-family: ktt-number;
    font-size: 120rpx;
    line-height: 1;
    text-align: center;
}
.g3w .vv .g5 text {
    font-size: 60rpx;
    margin-right: 4rpx;
}
.g3w .vv .g3z {
    font-size: 32rpx;
    line-height: 1;
    margin-top: 24rpx;
    text-align: center;
}
.g3w .ca {
    align-items: center;
    background-image: linear-gradient(135deg, #fff7d8, #fff1d3 0, #ffe3a9);
    border-radius: 90rpx;
    color: #ff6722;
    display: flex;
    font-size: 36rpx;
    font-weight: 700;
    height: 90rpx;
    justify-content: center;
    margin-top: 412rpx;
    width: 598rpx;
}
.g30 {
    background: #fff;
    flex: 1;
    flex-direction: column;
    justify-content: flex-start;
}
.g30,
.g30 .g31 {
    align-items: center;
    display: flex;
    width: 100%;
}
.g30 .g31 {
    flex-direction: column;
    justify-content: center;
}
.g30 .g31 .g32 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 34rpx;
    margin-top: 370rpx;
    text-align: center;
}
.g30 .g31 .dsc {
    background: #f7f7f7;
    height: 90rpx;
    margin-top: 38rpx;
    text-align: center;
    width: 620rpx;
}
.g30 .g31 .ca {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 90rpx;
    justify-content: center;
    margin-top: 60rpx;
    width: 598rpx;
}
.j2 {
    color: #58595b;
    font-size: 32rpx;
    line-height: 1.3;
    margin-left: 12rpx;
    max-width: 220rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g0z {
    background: #f0f0f0;
}
.g0z .fo {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/524b.png.slim.png');
    position: relative;
}
.g0z .fo.bgd {
    background-image: url('https://promotion.pddpic.com/promo/ktt/mht/f4f8dd.png.slim.png');
}
.g0z .fo {
    background-repeat: no-repeat;
    background-size: cover;
    height: 376rpx;
    width: 100vw;
}
.g0z .fo .m3 {
    align-items: center;
    display: flex;
    left: 40rpx;
    position: absolute;
    top: 98rpx;
}
.g0z .fo .m3 .h {
    border: 2rpx solid #fff;
    border-radius: 8rpx;
    height: 50rpx;
    margin-right: 10rpx;
    width: 50rpx;
}
.g0z .fo .m3 .bxk {
    color: #fff;
    font-size: 28rpx;
    max-width: 252rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g0z .g01 {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2549.png.slim.png');
    background-size: 100%;
    display: flex;
    height: 196rpx;
    margin-left: auto;
    margin-right: auto;
    position: relative;
    width: 706rpx;
}
.g0z .g01.a6a {
    margin-top: -216rpx;
}
.g0z .g01 {
    margin-bottom: 20rpx;
}
.g0z .g01 .left {
    align-items: center;
    color: #ff6722;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    width: 210rpx;
}
.g0z .g01 .left .g5 {
    font-size: 64rpx;
    font-weight: 700;
    line-height: 1;
}
.g0z .g01 .left .g5 text {
    font-size: 36rpx;
    margin-right: 4rpx;
}
.g0z .g01 .left .lj {
    font-size: 26rpx;
    line-height: 30rpx;
    margin-top: 12rpx;
}
.g0z .g01 .right {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-left: 24rpx;
    width: 464rpx;
}
.g0z .g01 .right .b6f {
    margin-top: 4rpx;
}
.g0z .g01 .right .g02 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 18rpx;
}
.g0z .g01 .right .gn {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 34rpx;
}
.g0z .g01 .right .gn text {
    max-width: 112rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g0z .g01 .right .m {
    margin-right: 32rpx;
}
.g0z .g01 .right .m .g03 {
    height: 84rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 120rpx;
}
.g0z .g01 .right .m .g04 {
    background: #ff6722;
    border-radius: 8rpx;
    color: #fff;
    font-size: 26rpx;
    height: 50rpx;
    line-height: 50rpx;
    position: relative;
    text-align: center;
    width: 108rpx;
}
.g05 {
    border-radius: 16rpx;
    margin-top: 24rpx;
    overflow: hidden;
}
.g06 {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    justify-content: center;
    width: 100%;
}
.g06 .ia {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ecee.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 12rpx;
    width: 32rpx;
}
.tt {
    background-color: #fff;
    border-radius: 8px 8px 0 0;
    margin-top: 12rpx;
}
</style>
