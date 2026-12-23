<template>
    <view>
        <r style="display: contents">
            <el usePlace title="我的优惠券"></el>
            <v class="g0p">
                <v class="d7o" v-if="nickName">
                    <a :src="avatar" vClass="h"></a>
                    <v class="alw">{{ nickName }}</v>
                </v>
                <v class="gih">
                    <v
                        @tap.native="Y3($event, { status: item.status })"
                        :class="'cp5 ' + (activeCouponStatus === item.status ? 'lz' : '')"
                        :data-status="item.status"
                        v-for="(item, index) in couponStatus"
                        :key="index"
                    >
                        {{ item.statusDesc }}
                    </v>
                </v>
                <v class="a7y" v-if="couponList.length">
                    <s @loadMore="Y4" :hasMore="hasMore" :loading="pageLoading" noMoreText="" :rootMargin="250">
                        <vg @useCoupon="useCoupon" :index="index" :item="item" :trackingInfo="trackingInfo" v-for="(item, index) in couponList" :key="index"></vg>
                    </s>
                </v>
            </v>
            <v :class="'tt ' + (activeCouponStatus === COUPON_STATUS.UNUSED && !captainUserNo ? 'g0q' : '')" v-if="!hasMore && !pageLoading && !couponList.length">
                <bw hintText="暂无优惠" type="goods"></bw>
            </v>
            <block v-if="showReceiveEntry && (receiveCouponList.length || receiveHasMore)">
                <v class="g0r">
                    <a src="wx/23c8" vClass="a4u"></a>
                    <v class="g0s">精选好券</v>
                    <v class="g0t"></v>
                    <v class="g0u">领券跟团更优惠</v>
                </v>
                <s @loadMore="queryReceiveCouponList" :hasMore="receiveHasMore" :loading="isReceiveLoading" noMoreText="没有更多了" :rootMargin="250">
                    <vh :item="item" v-for="(item, index) in receiveCouponList" :key="index"></vh>
                </s>
            </block>
            <t></t>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var a = require('../../../c');
