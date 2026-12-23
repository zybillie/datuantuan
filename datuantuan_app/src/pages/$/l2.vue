<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="timeCount" v-if="false">
            <v :class="'dp ' + (true ? 'bok' : '')" v-if="displayEndTimeInfo.endTime">
                (
                <a src="wx/11f8" vClass="bol"></a>
                <block v-if="displayEndTimeInfo.endTimeDay">仅剩{{ displayEndTimeInfo.endTimeDay }}天</block>
                <q :endTime="displayEndTimeInfo.endTime" secAccuracy="1" timeWrapStyle="bhf" v-else></q>
                )
            </v>
        </block>
        <v class="bn6" v-if="skuGoodsList.length">
            <v :class="'a61 ' + (relativesSkuGoodsList.length ? 'bn7' : '')">
                <v class="bn8" v-if="relativesSkuGoodsList.length">
                    <v class="bn9">
                        <v class="dl">寄给</v>
                        <v :class="'j2 ' + (addrName ? '' : 'bn_')">{{ addrName || '' }}</v>
                        <v class="dl">的商品</v>
                    </v>
                </v>
                <dp
                    @onCountChange="handleCountBlur($event, { listName: 'skuGoodsList' })"
                    @onDecrease="handleCountDecrease($event, { listName: 'skuGoodsList' })"
                    @onIncrease="handleCountIncrease($event, { listName: 'skuGoodsList' })"
                    data-list-name="skuGoodsList"
                    :displayType="displayType"
                    :givingGoods="orderingSkuGivingGoodsMap[item.skuId]"
                    :goods="item"
                    :goodsInfo="goodsMap[item.goodsId]"
                    :groupBuyParams="groupBuyParams"
                    :index="index"
                    :skuInfo="goodsMap[item.goodsId].skuMap[item.skuId]"
                    :subActivityType="subActivityType"
                    v-for="(item, index) in skuGoodsList"
                    :key="index"
                ></dp>
            </v>
            <v class="a61 bn7" v-if="relativesSkuGoodsList.length">
                <v class="bn8">
                    <v class="bn9">
                        <v class="dl">寄给</v>
                        <v class="j2">{{ relativesAddressInfo.name || '' }}</v>
                        <v class="dl">的商品</v>
                    </v>
                </v>
                <dp
                    @onCountChange="handleCountBlur($event, { listName: 'relativesSkuGoodsList' })"
                    @onDecrease="handleCountDecrease($event, { listName: 'relativesSkuGoodsList' })"
                    @onIncrease="handleCountIncrease($event, { listName: 'relativesSkuGoodsList' })"
                    data-list-name="relativesSkuGoodsList"
                    :displayType="displayType"
                    :givingGoods="orderingSkuGivingGoodsMap[item.skuId]"
                    :goods="item"
                    :goodsInfo="goodsMap[item.goodsId]"
                    :groupBuyParams="groupBuyParams"
                    :index="index"
                    :skuInfo="goodsMap[item.goodsId].skuMap[item.skuId]"
                    :subActivityType="subActivityType"
                    v-for="(item, index) in relativesSkuGoodsList"
                    :key="index"
                ></dp>
            </v>
            <v :class="'al2 ' + (expand || couponNum === 1 ? 'bn-' : '')" v-if="isZeroSignUpActivity || useOrderAmountVO">
                <v class="boa">
                    <text>商品总价</text>
                    <text>¥{{ orderAmountVO.goodsAmount || 0 }}</text>
                </v>
                <block v-if="displayPromotionList.length > 1">
                    <v @tap.native="l2" class="boh">
                        <text class="boi">优惠</text>
                        <v class="boj">
                            <text class="dd">
                                已选最佳优惠
                                <text style="margin-left: 8rpx; font-weight: bold">-¥{{ orderAmountVO.couponPriceYuan }}</text>
                            </text>
                            <!-- parse <template is="timeCount" :data="{item:displayEndTimeInfo}" v-if="(!expand)"></template> -->
                            <block name="timeCount" v-if="!expand">
                                <v :class="'dp ' + (small ? 'bok' : '')" v-if="displayEndTimeInfo.endTime">
                                    (
                                    <a src="wx/11f8" vClass="bol"></a>
                                    <block v-if="displayEndTimeInfo.endTimeDay">仅剩{{ displayEndTimeInfo.endTimeDay }}天</block>
                                    <q :endTime="displayEndTimeInfo.endTime" secAccuracy="1" timeWrapStyle="bhf" v-else></q>
                                    )
                                </v>
                            </block>
                            <a src="wx/6348" vClass="d" v-if="expand"></a>
                            <a src="wx/e747" vClass="d" v-else></a>
                        </v>
                    </v>
                    <v class="a7y" v-if="expand">
                        <v class="boa bof" key="index" v-for="(item, index) in displayPromotionList" :key="index">
                            <v class="bog">
                                <v class="bob">
                                    <a mode="aspectFit" :src="item.icon" vClass="boc"></a>
                                    <text>{{ item.displayName }}</text>
                                </v>
                                <!-- parse <template is="timeCount" :data="{item:item,small:true}"></template> -->
                                <block name="timeCount" v-if="false">
                                    <v :class="'dp ' + (true ? 'bok' : '')" v-if="displayEndTimeInfo.endTime">
                                        (
                                        <a src="wx/11f8" vClass="bol"></a>
                                        <block v-if="displayEndTimeInfo.endTimeDay">仅剩{{ displayEndTimeInfo.endTimeDay }}天</block>
                                        <q :endTime="displayEndTimeInfo.endTime" secAccuracy="1" timeWrapStyle="bhf" v-else></q>
                                        )
                                    </v>
                                </block>
                            </v>

                            <text>-¥{{ item.discountYuan }}</text>
                        </v>
                    </v>
                </block>
                <v class="boh" v-else-if="displayPromotionList.length === 1">
                    <text class="boi">优惠</text>
                    <v class="boj">
                        <a mode="aspectFit" :src="displayPromotionList[0].icon" vClass="gp"></a>
                        <v class="dd">
                            <text>{{ displayPromotionList[0].displayName }}</text>
                            <!-- parse <template is="timeCount" :data="item:displayPromotionList[0]"></template> -->
                            <block name="timeCount" v-if="false">
                                <v :class="'dp ' + (true ? 'bok' : '')" v-if="displayEndTimeInfo.endTime">
                                    (
                                    <a src="wx/11f8" vClass="bol"></a>
                                    <block v-if="displayEndTimeInfo.endTimeDay">仅剩{{ displayEndTimeInfo.endTimeDay }}天</block>
                                    <q :endTime="displayEndTimeInfo.endTime" secAccuracy="1" timeWrapStyle="bhf" v-else></q>
                                    )
                                </v>
                            </block>
                            <text style="margin-left: 8rpx">-¥{{ orderAmountVO.couponPriceYuan }}</text>
                        </v>
                    </v>
                </v>
                <v class="boa" v-if="orderAmountVO.shippingAmount > 0">
                    <v class="bod">
                        <text class="boe">运费</text>
                        <text class="m2" v-if="shipAmountDesc">({{ shipAmountDesc }})</text>
                    </v>
                    <text>¥{{ orderAmountVO.shippingAmountYuan }}</text>
                </v>
                <v class="boa" v-else-if="acgExpressInfo.acgExpressType === 3">
                    <v class="bod">
                        <text class="boe">运费</text>
                    </v>
                    <text class="an6">后续补邮，运费金额请与团长自行协商</text>
                </v>
                <v class="boa" v-if="orderAmountVO.servicePrice > 0">
                    <text class="bod">同城配送运费</text>
                    <text>¥{{ orderAmountVO.servicePriceYuan }}</text>
                </v>
                <v class="vz">
                    <text class="ka">共{{ numberSum }}件</text>
                    <text class="dl">{{ subActivityType === 9 ? '应付' : '实际支付' }}</text>
                    <text class="g5">¥{{ orderAmountVO.orderAmount || 0 }}</text>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import dp from './l1';
