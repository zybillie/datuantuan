<template>
    <view>
        <v
            @tap.native="kE"
            :class="'__' + position"
            v-if="!(hasFollow && ($gray.locationSubscribeMessage && useIsSubscribe ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true)) && loadFinish"
        >
            <v class="ag" v-if="canReceiveSubscribeCoupon">
                <a :src="imgMap[position]['redpacket']" vClass="ak"></a>
            </v>
            <v class="ag" v-else-if="canReceiveGrowthValue">
                <a :src="imgMap[position]['czz']" vClass="al"></a>
            </v>
            <v class="ag" v-else-if="canReceiveMallPoint">
                <a :src="imgMap[position]['jf']" vClass="aj"></a>
            </v>
            <v
                :class="'ag ' + (shortSubscribeTip ? '' : 'ah')"
                v-else-if="visible && !subscribeChange && hasSubscribed && lockSubStatusVal !== SUBSCRIBE_STATUS.ACCEPT && cloudStorageShowToast"
            >
                <a :src="imgMap[position][shortSubscribeTip ? 'shortSubscribe' : 'subscribe']" :vClass="shortSubscribeTip ? 'ai' : 'ah'"></a>
                <e @onImpr="kG"></e>
            </v>
            <v class="am" v-else></v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_e from '../../e/b1/b';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var a = require('../../c');
