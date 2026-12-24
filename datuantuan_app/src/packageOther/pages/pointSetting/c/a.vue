<template>
    <view>
        <v class="hwx">
            <v class="t">商城奖品</v>
            <v class="ak1" v-if="subList.prizeList && subList.prizeList.length > 0" v-for="(subList, index) in prizeList" :key="index">
                <v class="h1">{{ PRIZE_TYPE_DESC[subList.prizeType] }}</v>

                <block v-if="subList.prizeType === PRIZE_TYPE.GOODS">
                    <v class="b_0 age" v-for="(prize, pIdx) in subList.prizeList" :key="pIdx">
                        <v class="abe">
                            <v class="fs">
                                <j externalClass="fj" mode="aspectFill" :src="prize.goodsInfo.goodsImg"></j>
                                <v class="agr">库存 {{ prize.remainQuantity }}</v>
                            </v>
                            <v class="a3d">
                                <v class="d0">{{ prize.goodsInfo.goodsName }}</v>
                                <v class="ai0" v-if="prize.goodsInfo.goodsDesc">{{ prize.goodsInfo.goodsDesc }}</v>
                                <v class="hnh">
                                    <v class="u">
                                        <v class="hw0">{{ prize.costPoints }}积分+{{ prize.goodsInfo.restPriceYuan }}元</v>
                                        <v class="frz">¥{{ prize.goodsInfo.priceInYuan }}</v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                </block>

                <block v-else>
                    <v class="b_0" v-for="(prize, pIdx) in subList.prizeList" :key="pIdx">
                        <v class="j0">
                            <v class="akf">
                                <v :class="'g5 ' + (prize.formatCouponAmount.length >= 4 ? 'j5' : '')">
                                    <text class="r0">¥</text>
                                    {{ prize.formatCouponAmount }}
                                </v>
                                <v class="dl" v-if="prize.prizeType === PRIZE_TYPE.CASH">{{ PRIZE_TYPE_DESC[prize.prizeType] }}</v>
                                <v class="dl" v-else>满{{ prize.formatCouponThreshold }}减{{ prize.formatCouponAmount }}</v>
                            </v>
                            <v class="akm">
                                <v class="dkj">
                                    <v class="condition-point">
                                        兑换需
                                        <text class="fmy">{{ prize.costPoints }}</text>
                                        积分
                                    </v>
                                    <v class="hwy">
                                        有效期
                                        <text class="cuh">{{ prize.availablePeriod }}</text>
                                        天
                                    </v>
                                </v>
                                <v class="_w"></v>
                                <v class="ddy">
                                    <v class="limit-total">
                                        总计
                                        <text class="cuh">{{ prize.prizeQuantity }}</text>
                                        张
                                    </v>
                                    <v class="hwz">
                                        剩余
                                        <text class="cuh">{{ prize.remainQuantity }}</text>
                                        张
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                </block>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var i = require('../../../c');
(0, e.p)({
    p: {
        prizeList: [4, []]
    },
    d: {
        PRIZE_TYPE_DESC: i.b1,
        PRIZE_TYPE: i.b0
    },
    lifetimes: {
        attached() {},
        detached() {}
    },
    m: {}
});
</script>
<style>
.hwx {
    background-color: #fff;
    color: #151516;
    margin-top: 24rpx;
    padding: 32rpx;
    width: 100%;
}
.hwx .t {
    font-size: 34rpx;
    font-weight: 700;
    text-align: center;
}
.hwx .ak1 {
    margin-top: 40rpx;
}
.hwx .ak1 .h1 {
    font-size: 30rpx;
    font-weight: 700;
}
.hwx .ak1 .b_0 {
    font-size: 28rpx;
    margin-top: 24rpx;
}
.hwx .ak1 .b_0.age {
    margin-top: 0;
    padding: 24rpx 0;
    position: relative;
}
.hwx .ak1 .b_0.age:after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 1px;
    left: 0;
    position: absolute;
    right: -32rpx;
}
.hwx .ak1 .b_0.age:last-child {
    padding-bottom: 0;
}
.hwx .ak1 .b_0.age:last-child:after {
    content: none;
}
.hwx .ak1 .b_0 .j0 {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/634c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    display: flex;
    height: 170rpx;
    justify-content: flex-start;
    width: 690rpx;
}
.hwx .ak1 .b_0 .j0 .akf {
    align-items: center;
    display: flex;
    flex: 0 0 auto;
    flex-direction: column;
    height: 100%;
    justify-content: center;
    width: 180rpx;
}
.hwx .ak1 .b_0 .j0 .akf .g5 {
    color: #ff6722;
    font-size: 56rpx;
    font-weight: 700;
    line-height: 56rpx;
}
.hwx .ak1 .b_0 .j0 .akf .g5 .r0 {
    font-size: 34rpx;
    margin-right: 4rpx;
}
.hwx .ak1 .b_0 .j0 .akf .g5.j5 {
    font-size: 48rpx;
}
.hwx .ak1 .b_0 .j0 .akf .g5.j5 .r0 {
    font-size: 28rpx;
}
.hwx .ak1 .b_0 .j0 .akf .dl {
    color: #ff6722;
    font-size: 24rpx;
    margin-top: 4rpx;
}
.hwx .ak1 .b_0 .j0 .akm {
    align-items: center;
    color: #58595b;
    display: flex;
    flex: 1 1 auto;
    font-size: 24rpx;
    height: 100%;
    justify-content: center;
    width: 510rpx;
}
.hwx .ak1 .b_0 .j0 .akm .ddy,
.hwx .ak1 .b_0 .j0 .akm .dkj {
    align-items: flex-start;
    display: flex;
    flex: 1;
    flex-direction: column;
    height: 100%;
    justify-content: center;
    padding-left: 40rpx;
    width: 246rpx;
}
.hwx .ak1 .b_0 .j0 .akm .ddy .hwy,
.hwx .ak1 .b_0 .j0 .akm .ddy .hwz,
.hwx .ak1 .b_0 .j0 .akm .dkj .hwy,
.hwx .ak1 .b_0 .j0 .akm .dkj .hwz {
    margin-top: 18rpx;
}
.hwx .ak1 .b_0 .j0 .akm .ddy .fmy,
.hwx .ak1 .b_0 .j0 .akm .dkj .fmy {
    color: #ff6722;
    font-size: 28rpx;
}
.hwx .ak1 .b_0 .j0 .akm .ddy .cuh,
.hwx .ak1 .b_0 .j0 .akm .dkj .cuh {
    color: #151516;
    font-size: 28rpx;
}
.hwx .ak1 .b_0 .j0 .akm ._w {
    background-color: rgba(0, 0, 0, 0.05);
    height: 68rpx;
    width: 1px;
}
.hwx .ak1 .b_0 .abe {
    display: flex;
    overflow: hidden;
    position: relative;
    width: 100%;
}
.hwx .ak1 .b_0 .abe .fs {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 180rpx;
    margin-right: 24rpx;
    overflow: hidden;
    position: relative;
    width: 180rpx;
}
.hwx .ak1 .b_0 .abe .fs .fj {
    display: block;
    height: 100%;
    width: 100%;
}
.hwx .ak1 .b_0 .abe .fs .agr {
    background-color: rgba(0, 0, 0, 0.4);
    bottom: 0;
    color: #fff;
    font-size: 24rpx;
    height: 40rpx;
    line-height: 40rpx;
    position: absolute;
    text-align: center;
    width: 100%;
}
.hwx .ak1 .b_0 .abe .a3d {
    flex-grow: 1;
    overflow: hidden;
}
.hwx .ak1 .b_0 .abe .a3d .d0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    line-height: 38rpx;
    margin-bottom: 14rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.hwx .ak1 .b_0 .abe .a3d .ai0 {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-bottom: 12rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hwx .ak1 .b_0 .abe .a3d .hnh {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    width: 100%;
}
.hwx .ak1 .b_0 .abe .a3d .hnh .u {
    align-items: center;
    display: flex;
    font-size: 26rpx;
}
.hwx .ak1 .b_0 .abe .a3d .hnh .u .hw0 {
    color: #ff6722;
    font-weight: 700;
    margin-right: 12rpx;
}
.hwx .ak1 .b_0 .abe .a3d .hnh .u .frz {
    color: #9c9c9c;
    text-decoration: line-through;
}
</style>
