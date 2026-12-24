<template>
    <view>
        <c @close="closeDialog" :showClose="false" styles="top: 55%;">
            <v :class="'a7x __' + backGroundClass">
                <v @tap.native="closeDialog" class="bq"></v>
                <v :class="'rr ' + (isPenaltyCoupon ? 'a7z' : '')"></v>
                <scroll-view scrollY class="a7y">
                    <ed baseFontSize="60" :item="item" itemClass="akd" style="dialog" v-for="(item, index) in couponList" :key="index">
                        <v @tap.native="af3($event, { index })" class="im" :data-index="index" slot="right" v-if="isExpiredCoupon"></v>
                    </ed>
                </scroll-view>
                <v class="abi">
                    <v class="bt-">{{ aboveButtonText }}</v>
                </v>
                <v @tap.native="onUseCoupon" class="ahu"></v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import ed from './bs';
import __wtu_imp_a from '../../e/bv/e';
var o = require('../../c');
var t = ['去使用', '去查看', '查看更多'];
var i = 'groupDetailCouponToast';
var s = 'expiredCouponToast';
(0, o.p)({
    b: [o.fc, o.Z],
    p: {
        bizToastData: [
            3,
            {},
            function (o) {
                if (o) {
                    this.initData(o);
                }
            }
        ],
        isExpiredCoupon: [2, true],
        isPenaltyCoupon: [2, false]
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    d: {
        couponList: [],
        backGroundClass: '',
        buttonText: '去使用',
        aboveButtonText: '优惠券由团长发放，下单时可自动扣减',
        couponNum: 0
    },
    m: {
        initData(t) {
            var { couponList: i = [], couponInfo: s = [] } = t;
            var n = (i.length > 0 ? i : s.length > 0 ? s : []).map((t) => this.formatCoupon(t, o.ee.UNUSED, this.isPenaltyCoupon));
            var a = n.length;
            this.handleImpr(a);
            var e = this.isExpiredCoupon;
            var p = e ? '去使用' : (this.isPenaltyCoupon, '立即使用');
            if (e || this.isPenaltyCoupon) {
                a = (n = n.slice(0, 3)).length;
                if (e) {
                    p = this.af4(a);
                }
            }
            this.s({
                couponList: n,
                backGroundClass: a > 3 ? 'massive' : 'num-' + a,
                buttonText: p,
                couponNum: a,
                isPenaltyCoupon: this.isPenaltyCoupon,
                aboveButtonText: this.isPenaltyCoupon ? '共' + a + '张优惠券已放入【个人中心-优惠券】' : this.aboveButtonText
            });
        },
        closeDialog() {
            this.t('close');
        },
        handleImpr(o) {
            this.$impr({
                page_el_sn: 5239146,
                extParams: {
                    coupon_num: o,
                    toast_name: this.isExpiredCoupon ? s : i
                }
            });
        },
        onUseCoupon() {
            var { couponList: t, isExpiredCoupon: n, couponNum: a } = this;
            this.$click({
                page_el_sn: 5239148,
                extParams: {
                    toast_name: n ? s : i
                }
            });
            if (n) {
                1 === a
                    ? this.qT(t[0])
                    : (0, o.O)({
                          url: o.L.couponCenter
                      });
            }
            if (this.isPenaltyCoupon) {
                (0, o.O)({
                    url: o.L.couponCenter
                });
            }
            this.t('onUseCoupon');
        },
        af3(t) {
            var { couponList: i } = this;
            var { index: s } = (0, o.g)(t);
            this.qT(i[s]);
        },
        qT(t) {
            var { activityNo: i, ownerUserNo: s, isPointMallPhysicalCoupon: n = false, prizeNo: a } = t || {};
            n && a
                ? (0, o.O)({
                      url: o.L.pointGoodsDetail,
                      params: {
                          prize_no: a,
                          user_no: s
                      }
                  })
                : i
                ? (0, o.O)({
                      url: o.L.activity,
                      params: {
                          collection_activity_no: i
                      }
                  })
                : s &&
                  (0, o.O)({
                      url: o.L.captain,
                      params: {
                          user_no: s
                      }
                  });
        },
        af4: (o) => t[o - 1]
    }
});
</script>
<style>
.a7x {
    background-repeat: no-repeat;
    background-size: 100% 100%;
    border-radius: 24rpx;
    padding: 216rpx 0 0;
    position: relative;
    width: 670rpx;
}
.a7x.__num-1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/66d0.png.slim.png');
    height: 644rpx;
}
.a7x.__num-2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e9c3.png.slim.png');
    height: 822rpx;
}
.a7x.__num-3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f8cc.png.slim.png');
    height: 1002rpx;
}
.a7x.__massive {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/747b.png.slim.png');
    height: 1042rpx;
}
.a7x.__massive .a7y {
    height: 566rpx;
}
.a7x .a7y {
    margin: auto;
    width: 506rpx;
}
.a7x .rr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ebf7.png.slim.png');
    height: 116rpx;
    left: 111rpx;
    position: absolute;
    top: 100rpx;
    width: 448rpx;
}
.a7x .rr,
.a7x .rr.a7z {
    background-repeat: no-repeat;
    background-size: cover;
}
.a7x .rr.a7z {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/eed6.png.slim.png');
}
.a7x .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/baaa.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 40rpx;
    top: -52rpx;
    width: 48rpx;
}
.a7x .akd {
    margin-bottom: 14rpx;
    position: relative;
}
.a7x .im {
    height: 100%;
    right: 0;
    top: 0;
}
.a7x .abi,
.a7x .im {
    position: absolute;
    width: 100%;
}
.a7x .abi {
    bottom: 174rpx;
    color: #fff;
    font-size: 24rpx;
    left: 0;
    line-height: 24rpx;
    margin-top: 20rpx;
    opacity: 0.8;
    text-align: center;
}
.a7x .ahu {
    bottom: 50rpx;
    height: 100rpx;
    left: 82rpx;
    margin-top: 20rpx;
    position: absolute;
    width: 506rpx;
}
</style>
