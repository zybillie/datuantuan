<template>
    <view>
        <v>
            <v :class="'agc ' + (goodsInfo.hadEndGoodsSpike && goodsInfo.goodsActivityType === 1 ? 'dn6' : '')">
                <v class="r5">
                    <v class="sk">
                        <j>
                            <g lazyLoad externalClass="un" resizeWidth="160" :src="goodsInfo.galleryUrl[0].url || defaultImg"></g>
                        </j>
                        <v :class="'agr ' + (goodsInfo.quantity <= 20 ? 'dnw' : '')">
                            <text v-if="goodsInfo.quantityType === 1">库存不限</text>
                            <text v-else-if="goodsInfo.quantity > 1000000 && goodsInfo.quantityType === 0">剩100w+件</text>
                            <text v-else>
                                {{ goodsInfo.quantity <= 20 ? '仅剩' : '剩' }}
                                <text class="agp">{{ goodsInfo.quantity }}</text>
                                件
                            </text>
                        </v>
                    </v>
                    <v class="age">
                        <v class="dnx" v-if="goodsInfo.goodsActivityType === 1 && !goodsInfo.hadEndGoodsSpike">
                            <v :class="goodsInfo.hadEndGoodsSpike ? 'dnz' : 'dny'"></v>
                            <v class="kd" v-if="!goodsInfo.hadEndGoodsSpike">
                                <q
                                    :afterText="goodsInfo.noStartGoodsSpike ? '后开始' : '后结束'"
                                    @activityStart="agM"
                                    @activityStop="agM"
                                    :endTime="goodsInfo.spikeEndTime"
                                    :notStart="goodsInfo.noStartGoodsSpike && !goodsInfo.goodsSpikeGoing"
                                    :startTime="goodsInfo.spikeStartTime"
                                ></q>
                            </v>
                            <v class="dn0" v-else>已结束</v>
                        </v>
                        <v class="z_">
                            <v class="z-">
                                <v class="dn1">
                                    <v class="_a">{{ goodsInfo.goodsName }}</v>
                                    <v class="_i" v-if="goodsInfo.goodsDesc">{{ goodsInfo.goodsDesc }}</v>
                                </v>
                            </v>
                            <v class="dn2">
                                <v class="dn3" v-if="goodsInfo.limitBuy || goodsInfo.minBuy || (goodsInfo.labels && goodsInfo.labels.length)">
                                    <v class="ag6" v-if="goodsInfo.limitBuy || goodsInfo.minBuy">
                                        <v class="ag7">
                                            <v :class="goodsInfo.hadEndGoodsSpike ? 'dn5' : '_t'">
                                                <block v-if="goodsInfo.limitBuy">限购{{ goodsInfo.limitBuy }}件</block>
                                                <block v-else-if="goodsInfo.minBuy">必须购买</block>
                                            </v>
                                        </v>
                                    </v>
                                    <v
                                        :class="goodsInfo.hadEndGoodsSpike ? 'dn4' : 'aba'"
                                        v-if="goodsInfo.labels && goodsInfo.labels.length"
                                        v-for="(item, index) in goodsInfo.labels"
                                        :key="index"
                                    >
                                        {{ item }}
                                    </v>
                                </v>
                                <v class="ag_" v-else>
                                    <v class="aha">
                                        <v class="ep">
                                            <text>￥</text>
                                            {{ fmtPrice }}
                                        </v>
                                        <v class="_z" v-if="marketPriceYuan">￥{{ marketPriceYuan }}</v>
                                        <v class="_v" v-if="!goodsInfo.skuStrList.length || goodsInfo.skuStrList.length === 0">
                                            <v class="goods-spec-text" v-if="selectSkuName">/{{ selectSkuName }}</v>
                                        </v>
                                    </v>
                                </v>
                                <v class="ag8" v-if="goodsInfo.totalSoldQuantity">
                                    <v class="ag9">已团{{ goodsInfo.totalSoldQuantity }}</v>
                                </v>
                            </v>
                            <v class="ag_" v-if="goodsInfo.limitBuy || goodsInfo.minBuy || (goodsInfo.labels && goodsInfo.labels.length)">
                                <v class="aha">
                                    <v class="ep">
                                        <text>￥</text>
                                        {{ fmtPrice }}
                                    </v>
                                    <v class="_z" v-if="marketPriceYuan">￥{{ marketPriceYuan }}</v>
                                    <v class="_v" v-if="!goodsInfo.skuStrList.length || goodsInfo.skuStrList.length === 0">
                                        <v class="goods-spec-text" v-if="selectSkuName">/{{ selectSkuName }}</v>
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v class="dn7" v-if="goodsInfo.skuStrList && goodsInfo.skuStrList.length > 0" v-for="(item, index) in goodsInfo.skuStrList" :key="index">{{ item }}</v>
                        <slot></slot>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import g from '../../../e/bz/d';