var o = require('../../$/f9');
var i = require('../../$/ju');
var r = require('../../$/jp');
var s = require('../../c');
var n = t(t(t({}, a.ee.UNUSED, 4976813), a.ee.USED, 4976814), a.ee.EXPIRED, 4976815);
(0, a.f_)({
    pageProperties: s.k,
    behaviors: [a.fc, s.r],
    data: {
        COUPON_STATUS: a.ee,
        couponList: [],
        couponStatus: o.C,
        activeCouponStatus: a.ee.UNUSED,
        pageLoading: true,
        hasMore: false,
        avatar: '',
        nickName: '',
        captainUserNo: '',
        showReceiveEntry: false,
        trackingInfo: {
            useCoupon: 4976816
        }
    },
    initProperties: {
        offset: 0,
        isFromCaptain: false,
        receiveCouponModel: null
    },
    methods: {
        onLoad() {
            var { is_from_captain: e, user_no: t } = this.$query;
            this.s({
                captainUserNo: t
            });
            this.isFromCaptain = !!e;
            (0, a.g2)();
            this.Y4();
            this.Y2();
            t || this.queryReceiveCouponList();
        },
        Y2: (0, a._)(function () {
            var that = this;
            var { user_no: o } = that.$query;
            if (o) {
                return (0, a.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, r.p),
                                {},
                                {
                                    data: {
                                        userNo: o
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (e) {
                        var { avatar: a, nickName: o } = (null == e ? void 0 : e.result) || {};
                        that.s({
                            avatar: a,
                            nickName: o
                        });
                    }
                );
            }
        }),
        Y3(e) {
            var { status: t } = (0, a.g)(e);
            var { activeCouponStatus: o } = this;
            if (t !== o) {
                this.$impr({
                    page_el_sn: n[t]
                });
                this.s({
                    activeCouponStatus: t,
                    pageLoading: true,
                    showReceiveEntry: false
                });
                this.offset = 0;
                this.Y4();
            }
        },
        Y4: (0, a._)(function () {
            var that = this;
            var { activeCouponStatus: o, captainUserNo: r } = that;
            var { collection_activity_no: n } = that.$query;
            var u = 0 === that.offset;
            if (u) {
                (0, a.i)();
            }
            var c = r || n ? i.q : s.o;
            return (0, a.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, c),
                            {},
                            {
                                data: {
                                    ownerUserNo: r || '',
                                    size: 10,
                                    offset: that.offset,
                                    couponStatus: o,
                                    activityNo: n || ''
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (e) {
                    var i = (0, a.k)((e = e || {}), 'result.couponList') || [];
                    var s = (0, a.k)(e, 'result.offset') || [];
                    var n = (0, a.k)(e, 'result.hasMore') || false;
                    var c = i
                        .map((e) => that.formatCoupon(e, o))
                        .filter(
                            (e) =>
                                !(u ? [] : that.couponList).find((t) => {
                                    var { couponId: a } = t;
                                    return a === e.couponId;
                                })
                        );
                    that.s({
                        couponList: (u ? [] : that.couponList).concat(c),
                        hasMore: n,
                        pageLoading: false,
                        showReceiveEntry: !n && o === a.ee.UNUSED && !r
                    });
                    if (s) {
                        that.offset = s;
                    }
                    if (u) {
                        (0, a.j)();
                    }
                }
            );
        }),
        useCoupon(e) {
            var { index: t } = (0, a.g)(e);
            var { captainUserNo: o, couponList: i } = this;
            var { activityNo: r, ownerUserNo: s, isPointMallPhysicalCoupon: n = false, prizeNo: u } = i[t] || {};
            var { collection_activity_no: c } = this.$query;
            this.$click({
                page_el_sn: 4976816
            });
            c && o
                ? c === r
                    ? (0, a.dy)()
                    : (0, a.O)({
                          url: a.L.captain,
                          params: {
                              user_no: o
                          }
                      })
                : n && u
                ? (0, a.O)({
                      url: a.L.pointGoodsDetail,
                      params: {
                          prize_no: u,
                          user_no: s
                      }
                  })
                : r
                ? (0, a.O)({
                      url: a.L.activity,
                      params: {
                          collection_activity_no: r
                      }
                  })
                : !o && s
                ? (0, a.O)({
                      url: a.L.captain,
                      params: {
                          user_no: s
                      }
                  })
                : this.isFromCaptain
                ? (0, a.dy)()
                : (0, a.bk)({
                      url: a.L.index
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
.g0p .d7o {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.g0p .d7o .h {
    border-radius: 8rpx;
    height: 80rpx;
    margin-right: 24rpx;
    width: 80rpx;
}
.g0p .d7o .alw {
    color: #151516;
    font-size: 34rpx;
    line-height: 34rpx;
}
.g0p .gih {
    background-color: #fff;
    justify-content: space-between;
    padding: 0 78rpx;
    width: 100%;
}
.g0p .gih,
.g0p .gih .cp5 {
    align-items: center;
    display: flex;
}
.g0p .gih .cp5 {
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
    line-height: 1;
}
.g0p .gih .cp5.lz {
    color: #07c160;
    font-weight: 700;
    position: relative;
}
.g0p .gih .cp5.lz::after {
    background: #07c160;
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 96rpx;
}
.g0q {
    height: 400rpx !important;
}
.g0r {
    align-items: center;
    display: flex;
    margin: 40rpx 24rpx 0;
}
.g0r .a4u {
    height: 36rpx;
    width: 36rpx;
}
.g0r .g0s {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin-left: 8rpx;
}
.g0r .g0t {
    background: rgba(0, 0, 0, 0.08);
    height: 26rpx;
    margin: 0 16rpx;
    width: 2rpx;
}
.g0r .g0u {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
</style>
