<template>
    <view>
        <r style="display: contents">
            <v>
                <v class="ea3">
                    <el usePlace title="团首单优惠"></el>
                    <mz></mz>
                    <v class="fo">
                        <v>
                            <v class="t">团首单优惠</v>
                            <v class="dl">仅限新团员进入该团购时支持领取</v>
                        </v>
                        <v @tap.native="resetCoupon" class="ea4" v-if="couponList.length === 0 && noStartCouponList.length === 0">创建</v>
                    </v>
                    <v class="kk">
                        <v class="d_g">
                            <v class="ah-">
                                <v class="ka">{{ couponReceivedNum }}</v>
                                <v class="ea5">领取人数</v>
                            </v>
                            <v class="ah-">
                                <v class="ka">{{ couponUsedNum }}</v>
                                <v class="ea5">使用人数</v>
                            </v>
                        </v>
                        <v class="a7y" v-if="noStartCouponList.length > 0">
                            <ed @handleClick="handleDeleteDiscount" @onEdit="handleEdit" :list="noStartCouponList"></ed>
                        </v>
                        <v class="a7y" v-if="couponList.length > 0">
                            <ed @handleClick="handleEndDiscount" @onEdit="handleEdit" :list="couponList"></ed>
                        </v>
                        <v class="ea8" v-if="hadEndCouponList.length && !isPackUp">
                            <ed :list="hadEndCouponList"></ed>
                        </v>
                    </v>
                    <block v-if="hadEndCouponList.length > 0">
                        <v @tap.native="toggleShowHadEndList" class="ea6" v-if="isPackUp">有{{ hadEndCouponList.length }}个已结束优惠，点击查看</v>
                        <v @tap.native="toggleShowHadEndList" class="ea7" v-else>点击收起</v>
                    </block>
                </v>
                <t></t>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var o = require('../../../c');
