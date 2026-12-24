<template>
    <view>
        <v @tap.native="handleClick" class="abe">
            <j externalClass="fj">
                <g lazyLoad externalClass="fj" mode="aspectFill" resizeMaxWidth="336" :src="goodsItem.imgUrl"></g>
            </j>
            <v class="a57">
                <v class="adg">
                    <v class="j2">{{ goodsItem.goodsName }}</v>
                    <v class="dl">{{ goodsItem.goodsDesc }}</v>
                </v>
                <v class="ct1">
                    <v class="ep">
                        <text>¥</text>
                        {{ goodsItem.fmtPrice }}
                    </v>
                    <v class="g8_" v-if="goodsItem.quantityType === 1">{{ isB ? '库存不限' : '剩100+件' }}</v>
                    <v class="g8_" v-else-if="goodsItemTools.getGoodsQuantity(isB, goodsItem) >= 100">剩{{ isB ? goodsItemTools.getGoodsQuantity(isB, goodsItem) : '100+' }}件</v>
                    <v class="g8_" v-else-if="showGoodsStock.canShow(isB, showGoodsStockType, goodsItem, false).text">
                        {{ showGoodsStock.canShow(isB, showGoodsStockType, goodsItem, false).text }}
                    </v>
                    <v class="g8_" v-else-if="goodsItemTools.getGoodsQuantity(isB, goodsItem)">剩{{ goodsItemTools.getGoodsQuantity(isB, goodsItem) }}件</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../e/bz/d';
import j from '../../../e/b6/b';
import a from '../../../e/bv/e';
var e = require('../../../c');
var t = require('../../$/fq');
(0, e.p)({
    p: {
        isB: [2, false],
        goodsItem: [3, {}],
        showGoodsStockType: [1, t.S.LIMIT_20_SHOW]
    },
    d: {},
    lifetimes: {
        attached() {}
    },
    m: {
        handleClick() {
            this.t('handleClick', {
                goodsInfo: this.goodsItem
            });
        }
    }
});
</script>
<style>
.abe {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
}
.abe .fj {
    border-radius: 8rpx;
    height: 188rpx;
    width: 188rpx;
}
.abe .a57 {
    display: flex;
    flex-direction: column;
    height: 188rpx;
    justify-content: space-between;
    width: 482rpx;
}
.abe .a57 .j2 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 40rpx;
    white-space: normal;
    word-break: break-all;
}
.abe .a57 .dl,
.abe .a57 .j2 {
    overflow: hidden;
    text-overflow: ellipsis;
    width: 482rpx;
}
.abe .a57 .dl {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 12rpx;
    white-space: nowrap;
}
.abe .a57 .ct1 {
    align-items: center;
    display: flex;
}
.abe .a57 .ct1 .ep {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 1;
}
.abe .a57 .ct1 .ep text {
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.abe .a57 .ct1 .g8_ {
    align-items: center;
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 4rpx;
    color: #ff6722;
    display: flex;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 1;
    margin-left: 8rpx;
    padding: 0 8rpx;
}
</style>
