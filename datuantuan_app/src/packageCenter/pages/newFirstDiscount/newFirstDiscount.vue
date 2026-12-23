<template>
    <view>
        <r style="display: contents">
            <el usePlace title="新人首单优惠"></el>
            <v class="discount-page" v-if="isSuccess">
                <v class="gr">
                    <block v-if="usedNum">
                        首单优惠已为你带来
                        <text>{{ usedNum }}</text>
                        个新用户，再接再厉！
                    </block>
                    <block v-else>促进新人转化，用户秒下单！</block>
                </v>
                <v class="c-b">
                    <v class="a8x">
                        <v class="t">创建新人首单优惠</v>
                        <v class="abm">推荐</v>
                    </v>
                    <v class="dl">新团员进入团长所有团购时均可领取</v>
                    <v class="h5" v-if="showCreate">
                        <v class="item">
                            <v class="j2">首单立减（元）</v>
                            <input @blur="changeAmount" @input="changeAmount" class="y4 ctk" placeholder="请输入金额" placeholderClass="c" type="digit" :value="couponAmount" />
                        </v>
                        <v class="item">
                            <v class="j2">可享优惠人数</v>
                            <input @blur="changeNum" @input="changeNum" class="y4" placeholder="请输入人数" placeholderClass="c" type="number" :value="couponTotalNum" />
                        </v>
                        <v class="item">
                            <v class="j2">优惠有效期（天）</v>
                            <input @blur="changeDuration" @input="changeDuration" class="y4" placeholder="请输入有效期" placeholderClass="c" type="number" :value="duration" />
                        </v>
                        <v class="g5">
                            预计成本
                            <text>{{ totalAmount }}</text>
                            元，领完即止
                        </v>
                        <v @tap.native="handleSubmit" class="btn">立即创建</v>
                    </v>
                    <v class="h5" v-else>
                        <j9 @handleEnd="handleEnd" :discountItem="discountItem"></j9>
                    </v>
                    <v @tap.native="handleToRecord" class="c-c">
                        历史优惠记录
                        <v class="d"></v>
                    </v>
                </v>
                <v class="c-d">
                    <v>
                        <v class="t">创建团首单优惠</v>
                        <v class="dl">仅限新团员进入指定团购时支持领取</v>
                    </v>
                    <v @tap.native="handleToCreate" class="btn c1n">创建</v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var a = require('../../../@babel/runtime/w');
