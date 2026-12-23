<template>
    <view>
        <v class="gyf">
            <v class="gyg">
                <v @tap.native="na" class="gyh">
                    <j externalClass="gyi" :src="item.avatar"></j>
                    <v class="gyj">{{ item.nickName }}</v>
                </v>
                <e useNew log="9706144">
                    <v @tap.native="navToActivity($event, { log: '9706144' })" class="gyk" data-log="9706144">
                        <g externalClass="sk" mode="aspectFill" resizeWidth="288" :src="item.goodsPicUrl"></g>
                        <v class="adg">
                            <v class="gg3">
                                <v class="d0">{{ item.activityTitle }}</v>
                                <v class="gyl" v-if="item.hotSaleCount">今日热卖{{ item.hotSaleCount }}件</v>
                                <v class="gyl gym" v-else-if="item.isDefaultFreeExpress">全国包邮</v>
                            </v>
                            <v class="qb">
                                <text>¥</text>
                                {{ item.goodsPrice }}
                            </v>
                        </v>
                    </v>
                </e>
            </v>
            <v class="gyn">
                <block v-if="redPacketInfo.totalNum">
                    <block v-if="redPacketInfo.couponAmount">
                        <v class="gyo">
                            <text>¥</text>
                            {{ redPacketInfo.couponAmountYuan }}
                        </v>
                        <v class="gyq">
                            <block v-if="redPacketInfo.couponThresholdYuan">满{{ redPacketInfo.couponThresholdYuan }}可用</block>
                            <block v-else>无门槛</block>
                        </v>
                    </block>
                    <v class="gyp" v-else>拼手气红包</v>
                    <block v-if="redPacketInfo.isReceived">
                        <v @tap.native="navToActivity" class="c65 gyr">去使用</v>
                        <v class="awy"></v>
                    </block>
                    <v @tap.native="Yx" class="c65" v-else>
                        <e useNew log="9706143">立即领取</e>
                    </v>
                </block>
                <block v-else-if="mallCouponEventInfo.couponAmount">
                    <v class="gyo">
                        <text>¥</text>
                        {{ mallCouponEventInfo.couponAmountDesc }}
                    </v>
                    <v class="gyq">新人立减</v>
                    <block v-if="mallCouponEventInfo.isReceived">
                        <v @tap.native="navToActivity" class="c65 gyr">去使用</v>
                        <v class="awy"></v>
                    </block>
                    <v @tap.native="Yy" class="c65" v-else>
                        <e useNew log="9706143">立即领取</e>
                    </v>
                </block>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../e/bz/d';
