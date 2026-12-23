<template>
    <view>
        <r style="display: contents">
            <el back customBackHandle hideHome usePlace @back="Y7" title="专属红包"></el>
            <v class="g0z">
                <v class="fo">
                    <a @tap.native="Y_" src="wx/4f43" vClass="g00"></a>
                    <v class="m3">
                        <j externalClass="h" :src="avatar"></j>
                        <text class="bxk">{{ nickName }}</text>
                    </v>
                </v>
                <v :class="'g01 ' + (index === 0 ? 'a6a' : '')" v-for="(item, index) in couponInfoList" :key="index">
                    <v class="left">
                        <v class="g5">
                            <text>¥</text>
                            {{ redPacketInfo.couponAmount }}
                        </v>
                        <v class="lj" v-if="redPacketInfo.eventType === EXCLUSIVE_COUPON_TYPE.reduce">满{{ redPacketInfo.couponThreshold }}元可用</v>
                        <v class="lj" v-else>无门槛券</v>
                    </v>

                    <v class="right">
                        <v>
                            <v class="j2">团员专属红包</v>
                            <v class="gn" v-if="item.endTime">{{ item.endTimeDesc }}前可使用</v>
                            <v class="gn">
                                仅限“
                                <text>{{ nickName }}</text>
                                ”团购使用
                            </v>
                        </v>
                        <v class="m">
                            <a src="wx/20c5" vClass="g03" v-if="item.couponStatus === COUPON_STATUS.used"></a>
                            <a src="wx/fdbc" vClass="g03" v-if="item.couponStatus === COUPON_STATUS.expired"></a>
                            <v @tap.native="Y9" class="g04" v-if="item.couponStatus === COUPON_STATUS.noUse">去使用</v>
                        </v>
                    </v>
                </v>
                <block v-if="activityInfo">
                    <a src="wx/894c" vClass="jz"></a>
                    <v @tap.native="n8" class="ef">
                        <co :item="activityInfo"></co>
                    </v>
                </block>
                <block v-if="!activityInfo && userNo">
                    <f6 customHotFeedsHeader @loaded="handleHotSellLoaded" externalClass="g05" :ownerUserNo="userNo">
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
            <c showClose @close="handleClose" closeType="inner" v-if="showRuleModal">
                <v class="g0y">
                    <text class="t">专属红包使用规则</text>
                    <v class="dd">
                        <v>
                            1：红包仅限快团团小程序内
                            <text>{{ nickName }}</text>
                            <text>{{ !activityInfo ? '的团购中使用' : '的指定团购中使用' }}</text>
                            ；
                        </v>
                        <v>2：每个专属红包都有有效期，请在有效期内及时使用， 过期作废；</v>
                        <v>3：您可以点击团购左下角“订单”-“跟团优惠”查看优惠券。</v>
                    </v>
                </v>
            </c>
            <t></t>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../c');
