<template>
    <view>
        <c :showClose="false">
            <v class="i1">
                <v @tap.native.stop.prevent="closeDialog" class="i2"></v>
                <v class="i3"></v>
                <v class="i4"></v>
                <v class="i5">
                    <v class="i7" v-for="(item, index) in aggregationList" :key="index">
                        <v :class="item.receiveSuccess ? 'i9' : 'i_'" v-if="receivedAggregateCoupon"></v>

                        <block v-if="item.type === PROMOTION_TYPE.ASSIST_HELP">
                            <v class="i8"></v>
                            <v :class="'__' + item.classIcon" :style="item.type === PROMOTION_TYPE.ASSIST_HELP ? 'background-image: url(+item.goodsUrl+)' : ''"></v>
                        </block>

                        <v :class="'__' + item.classIcon" v-else></v>

                        <v class="i-">
                            <v :class="'ja ' + (item.itemfail ? 'i6' : '')">{{ item.title }}</v>
                            <v class="jb jc" v-if="receivedAggregateCoupon && item.usableRange != null">{{ item.usableRange === 0 ? '本团长的团购内通用' : '本团购内使用' }}</v>
                            <v :class="'jb ' + (item.itemfail ? 'i6' : '')">{{ item.text }}</v>
                        </v>

                        <v class="jf">
                            <v :class="'i- ' + (item.itemfail ? 'i6' : '')" v-if="item.type === PROMOTION_TYPE.SUPERISE_COUPON && !item.receiveSuccess">{{ item.amount }}</v>
                            <block v-else-if="item.type === PROMOTION_TYPE.NEW_COMMER">
                                <v :class="'jg ' + (item.itemfail ? 'i6' : '')" :style="'font-size: ' + item.fontSize + 'rpx;'">
                                    <text :class="'jh ' + (item.itemfail ? 'i6' : '')" :style="'font-size: ' + item.item.subFontSize + 'rpx'">¥</text>
                                    {{ item.amount }}
                                </v>
                                <v :class="'ji ' + (item.itemfail ? 'i6' : '')">{{ item.amountExplain }}</v>
                            </block>
                            <block v-else>
                                <v :class="'jg ' + (item.itemfail ? 'i6' : '')">
                                    <text :class="'jh ' + (item.itemfail ? 'i6' : '')">¥</text>
                                    {{ item.amount }}
                                </v>
                                <v :class="'ji ' + (item.itemfail ? 'i6' : '')">{{ item.amountExplain }}</v>
                            </block>
                        </v>
                    </v>
                    <v class="jj">可叠加使用，每单最多可使用两种优惠</v>
                    <v @tap.native="lB" class="jk">
                        <text class="jl">{{ receivedAggregateCoupon ? (isAllFail ? '去下单' : '去使用') : '一键领取' }}</text>
                    </v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        aggregationList: [
            3,
            {},
            function (e) {
                if (e && e.length > 1) {
                    this.lA(e);
                }
            }
        ],
        userName: [
            0,
            '',
            function (e) {
                this.s({
                    name: e.length > 4 ? e.slice(0, 3) + '…' : e
                });
            }
        ],
        receivedAggregateCoupon: [2, false]
    },
    d: {
        PROMOTION_TYPE: e.ak,
        isAllFail: false,
        name: ''
    },
    m: {
        lA(t) {
            var a = t.filter((e) => !e.receiveSuccess).length === t.length;
            t.forEach((t) => {
                var { aggregateResult: a = {} } = t;
                t.itemfail = this.receivedAggregateCoupon && !t.receiveSuccess;
                if (t.type === e.ak.NEW_COMMER) {
                    var { mallCouponEventInfo: i, mallCouponVO: o, globalDiscountInfo: s } = a;
                    t.classIcon = t.itemfail ? 'first-discount-gray' : 'first-discount-icon';
                    t.title = '新人首单优惠';
                    t.usableRange = i.usableRange;
                    var n = '';
                    var l = '';
                    if (o) {
                        n = o.duration;
                        l = i.couponAmountDesc;
                    } else if (s) {
                        var { couponAmount: c, period: r } = s || {};
                        l = e.N.price(c || 0, 100);
                        n = r ? '有效期' + r + '天' : '';
                    }
                    t.text = n;
                    t.amount = l;
                    t.amountExplain = '无门槛';
                    var g = (t.amount || '').length;
                    var u = Math.max(g - 3, 0);
                    t.fontSize = 52 - 6 * u;
                    t.subFontSize = Math.ceil(34.32) - 4 * u;
                } else if (t.type === e.ak.SUPERISE_COUPON) {
                    var { redPacketInfo: m } = a;
                    t.classIcon = t.itemfail ? 'surprie-red-gray' : 'surprie-red-icon';
                    t.title = '团购惊喜红包';
                    t.text = t.receiveSuccess ? (m.usableRange ? '本团购内可用' : this.name + '团购内可用') : '红包剩余可领' + m.remainNum + '/' + m.totalNum;
                    t.amount = t.receiveSuccess ? t.couponDesc : '随机';
                    t.amountExplain = '惊喜红包';
                } else if (t.type === e.ak.ASSIST_HELP) {
                    var { goodsInfo: p, aidBuyDetail: f } = a;
                    t.itemfail = false;
                    t.classIcon = t.itemfail ? 'assist-help-gray' : 'assist-help-icon';
                    t.title = p.goodsName;
                    t.text = '恭喜您助力成功';
                    t.amount = e.N.price(f.batchDiscountAmount, 100);
                    t.goodsUrl = p.picUrlList && p.picUrlList[0];
                    t.amountExplain = '商品抵扣券';
                    t.receiveSuccess = true;
                }
            });
            this.s({
                aggregationList: t,
                isAllFail: a
            });
        },
        closeDialog() {
            this.t('closeAggregationDialog');
        },
        lB() {
            var e = this.receivedAggregateCoupon ? 'closeAggregationDialog' : 'getAggregationPacket';
            this.t(e);
        }
    }
});
</script>
<style>
.i1 {
    width: 640rpx;
}
.i1 .i2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/db2a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx 48rpx;
    height: 48rpx;
    position: absolute;
    right: 10rpx;
    top: -56rpx;
    width: 48rpx;
}
.i1 .i3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0c41.png.slim.png');
    background-size: 670rpx 328rpx;
    height: 290rpx;
}
.i1 .i3,
.i1 .i4 {
    background-position: 50%;
    background-repeat: no-repeat;
    width: 640rpx;
}
.i1 .i4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d24a.png.slim.png');
    background-size: 672rpx 58rpx;
    height: 56rpx;
    margin-top: -114rpx;
}
.i1 .i5 {
    background-color: #f83f46;
    border-radius: 0 0 20rpx 20rpx;
    box-shadow: 0 16rpx 16rpx -10rpx #ce031e, 18rpx 0 16rpx -16rpx #ce031e, -18rpx 0 16rpx -16rpx #ce031e;
    display: flex;
    flex-direction: column;
    margin-top: -6rpx;
    padding: 24rpx 32rpx 40rpx;
}
.i1 .i5 .i6 {
    color: #c5c5c5 !important;
}
.i1 .i5 .i7 {
    background: #fff;
    border-radius: 8rpx;
    display: flex;
    height: 160rpx;
    margin-bottom: 16rpx;
    padding: 24rpx;
    position: relative;
    width: 576rpx;
}
.i1 .i5 .i7 .i8 {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 112rpx;
    left: 24rpx;
    pointer-events: none;
    position: absolute;
    top: 24rpx;
    width: 112rpx;
}
.i1 .i5 .i7 .i9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/202e.png.slim.png');
}
.i1 .i5 .i7 .i9,
.i1 .i5 .i7 .i_ {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 84rpx 84rpx;
    bottom: 0;
    height: 84rpx;
    position: absolute;
    right: 0;
    width: 84rpx;
}
.i1 .i5 .i7 .i_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c82f.png.slim.png');
}
.i1 .i5 .i7 .__first-discount-icon {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1864.png.slim.png');
}
.i1 .i5 .i7 .__first-discount-gray,
.i1 .i5 .i7 .__first-discount-icon {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 112rpx 112rpx;
    height: 112rpx;
    width: 112rpx;
}
.i1 .i5 .i7 .__first-discount-gray {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ac1b.png.slim.png');
}
.i1 .i5 .i7 .__surprie-red-icon {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/174a.png.slim.png');
}
.i1 .i5 .i7 .__surprie-red-gray,
.i1 .i5 .i7 .__surprie-red-icon {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 112rpx 112rpx;
    height: 112rpx;
    width: 112rpx;
}
.i1 .i5 .i7 .__surprie-red-gray {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a4fb.png.slim.png');
}
.i1 .i5 .i7 .__assist-help-gray,
.i1 .i5 .i7 .__assist-help-icon {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/174a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 112rpx 112rpx;
    border-radius: 8rpx;
    height: 112rpx;
    width: 112rpx;
}
.i1 .i5 .i7 .__assist-help-gray {
    filter: alpha(opacity=20);
    opacity: 0.2;
}
.i1 .i5 .i7 .i- {
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-left: 24rpx;
}
.i1 .i5 .i7 .i- .ja {
    color: #151516;
    font-size: 32rpx;
    font-weight: 600;
    line-height: 32rpx;
    margin-bottom: 12rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 256rpx;
}
.i1 .i5 .i7 .i- .jb {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    width: 256rpx;
}
.i1 .i5 .i7 .i- .jc {
    margin-bottom: 6rpx;
}
.i1 .i5 .i7 .jf {
    align-items: center;
    color: #f83f46;
    display: flex;
    flex-direction: column;
    height: 112rpx;
    justify-content: center;
    margin-left: 16rpx;
    width: 120rpx;
    z-index: 1;
}
.i1 .i5 .i7 .jf .i- {
    font-size: 40rpx;
    font-weight: 600;
    letter-spacing: 2rpx;
}
.i1 .i5 .i7 .jf .jg {
    font-size: 52rpx;
    font-weight: 500;
}
.i1 .i5 .i7 .jf .jg .jh {
    font-size: 36rpx;
    font-weight: 600;
    margin-right: 4rpx;
}
.i1 .i5 .i7 .jf .ji {
    font-size: 24rpx;
    margin-top: -4rpx;
}
.i1 .i5 .jj {
    color: hsla(0, 0%, 100%, 0.8);
    font-size: 24rpx;
    margin-top: 8rpx;
    width: 100%;
}
.i1 .i5 .jj,
.i1 .i5 .jk {
    align-items: center;
    display: flex;
    justify-content: center;
}
.i1 .i5 .jk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b74d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 604rpx 118rpx;
    color: #de230e;
    font-size: 36rpx;
    font-weight: 600;
    height: 96rpx;
    margin-top: 24rpx;
    width: 576rpx;
}
.i1 .i5 .jk .jl {
    margin-top: -6rpx;
}
</style>