import j from '../../../e/b6/b';
import __wtu_imp_e from '../../../e/b1/b';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
(0, e.p)({
    b: [e.cd],
    p: {
        item: [
            3,
            {},
            function (t) {
                if (t) {
                    var { redPacketInfo: e, mallCouponEventInfo: n } = t;
                    this.s({
                        redPacketInfo: e,
                        mallCouponEventInfo: n
                    });
                }
            }
        ]
    },
    d: {
        mallCouponEventInfo: {},
        redPacketInfo: {}
    },
    lifetimes: {
        attached() {}
    },
    m: {
        Yx: (0, e.bM)(
            (0, e._)(function () {
                var that = this;
                var { item: o, redPacketInfo: i } = that;
                that.$click({
                    page_el_sn: 9706143
                });
                var { activityNo: a } = o || {};
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/platform_subsidy/v2/group_coupon/send',
                            $c: true,
                            data: {
                                collection_activity_no: a
                            }
                        })
                        .catch((t) => {
                            var { errorCode: e } = t;
                            if (10058 === e) {
                                that.s({
                                    'redPacketInfo.isReceived': true
                                });
                            }
                        }),
                    function (o) {
                        var a = (0, e.k)(o, 'result.couponInfoV2');
                        return (0, e.D)(function () {
                            if (a) {
                                var { couponAmount: o, couponThreshold: c } = a;
                                that.s({
                                    redPacketInfo: t(
                                        t({}, i),
                                        {},
                                        {
                                            isReceived: true,
                                            couponAmount: o,
                                            couponAmountYuan: e.N.price(o, 100),
                                            couponThresholdYuan: c > o ? e.N.price(c, 100) : ''
                                        }
                                    )
                                });
                                return (0, e.f)(
                                    (0, e.aj)({
                                        title: '领取成功，去使用～'
                                    }),
                                    function () {
                                        that.navToActivity();
                                    }
                                );
                            }
                        });
                    }
                );
            })
        ),
        Yy: (0, e.bM)(
            (0, e._)(function () {
                var that = this;
                var { item: n } = that;
                that.$click({
                    page_el_sn: 9706143
                });
                var { activityNo: o } = n || {};
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/mall_coupon/coupon/send',
                            $c: true,
                            data: {
                                activity_no: o
                            }
                        })
                        .catch((e) => {
                            var { errorCode: n } = e;
                            if (10203 === n) {
                                that.s({
                                    'mallCouponEventInfo.isReceived': true
                                });
                            }
                        }),
                    function (n) {
                        return (0, e.D)(function () {
                            if (null == n ? void 0 : n.result) {
                                that.s({
                                    'mallCouponEventInfo.isReceived': true
                                });
                                return (0, e.f)(
                                    (0, e.aj)({
                                        title: '领取成功，去使用～'
                                    }),
                                    function () {
                                        that.navToActivity();
                                    }
                                );
                            }
                        });
                    }
                );
            })
        ),
        navToActivity(t) {
            if (t) {
                this.standardLogClick(t);
            }
            var { activityNo: n } = this.item || {};
            (0, e.O)({
                url: e.L.activity,
                params: {
                    collection_activity_no: n
                }
            });
        },
        na() {
            var { ownerUserNo: t } = this.item || {};
            this.$click({
                page_el_sn: 9706145
            });
            (0, e.O)({
                url: e.L.captain,
                params: {
                    user_no: t
                }
            });
        }
    }
});
</script>
<style>
.gyf {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/725a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 16rpx;
    display: flex;
    height: 300rpx;
    margin: 16rpx auto 0;
    position: relative;
    width: 702rpx;
}
.gyf .gyg {
    padding-left: 24rpx;
    width: 518rpx;
}
.gyf .gyg .gyh {
    align-items: center;
    display: flex;
}
.gyf .gyg .gyh .gyi {
    border-radius: 8rpx;
    height: 40rpx;
    width: 40rpx;
}
.gyf .gyg .gyh .gyj {
    color: #58595b;
    font-size: 26rpx;
    line-height: 40rpx;
    margin-left: 8rpx;
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gyf .gyg .gyk {
    align-items: center;
    display: flex;
    margin-top: 20rpx;
}
.gyf .gyg .gyk .sk {
    border-radius: 8rpx;
    height: 192rpx;
    width: 192rpx;
}
.gyf .gyg .gyk .adg {
    display: flex;
    flex-direction: column;
    height: 192rpx;
    justify-content: space-between;
    margin-left: 16rpx;
}
.gyf .gyg .gyk .adg .d0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #181818;
    display: -webkit-box;
    font-size: 30rpx;
    line-height: 42rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 270rpx;
    word-break: break-all;
}
.gyf .gyg .gyk .adg .gyl {
    align-items: center;
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 4rpx;
    color: #ff6722;
    display: inline-flex;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 1;
    margin-top: 10rpx;
    padding: 0 8rpx;
}
.gyf .gyg .gyk .adg .gyl.gym {
    border: 2rpx solid rgba(7, 193, 96, 0.4);
    color: #07c160;
}
.gyf .gyg .gyk .qb {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 44rpx;
    line-height: 1;
}
.gyf .gyg .gyk .qb text {
    font-size: 28rpx;
    font-weight: 700;
}
.gyf .gyn {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 300rpx;
    justify-content: center;
    position: relative;
    width: 184rpx;
}
.gyf .gyn .gyo {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 52rpx;
    line-height: 1;
    z-index: 99;
}
.gyf .gyn .gyo text {
    font-size: 34rpx;
    font-weight: 700;
}
.gyf .gyn .gyp {
    color: #ff6722;
    font-size: 40rpx;
    font-weight: 700;
    line-height: 48rpx;
    text-align: center;
    width: 130rpx;
}
.gyf .gyn .gyq {
    color: #ff6722;
    font-size: 22rpx;
    line-height: 24rpx;
    margin-top: 8rpx;
}
.gyf .gyn .c65 {
    align-items: center;
    background: #ff6722;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    margin-top: 24rpx;
    width: 136rpx;
}
.gyf .gyn .c65.gyr {
    background: transparent;
    border: 1px solid rgba(255, 103, 34, 0.5);
    color: #ff6722;
}
.gyf .awy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4190.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 116rpx;
    position: absolute;
    right: 2rpx;
    top: 2rpx;
    width: 116rpx;
    z-index: 9;
}
</style>