var e = require('../$/ks');
var s = {
    followToastCenterKey: '11',
    followToastActivityKey: '10'
};
(0, a.p)({
    b: [a.v, a.x],
    p: {
        storageKey: [0, ''],
        userNo: [
            0,
            '',
            function (t, a) {
                if (t && t !== a) {
                    this.kB();
                }
            }
        ],
        followTrackingEle: [1, 0],
        subscribeChange: [2, false],
        isFollow: [
            2,
            false,
            function (t) {
                var { hasFollow: a, useIsSubscribe: e, loadDataFinish: s } = this;
                if (t !== a) {
                    this.s({
                        hasFollow: t,
                        hasFollowChanged: true
                    });
                    if (e) {
                        if (s) {
                            this.queryUserSubscribeBonusInfo();
                        }
                    } else {
                        this.queryUserSubscribeBonusInfo();
                    }
                }
            }
        ],
        tagList: [4, []],
        position: [0, 'bottom'],
        shortSubscribeTip: [2, false],
        useIsSubscribe: [2, false],
        loadDataFinish: [
            2,
            false,
            function (t) {
                if (t && this.useIsSubscribe) {
                    this.queryUserSubscribeBonusInfo();
                }
            }
        ],
        showModalToast: [2, false]
    },
    d: {
        visible: false,
        hasFollow: false,
        hasFollowChanged: false,
        imgMap: {
            bottom: {
                redpacket: (0, a.u)('wx/c929'),
                czz: (0, a.u)('wx/b058'),
                jf: (0, a.u)('wx/d43f'),
                subscribe: (0, a.u)('wx/0c4b'),
                shortSubscribe: (0, a.u)('wx/2878')
            },
            left: {
                redpacket: (0, a.u)('wx/d815'),
                czz: (0, a.u)('wx/0779'),
                jf: (0, a.u)('wx/dfdb'),
                subscribe: (0, a.u)('wx/4f0f'),
                shortSubscribe: (0, a.u)('wx/aaae')
            },
            top: {
                redpacket: (0, a.u)('wx/550a'),
                czz: (0, a.u)('wx/e52b'),
                jf: (0, a.u)('wx/734f'),
                subscribe: (0, a.u)('wx/3cf2'),
                shortSubscribe: (0, a.u)('wx/421e')
            }
        },
        canReceiveSubscribeCoupon: false,
        canReceiveGrowthValue: false,
        canReceiveMallPoint: false,
        cloudStorageShowToast: false,
        $gray: {
            locationSubscribeMessage: false
        }
    },
    captainToastCloudStorageData: {},
    lifetimes: {
        attached() {
            this.captainToastCloudStorageData = {};
        },
        ready() {
            this.useIsSubscribe || this.queryUserSubscribeBonusInfo();
        }
    },
    m: {
        kB: function () {
            var that = this;
            return (0, a.f)(
                (0, a.o)(function () {
                    if (!that.subscribeChange) {
                        var { userNo: e } = that;
                        return (0, a.f)(that.getCloudStorage(101).catch(a.e), function (s) {
                            var o = false;
                            var i = (s = s || {})[e] || {};
                            that.captainToastCloudStorageData = s || {};
                            var { todayEndTime: r = 0, todayCnt: u = 0 } = i;
                            r && (0, a.C)() <= r ? u < 1 && (o = true) : (o = true);
                            that.s({
                                cloudStorageShowToast: o,
                                visible: true
                            });
                        });
                    }
                }, a.q)
            );
        },
        kC(t) {
            this.s({
                visible: true,
                followedOrganizerList: t
            });
            if (!this.hasFollowChanged) {
                uni.setStorage({
                    key: s[this.storageKey],
                    data: t
                });
                var { tagList: a = [] } = this;
                if (!(a || []).length) {
                    return;
                }
                this.t('onShowSubscribeToast');
            }
        },
        kD() {
            if (this.visible) {
                this.s({
                    visible: false
                });
            }
        },
        kE: (0, a._)(function () {
            var that = this;
            var { hasFollow: e, useIsSubscribe: s, SUBSCRIBE_STATUS: o } = that;
            return (0, a.D)(function () {
                if (s) {
                    return (0, a.f)(that.kF(), function (a) {
                        var { locationSubscribeMessage: s, lockSubStatusVal: i } = a;
                        (e && (!s || i === o.ACCEPT)) || that.t('triggerSubscribe');
                    });
                }
                e || that.handleAddSubscribe();
            });
        }),
        handleAddSubscribe() {
            var { userNo: e, followTrackingEle: s, showModalToast: o } = this;
            if (s) {
                (0, a.y)({
                    page_el_sn: s
                });
            }
            if (e) {
                (0, a.b)(
                    t(
                        t({}, a.z),
                        {},
                        {
                            data: {
                                user_no: e,
                                type: 1
                            }
                        }
                    )
                )
                    .then(() => {
                        this.s({
                            hasFollow: true,
                            visible: false
                        });
                        o ||
                            this.$showToast({
                                title: '订阅成功'
                            });
                        this.t('onSubscribeChange', {
                            isFollow: true,
                            showModalToast: o
                        });
                    })
                    .catch(a.e);
            }
        },
        kF: function () {
            return (0, a.A)(a.F, function () {
                var { store: t = {} } = getApp();
                var {
                    biz: { lockSubStatusVal: e }
                } = t.getState && t.getState();
                return (0, a.f)((0, a.E)().getStore().catch(a.e), function (t) {
                    var { locationSubscribeMessage: a } = t || {};
                    return {
                        lockSubStatusVal: e,
                        locationSubscribeMessage: a
                    };
                });
            });
        },
        kG() {
            try {
                var { userNo: t } = this;
                var e = (0, a.C)();
                var s = Object.keys(this.captainToastCloudStorageData);
                if (s.length > 0) {
                    if (e > Object.values(this.captainToastCloudStorageData)[0].todayEndTime) this.captainToastCloudStorageData = {};
                    else if (s.length > 50) {
                        var o = s[0];
                        delete this.captainToastCloudStorageData[o];
                    }
                }
                var { todayCnt: i = 0 } = this.captainToastCloudStorageData[t] || {};
                var r = this.captainToastCloudStorageData[t];
                r
                    ? (r.todayCnt = i + 1)
                    : (this.captainToastCloudStorageData[t] = {
                          todayEndTime: e,
                          todayCnt: 1
                      });
                this.setCloudStorage({
                    scene: 101,
                    data: this.captainToastCloudStorageData
                });
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
        },
        queryUserSubscribeBonusInfo: (0, a._)(function () {
            var that = this;
            var { userNo: o, useIsSubscribe: i, SUBSCRIBE_STATUS: r } = that;
            if (o) {
                return (0, a.G)(
                    (0, a.o)(
                        function () {
                            var u = {
                                user_no: o
                            };
                            return (0, a.d)(
                                function () {
                                    if (i) {
                                        return (0, a.f)(that.kF(), function (t) {
                                            var { locationSubscribeMessage: a, lockSubStatusVal: e } = t;
                                            if (a) {
                                                u.select_always = e === r.ACCEPT;
                                            }
                                        });
                                    }
                                },
                                function () {
                                    return (0, a.f)(
                                        (0, e.q)({
                                            data: u
                                        }),
                                        function (a) {
                                            if (null == a ? void 0 : a.result) {
                                                var e = {
                                                    loadFinish: true
                                                };
                                                var { subscribeHint: o, redPacketInfo: i = {}, hasSubscribed: r } = a.result || {};
                                                if (1 === o) {
                                                    var u = {
                                                        canReceiveSubscribeCoupon: true,
                                                        subscribeRedPacketInfo: i
                                                    };
                                                    that.t('updateSubscribeRedpacketInfo', t({}, u));
                                                    e = Object.assign({}, e, u);
                                                } else {
                                                    2 === o
                                                        ? (e.canReceiveGrowthValue = true)
                                                        : 3 === o
                                                        ? (e.canReceiveMallPoint = true)
                                                        : 5 === o &&
                                                          that.t('updateSubscribeRedpacketInfo', {
                                                              showSubscribeRedpacketDialog: true,
                                                              subscribeRedPacketInfo: i
                                                          });
                                                }
                                                e.hasSubscribed = r;
                                                that.s(e);
                                            }
                                        }
                                    );
                                }
                            );
                        },
                        function () {
                            that.s({
                                loadFinish: true
                            });
                        }
                    )
                );
            }
        })
    }
});
</script>
<style>
.__bottom .ag {
    position: absolute;
    right: 0;
    top: 58rpx;
    z-index: 110;
}
.__left .ag {
    font-size: 0;
    left: 0;
    padding-right: 4rpx;
    position: absolute;
    right: auto;
    top: 50%;
    transform: translate(-100%, -50%);
}
.__left .ag .ah {
    height: 50rpx;
    width: 376rpx;
}
.__left .ag .ai {
    height: 40rpx;
    width: 168rpx;
}
.__left .ag .aj,
.__left .ag .ak {
    height: 44rpx;
    width: 124rpx;
}
.__left .ag .al {
    height: 44rpx;
    width: 148rpx;
}
.__top .ag {
    font-size: 0;
    left: 50%;
    padding-bottom: 8rpx;
    position: absolute;
    top: 0;
    transform: translate(-50%, -100%);
}
.__top .ag.ah {
    bottom: 52rpx;
    left: auto;
    right: 0;
    top: auto;
    transform: none;
}
.__top .ag .ai {
    height: 46rpx;
    width: 160rpx;
}
.__top .ag .ah {
    height: 56rpx;
    width: 370rpx;
}
.__top .ag .aj,
.__top .ag .ak {
    height: 50rpx;
    width: 118rpx;
}
.__top .ag .al {
    height: 50rpx;
    width: 142rpx;
}
.ah {
    height: 56rpx;
    width: 370rpx;
}
.ai {
    height: 46rpx;
    width: 160rpx;
}
.aj,
.ak {
    width: 144rpx;
}
.aj,
.ak,
.al {
    height: 56rpx;
}
.al {
    width: 170rpx;
}
.am {
    background: #fa5151;
    border: 2rpx solid #fff;
    border-radius: 20rpx;
    height: 20rpx;
    position: absolute;
    right: -8rpx;
    top: -8rpx;
    width: 20rpx;
}
</style>