import q from '../../e/eg/b';
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        skuGoodsList: [4, []],
        goodsMap: [3, {}],
        displayType: [1],
        useOrderAmountVO: [2, true],
        mallCouponText: [0, ''],
        couponInfoText: [0, ''],
        vipInfoText: [0, ''],
        multiDiscountText: [0, ''],
        numberSum: [1],
        orderAmountVO: [3, {}],
        shipAmountDesc: [0, ''],
        orderingSkuGivingGoodsMap: [3, {}],
        subActivityType: [1, e.S.NORMAL],
        groupBuyParams: [3],
        relativesSkuGoodsList: [4, []],
        addrName: [0, ''],
        relativesAddressInfo: [3, {}],
        isZeroSignUpActivity: [2, false],
        acgExpressInfo: [3, {}],
        displayPromotionList: [
            4,
            [],
            function (e) {
                if (null == e ? void 0 : e.length) {
                    var i = 0;
                    var n = {
                        endTime: 0,
                        endTimeDay: 0
                    };
                    e.forEach((e) => {
                        var { endTimeDay: t, endTime: s } = e;
                        if (s && (!i || s < i)) {
                            i = s;
                            n = {
                                endTime: s,
                                endTimeDay: t
                            };
                        }
                    });
                    this.s({
                        displayEndTimeInfo: n
                    });
                }
            }
        ]
    },
    d: {
        expand: false,
        couponNum: 0
    },
    m: {
        handleCountDecrease(i) {
            var { index: n, listName: t } = (0, e.g)(i);
            this.t('countDecrease', {
                index: n,
                listName: t
            });
        },
        handleCountIncrease(i) {
            var { index: n, listName: t } = (0, e.g)(i);
            this.t('countIncrease', {
                index: n,
                listName: t
            });
        },
        handleCountBlur(i) {
            var { value: n, index: t, listName: s } = (0, e.g)(i);
            this.t('countBlur', {
                value: n,
                index: t,
                listName: s
            });
        },
        l2() {
            this.s({
                expand: !this.expand
            });
        }
    }
});
</script>
<style>
.bn6 {
    background-color: #fff;
    margin-bottom: 16rpx;
    overflow: hidden;
    width: 100%;
}
.bn6 .a61:nth-child(2) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.bn6 .a61.bn7 {
    padding: 32rpx 0 12rpx;
}
.bn6 .bn8 {
    display: flex;
    padding: 0 32rpx;
    width: 100%;
}
.bn6 .bn8 .bn9 {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    height: 52rpx;
    line-height: 52rpx;
    padding: 0 16rpx;
}
.bn6 .bn8 .bn9 .dl {
    flex-shrink: 0;
}
.bn6 .bn8 .bn9 .j2 {
    font-weight: 700;
    margin: 0 12rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bn6 .bn8 .bn9 .j2.bn_ {
    width: 2em;
}
.bn6 .al2 {
    padding: 32rpx 0 0;
    position: relative;
}
.bn6 .al2::before {
    background-color: #f4f4f4;
    content: '';
    height: 1rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 750rpx;
}
.bn6 .al2.bn- .boa .bob .boc {
    height: 28rpx;
    width: 28rpx;
}
.bn6 .al2.bn- .boa .bob text {
    color: #151516;
    font-size: 24rpx;
    margin-left: 10rpx;
}
.bn6 .al2.bn- .vz {
    margin-top: 34rpx;
}
.bn6 .al2 .boa {
    color: #151516;
    display: flex;
    font-family: ktt-number;
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    justify-content: space-between;
    line-height: calc(28rpx * var(--ktt-font-scale, 1));
    margin-bottom: 24rpx;
    padding: 0 32rpx;
}
.bn6 .al2 .boa .bod {
    display: flex;
    max-width: 520rpx;
}
.bn6 .al2 .boa .bod .boe {
    flex-shrink: 0;
}
.bn6 .al2 .boa .bod .m2 {
    color: #9c9c9c;
    padding-left: 8rpx;
    word-break: break-all;
}
.bn6 .al2 .boa .an6 {
    color: #ff6722;
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
}
.bn6 .al2 .boa.bof {
    margin-bottom: 24rpx;
}
.bn6 .al2 .boa.bof text {
    color: #ff6722;
}
.bn6 .al2 .boa .bob,
.bn6 .al2 .boa .bog {
    align-items: center;
    display: flex;
}
.bn6 .al2 .boa .bob .boc {
    display: block;
    height: 32rpx;
    width: 36rpx;
}
.bn6 .al2 .boa .bob text {
    color: #151516;
    margin-left: 10rpx;
}
.bn6 .al2 .vz {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    justify-content: flex-end;
    line-height: 1;
    padding: 0 32rpx 34rpx 0;
}
.bn6 .al2 .vz .ka {
    color: #58595b;
    margin-right: 8rpx;
}
.bn6 .al2 .vz .g5 {
    color: #ff6722;
    font-family: ktt-number;
    font-size: calc(32rpx * var(--ktt-font-scale, 1));
    font-weight: 700;
}
.boh {
    display: flex;
    justify-content: space-between;
    margin-bottom: 26rpx;
    padding: 0 32rpx;
}
.boh .boi {
    color: #151516;
    font-size: 28rpx;
}
.boh .boj,
.boh .boj .dd {
    align-items: center;
    display: flex;
}
.boh .boj .dd {
    color: #ff6722;
    font-size: 28rpx;
    font-weight: 700;
}
.boh .boj .d {
    height: 28rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.boh .boj .gp {
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.a7y {
    margin-bottom: 32rpx;
}
.dp {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    margin-left: 8rpx;
}
.dp.bok {
    font-size: 24rpx;
}
.dp.bok .bol {
    height: 28rpx;
    width: 28rpx;
}
.dp.bok .bhf {
    font-size: 24rpx;
    min-width: 136rpx;
}
.dp .bol {
    height: 32rpx;
    width: 32rpx;
}
.dp .bhf {
    font-size: 28rpx;
    min-width: 156rpx;
}
@import '@/pages/$/l2.css';
</style>