var r = require('../../$/gb');
var o = require('../../$/jp');
var s = {
    wait: 0,
    received: 10,
    expired: 20
};
var i = {
    noUse: 1,
    used: 2,
    expired: 3
};
(0, t.f_)({
    pageProperties: a.K,
    data: {
        RECORD_STATUS: s,
        COUPON_STATUS: i,
        EXCLUSIVE_COUPON_TYPE: r.E,
        avatar: '',
        nickName: '',
        redPacketInfo: {
            activityNo: '',
            couponStatus: null
        },
        showRedPacket: false,
        activityInfo: null,
        couponInfoList: [],
        TRACKING_INFO: {
            HOT_FEED_ITEM_CLICK: 2323
        },
        showRuleModal: false,
        userNo: ''
    },
    methods: {
        onLoad() {
            var { red_event_no: e, user_no: t } = this.$query;
            if (t) {
                this.s({
                    userNo: t
                });
            }
            this.queryExclusiveRedPacket(e, t);
            this.Y2(t);
            this.i({
                _x_rec_universal_src: '104'
            });
        },
        Y7: (0, t._)(function () {
            var e = false;
            var that = this;
            var { redPacketInfo: r, userNo: o } = that;
            return (0, t.d)(
                function () {
                    if (r.couponStatus === i.noUse) {
                        return (0, t.f)(
                            that.$showModal({
                                content: '确定放弃优惠吗？',
                                cancelText: '确定离开',
                                confirmText: '去使用'
                            }),
                            function (r) {
                                if (r.confirm) {
                                    that.$click({
                                        page_el_sn: 4747667
                                    });
                                    (0, t.dz)({
                                        url: t.L.captain,
                                        params: {
                                            user_no: o
                                        }
                                    });
                                } else {
                                    that.$click({
                                        page_el_sn: 4747669
                                    });
                                    (0, t.dz)({
                                        url: t.L.index
                                    });
                                }
                                e = true;
                            }
                        );
                    }
                },
                function (a) {
                    if (e) {
                        return a;
                    }
                    (0, t.dz)({
                        url: t.L.captain,
                        params: {
                            user_no: o
                        }
                    });
                }
            );
        }),
        n8() {
            (0, t.O)({
                url: t.L.activity,
                params: {
                    collection_activity_no: this.redPacketInfo.activityNo
                }
            });
        },
        queryExclusiveRedPacket: (0, t._)(function (r, o) {
            var that = this;
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, a.s),
                            {},
                            {
                                data: {
                                    owner_user_no: o,
                                    event_no: r
                                }
                            }
                        )
                    )
                    .catch(
                        (0, t._)(function (e) {
                            var { errorCode: a, errorMsg: r } = e;
                            that.$showToast({
                                title: r || '系统错误',
                                duration: 1500
                            });
                            if (10090 === a) {
                                (0, t.dz)({
                                    url: t.L.redPacket
                                });
                            }
                            return (0, t.f)();
                        })
                    ),
                function (a) {
                    var { result: n } = a || {};
                    if (n) {
                        var { redPacketInfo: u = {}, couponInfoList: c = [] } = n;
                        var d = (c || []).map((a) =>
                            e(
                                e({}, a),
                                {},
                                {
                                    endTimeDesc: t.N.formatTime(a.endTime, 'YYYY/MM/dd hh:mm')
                                }
                            )
                        );
                        that.s({
                            redPacketInfo: u,
                            couponInfoList: d,
                            showRedPacket: u.userStatus === s.wait || u.userStatus === s.received
                        });
                        if (u.activityNo) {
                            that.$baseRequest({
                                url: '/api/ktt_group/activity_feeds/query_single_feed',
                                $c: true,
                                $s: true,
                                useGlobalProxy: true,
                                data: {
                                    activityNo: u.activityNo
                                }
                            }).then((e) => {
                                var {
                                    result: { activityFeed: a }
                                } = e;
                                that.s({
                                    activityInfo: (0, t.dO)(a)
                                });
                            });
                        }
                        u.isAutoSend ||
                            (u.userStatus === s.wait
                                ? that.Y8(r, o)
                                : u.userStatus === s.received &&
                                  that.$showToast({
                                      title: '您领取过该红包啦~'
                                  }));
                    }
                }
            );
        }),
        Y8: (0, t._)(function (r, o) {
            var that = this;
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, a.u),
                            {},
                            {
                                data: {
                                    owner_user_no: o,
                                    event_no: r
                                }
                            }
                        )
                    )
                    .catch(t.e),
                function (e) {
                    if (e && e.result) {
                        var { redPacketInfo: a } = that;
                        var { couponInfoV2: r } = e.result;
                        var { endTime: o, couponStatus: i } = r;
                        that.s({
                            redPacketInfo: a,
                            couponInfoList: [
                                {
                                    endTimeDesc: t.N.formatTime(o, 'YYYY/MM/dd hh:mm'),
                                    couponStatus: i
                                }
                            ]
                        });
                        that.$showToast({
                            title: '领取成功'
                        });
                    }
                }
            );
        }),
        Y2: (0, t._)(function (a) {
            var that = this;
            return (0, t.f)(
                that.$baseRequest(
                    e(
                        e({}, o.p),
                        {},
                        {
                            data: {
                                userNo: a
                            },
                            noErrorToast: true
                        }
                    )
                ),
                function (e) {
                    var { result: t } = e;
                    var { avatar: a, nickName: o } = t;
                    that.s({
                        avatar: a,
                        nickName: o
                    });
                }
            );
        }),
        Y9() {
            var { userNo: e, redPacketInfo: a } = this;
            a.activityNo
                ? this.n8()
                : (0, t.O)({
                      url: t.L.captain,
                      params: {
                          user_no: e
                      }
                  });
        },
        handleHotSellLoaded(e) {
            var { hasHotSellActs: a } = (0, t.g)(e);
            this.s({
                hotSellLoaded: true,
                hasHotSellActs: !!a
            });
        },
        Y_() {
            this.s({
                showRuleModal: true
            });
        },
        handleClose() {
            this.s({
                showRuleModal: false
            });
        }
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
button,
button::after {
    border: none;
    border-radius: 0;
}
.g0y {
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 40rpx;
    width: 580rpx;
}
.g0y .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    margin-bottom: 32rpx;
    text-align: center;
}
.g0y .dd {
    color: #58595b;
    font-size: 28rpx;
}
.g0z {
    background: #f0f0f0;
}
.g0z .fo {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/524b.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 376rpx;
    position: relative;
    width: 100vw;
}
.g0z .fo .g00 {
    height: 40rpx;
    position: absolute;
    right: 0;
    top: 80rpx;
    width: 84rpx;
}
.g0z .fo .m3 {
    align-items: center;
    display: flex;
    left: 40rpx;
    position: absolute;
    top: 74rpx;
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
.g0z .jz {
    height: 28rpx;
    margin-bottom: 40rpx;
    margin-left: 50%;
    margin-top: 40rpx;
    transform: translateX(-50%);
    width: 314rpx;
}
.g0z .ef {
    background-color: #fff;
    padding-bottom: 20rpx;
}
.g05,
.g0z .ef {
    overflow: hidden;
}
.g05 {
    border-radius: 16rpx;
    margin-top: 24rpx;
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
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f1d6.png.slim.png');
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