var n = require('../../$/a5');
var e = require('../../c');
require('../../../n/bh/a');
(0, n.p)({
    pageProperties: {
        page_sn: e.dD.page_sn,
        page_name: e.dD.page_name
    },
    data: {
        collectionActivityNo: '',
        couponTotalNum: 0,
        couponReceivedNum: 0,
        couponUsedNum: 0,
        couponList: [],
        hadEndCouponList: [],
        noStartCouponList: [],
        isPackUp: true,
        couponAmount: '',
        duration: 0,
        fromDirCreate: 0
    },
    onLoad(t) {
        var { collectionActivityNo: n = '', fromDirCreate: e = 0 } = t;
        o.J.listen(110, this.handlePromotionSet.bind(this));
        this.setData({
            collectionActivityNo: n,
            fromDirCreate: e
        });
        this.init();
    },
    onUnload() {
        o.J.cancelEvent(110);
    },
    init: (0, o._)(function () {
        var that = this;
        var { collectionActivityNo: i } = that;
        if (i) {
            return (0, o.G)(
                (0, o.o)(
                    function () {
                        return (0, o.f)(
                            (0, o.b)(
                                t(
                                    t({}, e.dE),
                                    {},
                                    {
                                        data: {
                                            activity_no: i
                                        }
                                    }
                                )
                            ),
                            function (t) {
                                var { couponReceivedNum: o, couponUsedNum: i, couponTotalNum: a, mallCouponEventVolist: u } = t.result;
                                var c = u.filter((t) => t.status === e.dB.GOING);
                                var s = u.filter((t) => t.status === e.dB.END);
                                that.setData({
                                    couponReceivedNum: o,
                                    couponTotalNum: a,
                                    couponUsedNum: i,
                                    couponList: c,
                                    hadEndCouponList: s
                                });
                            }
                        );
                    },
                    function () {
                        (0, o.h)({
                            title: '请稍后重试',
                            icon: 'none'
                        });
                        setTimeout(() => {
                            (0, o.dy)();
                        }, 3000);
                    }
                )
            );
        }
    }),
    handlePromotionSet(t) {
        var { couponAmount: n, couponTotalNum: e, duration: i, usableRange: a } = t;
        var u = [
            {
                couponAmountDesc: o.N.price(n, 100),
                duration: i,
                couponTotalNum: e,
                couponReceivedNum: 0,
                isNotStart: true,
                usableRange: a
            }
        ];
        this.setData({
            noStartCouponList: u,
            couponAmount: n,
            couponTotalNum: e,
            duration: i,
            usableRange: a
        });
    },
    toggleShowHadEndList() {
        this.setData({
            isPackUp: !this.isPackUp
        });
    },
    handleEndDiscount: (0, o._)(function (t) {
        var that = this;
        (0, o.y)({
            page_el_sn: 3768313
        });
        return (0, o.f)(
            that.$showModal({
                content: '确定要结束当前优惠吗？',
                confirmText: '确定'
            }),
            function (o) {
                if (o.confirm) {
                    that.endDiscount(t);
                }
            }
        );
    }),
    endDiscount: (0, o._)(function (n) {
        var that = this;
        var { collectionActivityNo: a } = that;
        var { index: u, eventNo: c } = (0, o.g)(n);
        return (0, o.G)(
            (0, o.o)(
                function () {
                    return (0, o.f)(
                        (0, o.b)(
                            t(
                                t({}, e.dF),
                                {},
                                {
                                    data: {
                                        activity_no: a,
                                        event_no: c
                                    }
                                }
                            )
                        ),
                        function (t) {
                            if (t.success) {
                                that.couponList[u].status = e.dB.END;
                                that.setData({
                                    hadEndCouponList: that.couponList.concat(that.hadEndCouponList),
                                    couponList: []
                                });
                                that.handleInitCoupon();
                            }
                        }
                    );
                },
                function () {
                    that.$showToast({
                        title: '请稍后重试'
                    });
                }
            )
        );
    }),
    handleDeleteDiscount: (0, o._)(function () {
        var that = this;
        return (0, o.f)(
            that.$showModal({
                content: '确认删除当前优惠？',
                confirmText: '确认'
            }),
            function (o) {
                if (o.confirm) {
                    that.setEmptyCouponInfo();
                    that.setData({
                        noStartCouponList: []
                    });
                    that.handleInitCoupon();
                    that.$showToast({
                        title: '删除成功'
                    });
                }
            }
        );
    }),
    handleEdit(t) {
        var { data: n } = (0, o.g)(t);
        o.J.trigger(17, {
            data: n
        });
        this.handleToEdit();
    },
    handleToEdit() {
        var { collectionActivityNo: t, couponAmount: n, fromDirCreate: e } = this;
        if (n && !e) {
            (0, o.dy)();
        } else {
            (0, o.O)({
                url: o.L.promotionSet,
                params: {
                    collectionActivityNo: t,
                    fromDirCreate: 1
                }
            });
        }
    },
    resetCoupon() {
        (0, o.y)({
            page_el_sn: 3768314
        });
        o.J.trigger(17);
        this.handleToEdit();
    },
    setEmptyCouponInfo() {
        this.setData({
            couponAmount: 0,
            duration: 0,
            couponTotalNum: 0
        });
    },
    handleInitCoupon() {
        o.J.trigger(66, {
            couponAmount: 0,
            couponTotalNum: 0,
            duration: 0,
            isReset: true
        });
    }
});
</script>
<style>
.ea3 {
    background-color: #fff;
    margin-bottom: 138rpx;
    overflow: hidden;
}
.ea3 .fo {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
}
.ea3 .fo .t {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 36rpx;
}
.ea3 .fo .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
.ea3 .fo .ea4 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 48rpx;
    justify-content: center;
    width: 120rpx;
}
.ea3 .kk {
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    margin: 0 auto 24rpx;
    padding: 28rpx 22rpx 24rpx;
    width: 686rpx;
}
.ea3 .d_g {
    display: flex;
    justify-content: center;
    margin-bottom: 26rpx;
}
.ea3 .d_g .ah- {
    text-align: center;
    width: 226rpx;
}
.ea3 .d_g .ah- .ka {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
    margin-bottom: 18rpx;
}
.ea3 .d_g .ah- .ea5 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.ea3 .a7y {
    margin-bottom: 24rpx;
}
.ea3 .ea6,
.ea3 .ea7 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 30rpx;
    margin-bottom: 24rpx;
    text-align: center;
}
.ea3 .ea6::after,
.ea3 .ea7::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: inline-block;
    height: 22rpx;
    margin-left: 12rpx;
    width: 22rpx;
}
.ea3 .ea6::after {
    transform: rotate(90deg);
}
.ea3 .ea7::after {
    transform: rotate(-90deg);
}
.ea3 .ea8 {
    opacity: 0.5;
}
</style>
