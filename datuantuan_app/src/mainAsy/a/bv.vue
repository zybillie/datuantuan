<template>
    <view>
        <c @close="closeDialog" :showClose="false">
            <v class="bk">
                <v @tap.native="closeDialog" class="bq"></v>
                <v class="br">
                    <v class="bs">恭喜获得</v>
                </v>
                <v class="o">
                    <v class="b2">
                        <v class="b3">
                            <v :style="'font-size: ' + tools.getSubFontSize(mallCouponVO.couponAmountDesc || globalDiscountInfo.couponAmountDesc) + 'rpx;'">¥</v>
                            <v class="b4" :style="'font-size: ' + tools.getAmountFontSize(mallCouponVO.couponAmountDesc || globalDiscountInfo.couponAmountDesc) + 'rpx;'">
                                {{ mallCouponVO.couponAmountDesc || globalDiscountInfo.couponAmountDesc }}
                            </v>
                        </v>
                    </v>
                    <v class="detail-panel">
                        <v class="avf">新人专享优惠</v>
                        <v class="b6">{{ mallCouponEventInfo.usableRange ? '本团购内可用' : '该团长所有团可用' }}</v>
                        <v class="b8">
                            <v class="me"></v>
                            <v>{{ mallCouponVO.duration || globalDiscountInfo.duration }}</v>
                            <v class="a8u"></v>
                        </v>
                    </v>
                </v>
                <button @tap="handleReceiveGlobalDiscountCoupon" class="ca" v-if="globalDiscountInfo.couponAmountDesc">领取</button>
                <button @tap="lk" class="ca" v-else>领取</button>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
var i = 3771189;
var o = 5960048;
(0, t.p)({
    p: {
        mallCouponVO: [3, {}],
        mallCouponEventInfo: [3, {}],
        organizer: [3, {}],
        globalDiscountInfo: [3, {}],
        bizToastData: [
            3,
            {},
            function (i) {
                if (i && i.globalFirstDiscountInfo) {
                    var { globalFirstDiscountInfo: o } = i || {};
                    var { globalDiscountInfo: e } = this;
                    var { couponAmount: s, period: n } = o || {};
                    e.couponAmountDesc = t.N.price(s || 0, 100);
                    e.duration = '有效期' + n + '天';
                    this.s({
                        globalDiscountInfo: e,
                        isGlobalDiscount: true
                    });
                }
            }
        ],
        inActivity: [2, false],
        isGlobalDiscount: [2, false]
    },
    d: {
        isGlobalDiscount: false
    },
    ready() {
        var { inActivity: e, isGlobalDiscount: s } = this;
        (0, t.K)({
            type: 'newer_discount',
            tags: {
                newerDiscount: (s ? 'global' : 'activity') + '-total'
            }
        });
        this.$impr({
            page_el_sn: e ? i : o,
            extParams: {
                newer_coupon_type: Number(s)
            }
        });
    },
    m: {
        lk() {
            this.t('success');
            (0, t.K)({
                type: 'newer_discount',
                tags: {
                    newerDiscount: 'activity-receive'
                }
            });
            this.$click({
                page_el_sn: this.inActivity ? i : o,
                extParams: {
                    newer_coupon_type: 0
                }
            });
        },
        closeDialog() {
            this.t('close');
        },
        handleReceiveGlobalDiscountCoupon() {
            var { userNo: e } = this.organizer || {};
            if (e) {
                this.$baseRequest({
                    url: '/api/ktt_group/platform_subsidy/v2/global_first_discount/send_coupon',
                    $s: true,
                    $c: true,
                    data: {
                        ownerUserNo: e
                    }
                })
                    .then((i) => {
                        (0, t.h)({
                            title: '领取成功',
                            icon: 'none'
                        });
                        this.t('receiveSuccess');
                    })
                    .catch(t.e);
                (0, t.K)({
                    type: 'newer_discount',
                    tags: {
                        newerDiscount: 'global-receive'
                    }
                });
                this.$click({
                    page_el_sn: this.inActivity ? i : o,
                    extParams: {
                        newer_coupon_type: 1
                    }
                });
            }
        }
    }
});
</script>
<style>
.bk {
    background: #fff;
    border-radius: 16rpx;
    padding: 48rpx 32rpx;
    position: relative;
    width: 580rpx;
}
.bk .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0dee.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.bk .br {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.bk .br .bs {
    font-weight: 500;
    font-weight: 700;
    margin-bottom: 6rpx;
}
.bk .br .bs,
.bk .o {
    color: #151516;
    font-size: 34rpx;
}
.bk .o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5af9.png.slim.png');
    background-size: 100% 100%;
    height: 170rpx;
    line-height: 48rpx;
    margin: 48rpx 0rpx;
    position: relative;
    width: 516rpx;
}
.bk .o,
.bk .o .b2 {
    align-items: center;
    display: flex;
}
.bk .o .b2 {
    flex-direction: column;
    justify-content: center;
    width: 164rpx;
}
.bk .o .b2 .b3 {
    align-items: baseline;
    color: #ff6722;
    display: flex;
    font-family: ktt-number;
    font-size: 42rpx;
    font-weight: 500;
    justify-content: center;
    margin-top: 10rpx;
}
.bk .o .b2 .b3 .b4 {
    font-size: 64rpx;
}
.bk .o .detail-panel {
    padding-left: 26rpx;
    width: 322rpx;
}
.bk .o .detail-panel .avf {
    color: #ff745b;
    font-size: 32rpx;
}
.bk .o .detail-panel .b6 {
    color: #58595b;
    font-size: 22rpx;
    font-weight: 500;
    line-height: 30rpx;
    margin-bottom: 2rpx;
}
.bk .o .detail-panel .b8 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 16rpx;
    line-height: 16rpx;
    margin-top: 12rpx;
}
.bk .o .detail-panel .b8 .a8u,
.bk .o .detail-panel .b8 .me {
    background-image: linear-gradient(269deg, #ffd485, hsla(19, 16%, 81%, 0));
    height: 2rpx;
    margin-right: 10rpx;
    width: 31rpx;
}
.bk .o .detail-panel .b8 .a8u {
    margin-left: 10rpx;
    margin-right: 0;
    transform: scaleX(-1);
}
.bk .ca {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
</style>