var t = require('../../../c');
var o = require('../../$/a5');
var e = require('../../c');
(0, o.p)({
    pageProperties: e.cb,
    data: {
        $gray: {
            mallEventLimit: {
                couponMinAmount: 100,
                couponMaxAmount: 999900,
                couponMaxTotalNum: 99999,
                couponMinTotalNum: 1,
                durationMax: 7
            }
        },
        showCreate: true,
        couponAmount: '',
        couponTotalNum: '',
        duration: '',
        totalAmount: 0,
        discountItem: {},
        DISCOUNT_STATUS: e.D,
        isSuccess: false,
        usedNum: 0
    },
    onLoadNoLogin() {
        this.handleSubmit = (0, t.bM)(this.handleSubmit);
    },
    onLoad() {
        this.queryFirstDiscount();
    },
    changeAmount(a) {
        var { value: o } = (0, t.g)(a);
        this.setData({
            couponAmount: o,
            totalAmount: parseFloat(((parseFloat(o) || 0) * (parseFloat(this.couponTotalNum) || 0)).toFixed(2))
        });
    },
    changeNum(a) {
        var { value: o } = (0, t.g)(a);
        this.setData({
            couponTotalNum: o,
            totalAmount: parseFloat(((parseFloat(o) || 0) * (parseFloat(this.couponAmount) || 0)).toFixed(2))
        });
    },
    changeDuration(a) {
        var { value: o } = (0, t.g)(a);
        this.setData({
            duration: o
        });
    },
    handleSubmit: (0, t._)(function () {
        var that = this;
        var {
            couponAmount: u,
            duration: n,
            couponTotalNum: i,
            $gray: { mallEventLimit: r }
        } = that;
        var { couponMinAmount: s, couponMaxAmount: d, couponMaxTotalNum: c, couponMinTotalNum: l, durationMax: m } = r;
        var h = t.N.price(s, 100);
        var p = t.N.price(d, 100);
        var v = new t.bN();
        v.add('required', u, '请输入金额');
        v.add('shouldBePrice', u, '请输入正确的金额');
        v.add('minValue', 100 * parseFloat(u), s, '金额不能小于' + h + '元');
        v.add('maxValue', 100 * parseFloat(u), d, '金额不能大于' + p + '元');
        v.add('required', i, '请输入可优惠人数');
        v.add('onlyPositiveNumber', i, '请输入正确的可优惠人数');
        v.add('minValue', i, l, '可优惠人数不能小于' + l);
        v.add('maxValue', i, c, '可优惠人数不能大于' + c);
        v.add('required', n, '请输入有效期');
        v.add('onlyPositiveNumber', n, '请输入正确的有效期');
        v.add('maxValue', n, m, '有效期不能大于' + m + '天');
        var N = v.validate();
        if (!N) {
            return (0, t.f)(
                that
                    .$baseRequest(
                        a(
                            a({}, e.cc),
                            {},
                            {
                                data: {
                                    coupon_amount: Math.round(100 * parseFloat(u)),
                                    coupon_total_num: i,
                                    duration: n
                                }
                            }
                        )
                    )
                    .catch(t.e),
                function (a) {
                    var { result: t } = a || {};
                    that.handleDiscountInfo(t);
                }
            );
        }
        that.$showToast({
            title: N
        });
    }),
    queryFirstDiscount: (0, t._)(function () {
        var that = this;
        return (0, t.f)(that.$baseRequest(e.cd).catch(t.e), function (t) {
            var { result: o } = t || {};
            that.handleDiscountInfo(o);
            that.setData({
                isSuccess: true,
                usedNum: (o || {}).firstDiscountUsedNumber || 0
            });
        });
    }),
    handleDiscountInfo(a) {
        if (void 0 === a) {
            a = {};
        }
        var { globalFirstDiscountInfo: t } = a || {};
        if (t) {
            var o = (0, e.aW)(t);
            this.setData({
                discountItem: o,
                showCreate: o.status !== e.D.using
            });
        }
    },
    handleToRecord() {
        this.$addNextShowCallback(() => {
            this.queryFirstDiscount();
        });
        (0, t.O)({
            url: t.L.firstDiscountRecord
        });
    },
    handleEnd() {
        this.setData({
            showCreate: true
        });
    },
    handleToCreate() {
        this.$click({
            page_el_sn: 5957879
        });
        (0, t.O)({
            url: t.L.createChain
        });
    }
});
</script>
<style>
.gr {
    align-items: center;
    background: #ffece3;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    padding-left: 32rpx;
    width: 100%;
}
.gr text {
    font-family: ktt-number;
}
.c-b {
    background: #fff;
    padding: 48rpx 32rpx 12rpx;
}
.c-b .a8x {
    align-items: center;
    display: flex;
}
.c-b .a8x .abm {
    background: #ff6722;
    border-radius: 4rpx;
    color: #fff;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-left: 6rpx;
    padding: 0 4rpx;
}
.c-b .h5 {
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 18rpx;
    width: 100%;
}
.c-b .h5 .item {
    align-items: flex-end;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    margin: 0 auto;
    padding-bottom: 4rpx;
    width: 648rpx;
}
.c-b .h5 .j2 {
    color: #000;
    font-size: 28rpx;
    line-height: 40rpx;
    width: 228rpx;
}
.c-b .h5 .y4 {
    color: #58595b;
    font-size: 26rpx;
    height: 40rpx;
    line-height: 40rpx;
    width: 400rpx;
}
.c-b .h5 .y4.ctk {
    color: #ff6722;
}
.c-b .h5 .c,
.c-b .h5 .g5 {
    color: #9c9c9c;
}
.c-b .h5 .g5 {
    font-size: 26rpx;
    line-height: 1;
    margin-top: 36rpx;
    text-align: center;
}
.c-b .h5 .g5 text {
    color: #ff6722;
    font-weight: 700;
}
.c-b .c-c {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    margin-top: 12rpx;
}
.c-b .c-c .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f946.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 50rpx;
    margin-left: 8rpx;
    width: 26rpx;
}
.btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 80rpx;
    justify-content: center;
    margin: 18rpx auto 24rpx;
    width: 648rpx;
}
.btn.c1n {
    font-size: 26rpx;
    height: 48rpx;
    margin: 0;
    width: 120rpx;
}
.t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.dl,
.t {
    line-height: 1;
}
.dl {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 16rpx;
}
.c-d {
    align-items: center;
    background: #fff;
    display: flex;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 32rpx;
}
</style>