import q from '../../../e/eg/b';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../c');
require('../../../n/bh/a');
(0, e.p)({
    p: {
        goodsInfo: [
            3,
            {},
            function (e) {
                this.formatData(e);
            }
        ]
    },
    d: {
        defaultImg: (0, e.ed)()
    },
    lifetimes: {},
    m: {
        formatData(t) {
            var a;
            var { priceInterval: i, marketPriceYuan: r, skuStrList: s, skuList: u } = t;
            if (1 === u.length) {
                a = u[0].priceInYuan;
            } else {
                var n = e.N.price(i[0], 1);
                var c = e.N.price(i[1], 1);
                a = i[0] === i[1] ? n : n + '-' + c;
            }
            var m = s && s.length > 0 ? '' : (0, e.k)(t, 'skuList[0].specList[0].name') || '';
            this.s({
                fmtPrice: a,
                marketPriceYuan: r,
                selectSkuName: m
            });
        },
        agM() {
            this.t('spikeStatusChange', {
                unique: this.goodsInfo.unique
            });
        }
    }
});
</script>
<style>
.agc:first-child {
    margin-top: 0;
}
.agc .r5 {
    display: flex;
}
.agc .r5 .sk {
    border-radius: 7rpx;
    flex-shrink: 0;
    height: 184rpx;
    margin-right: 24rpx;
    overflow: hidden;
    position: relative;
    width: 184rpx;
}
.agc .r5 .sk .un {
    display: block;
    height: 184rpx;
    width: 184rpx;
}
.agc .r5 .sk .agr {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.5);
    bottom: 0;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 40rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    width: 100%;
}
.agc .r5 .sk .agr.dnw {
    background-color: rgba(255, 103, 34, 0.7);
}
.agc .r5 .sk .agr .agp {
    margin: 0 2rpx;
}
.agc .r5 .age {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    overflow: hidden;
    position: relative;
}
.agc .r5 .age .z_ {
    min-height: 44rpx;
}
.agc .r5 .age .dnx {
    align-items: center;
    display: flex;
    height: 32rpx;
    justify-content: flex-start;
    margin-bottom: 12rpx;
}
.agc .r5 .age .dnx .dny {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5af7.png.slim.png');
}
.agc .r5 .age .dnx .dny,
.agc .r5 .age .dnx .dnz {
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 64rpx;
}
.agc .r5 .age .dnx .dnz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d52e.png.slim.png');
}
.agc .r5 .age .dnx .kd {
    align-items: center;
    display: flex;
    flex-direction: row;
    flex-grow: 1;
    flex-shrink: 0;
    flex-wrap: wrap;
    justify-content: space-between;
    margin-left: 8rpx;
}
.agc .r5 .age .dnx .dn0 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-left: 8rpx;
}
.agc .r5 .z- {
    display: flex;
    justify-content: space-between;
    position: relative;
}
.agc .r5 .z-,
.agc .r5 .z- .dn1 {
    overflow: hidden;
    width: 100%;
}
.agc .r5 .z- .dn1 ._a {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    font-size: 30rpx;
    line-height: 40rpx;
    word-break: break-all;
}
.agc .r5 .z- .dn1 ._a,
.agc .r5 .z- .dn1 ._i {
    margin-bottom: 8rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
}
.agc .r5 .z- .dn1 ._i {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    white-space: nowrap;
}
.agc .r5 .dn2 {
    align-items: flex-start;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
}
.agc .r5 .dn2 .ag8 {
    align-items: center;
    display: flex;
    flex: 0 0 auto;
}
.agc .r5 .dn2 .ag9 {
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    font-weight: 500;
    height: 32rpx;
    margin-bottom: 16rpx;
    margin-top: -2rpx;
}
.agc .r5 .dn2 .ag7 {
    margin-right: 4rpx;
}
.agc .r5 .dn3 {
    align-items: center;
    color: #333;
    display: flex;
    flex: 1 1 auto;
    flex-wrap: wrap;
    font-size: 0;
    margin-bottom: 5rpx;
    overflow: hidden;
    width: 100%;
}
.agc .r5 .dn3 .aba {
    background: rgba(7, 193, 96, 0.1);
    color: var(--theme-color-green, #07c160);
    margin: 0 6rpx 8rpx 0;
    padding: 0 4rpx;
}
.agc .r5 .dn3 .aba,
.agc .r5 .dn3 .dn4 {
    border-radius: 4rpx;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    max-width: 100%;
}
.agc .r5 .dn3 .dn4 {
    background: rgba(88, 89, 91, 0.08);
    color: #9c9c9c;
    margin: 0 8rpx 8rpx 0;
    padding: 0 6rpx;
}
.agc .r5 .dn3 .ag6 {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.agc .r5 .dn3 .ag6 .dn5 {
    color: #9c9c9c;
}
.agc .r5 .dn3 .ag6 ._t,
.agc .r5 .dn3 .ag6 .dn5 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    display: flex;
    font-size: 24rpx;
    height: 32rpx;
    justify-content: center;
    margin-bottom: 8rpx;
    margin-right: 4rpx;
    padding: 0 4rpx;
}
.agc .r5 .dn3 .ag6 ._t {
    color: #58595b;
}
.agc .r5 .ag_ {
    align-items: stretch;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    width: 100%;
}
.agc .r5 .ag_ .aha {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    overflow: hidden;
}
.agc .r5 .ag_ .aha .ep {
    color: #ff6722;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 38rpx;
    padding-left: 24rpx;
    position: relative;
    word-break: break-all;
}
.agc .r5 .ag_ .aha .ep text {
    font-size: 24rpx;
    left: 0;
    line-height: 1;
    position: absolute;
    top: 10rpx;
}
.agc .r5 .ag_ .aha ._z {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-left: 8rpx;
    text-decoration: line-through;
}
.agc .r5 .ag_ .aha ._v {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    word-break: break-all;
}
.agc.dn6 .r5 .age .ep,
.agc.dn6 .r5 .age text,
.agc.dn6 .r5 .age v,
.agc.dn6 .r5 .age view {
    border-color: #9c9c9c;
    color: #9c9c9c;
}
.dn7 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    word-break: break-all;
}
</style>
