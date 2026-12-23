<template>
    <view>
        <v>
            <v class="agc">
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
                    <v :class="'z_ ' + (!isSetted ? 'q_' : '')">
                        <v class="dpe">
                            <v class="_a">{{ goodsInfo.goodsName }}</v>
                            <v class="_i" v-if="goodsInfo.goodsDesc && !isSetted">{{ goodsInfo.goodsDesc }}</v>
                            <v class="dn3" v-if="!isSetted && (goodsInfo.limitBuy || goodsInfo.minBuy || (goodsInfo.labels && goodsInfo.labels.length))">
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
                        </v>
                        <v class="dpe">
                            <v class="ag_">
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
                                <v @tap.native="handleGoToSetting" class="agb" v-if="!onlyDisplay && !isSetted">去设置</v>
                            </v>
                            <block v-if="isSetted">
                                <v class="dpf" v-if="stepPriceStr">
                                    阶梯价
                                    <text>(¥)</text>
                                    {{ stepPriceStr }}
                                </v>
                                <v class="dpg" v-if="!onlyDisplay">
                                    <v @tap.native="handleCancelSetting" class="dph">删除</v>
                                    <v @tap.native="handleGoToSetting" class="rl">修改</v>
                                </v>
                            </block>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import __wtu_imp_g from '../../../e/bz/d';
import a from '../../../e/bv/e';
var e = require('../../../c');
require('../../../n/bh/a');
var i = (i) => {
    if (i && i.goodsStepPriceItemList && i.goodsStepPriceItemList.length) {
        var { minPrice: t, maxPrice: r } = i.goodsStepPriceItemList.reduce(
            (e, i) => {
                var { minPrice: t, maxPrice: r } = e;
                var { price: a } = i;
                return {
                    minPrice: Math.min(a, t || a),
                    maxPrice: Math.max(a, r)
                };
            },
            {
                minPrice: 0,
                maxPrice: 0
            }
        );
        return (t === r ? e.N.price(t, 100) : e.N.price(t, 100) + '-' + e.N.price(r, 100)) + '（共' + i.goodsStepPriceItemList.length + '个）';
    }
};
(0, e.p)({
    p: {
        goodsInfo: [
            3,
            {},
            function (e) {
                this.formatData(e);
            }
        ],
        isSetted: [2, false],
        onlyDisplay: [2, false]
    },
    d: {
        defaultImg: (0, e.ed)()
    },
    lifetimes: {},
    m: {
        formatData(t) {
            var r;
            var { priceInterval: a, marketPriceYuan: n, skuStrList: s, skuList: c, goodsStepPrice: o } = t;
            if (1 === c.length) {
                r = c[0].priceInYuan;
            } else {
                var m = e.N.price(a[0], 1);
                var u = e.N.price(a[1], 1);
                r = a[0] === a[1] ? m : m + '-' + u;
            }
            var g = s && s.length > 0 ? '' : (0, e.k)(t, 'skuList[0].specList[0].name') || '';
            this.s({
                fmtPrice: r,
                marketPriceYuan: n,
                selectSkuName: g,
                stepPriceStr: i(o)
            });
        },
        handleGoToSetting() {
            this.t('goToSetting', {
                unique: this.goodsInfo.unique
            });
        },
        handleCancelSetting() {
            this.t('cancelSetting', {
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
    margin-right: 16rpx;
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
.agc .r5 .z_ {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    overflow: hidden;
}
.agc .r5 .z_.q_ {
    justify-content: space-between;
}
.agc .r5 .z_ .dpe {
    overflow: hidden;
    width: 100%;
}
.agc .r5 .z_ .dpe ._a {
    font-size: 30rpx;
    line-height: 40rpx;
}
.agc .r5 .z_ .dpe ._a,
.agc .r5 .z_ .dpe ._i {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}
.agc .r5 .z_ .dpe ._i {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 8rpx;
}
.agc .r5 .z_ .dpe .dn3 {
    align-items: center;
    color: #333;
    display: flex;
    flex-wrap: wrap;
    font-size: 0;
    margin-top: 16rpx;
    overflow: hidden;
    width: 100%;
}
.agc .r5 .z_ .dpe .dn3 .aba {
    background: rgba(7, 193, 96, 0.1);
    color: var(--theme-color-green, #07c160);
    margin: 0 6rpx 8rpx 0;
    padding: 0 4rpx;
}
.agc .r5 .z_ .dpe .dn3 .aba,
.agc .r5 .z_ .dpe .dn3 .dn4 {
    border-radius: 4rpx;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    max-width: 100%;
}
.agc .r5 .z_ .dpe .dn3 .dn4 {
    background: rgba(88, 89, 91, 0.08);
    color: #9c9c9c;
    margin: 0 8rpx 8rpx 0;
    padding: 0 6rpx;
}
.agc .r5 .z_ .dpe .dn3 .ag6 {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.agc .r5 .z_ .dpe .dn3 .ag6 .dn5 {
    color: #9c9c9c;
}
.agc .r5 .z_ .dpe .dn3 .ag6 ._t,
.agc .r5 .z_ .dpe .dn3 .ag6 .dn5 {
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
.agc .r5 .z_ .dpe .dn3 .ag6 ._t {
    color: #58595b;
}
.agc .r5 .z_ .dpe .ag_ {
    align-items: baseline;
    display: flex;
    justify-content: space-between;
    margin-top: 16rpx;
    width: 100%;
}
.agc .r5 .z_ .dpe .ag_ .aha {
    align-items: center;
    display: flex;
    flex-grow: 1;
    flex-wrap: wrap;
    overflow: hidden;
}
.agc .r5 .z_ .dpe .ag_ .aha .ep {
    color: #ff6722;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 38rpx;
    padding-left: 24rpx;
    position: relative;
    word-break: break-all;
}
.agc .r5 .z_ .dpe .ag_ .aha .ep text {
    font-size: 24rpx;
    left: 0;
    line-height: 1;
    position: absolute;
    top: 10rpx;
}
.agc .r5 .z_ .dpe .ag_ .aha ._z {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-left: 8rpx;
    text-decoration: line-through;
}
.agc .r5 .z_ .dpe .ag_ .aha ._v {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    word-break: break-all;
}
.agc .r5 .z_ .dpe .ag_ .agb {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    flex-shrink: 0;
    font-size: 28rpx;
    height: 52rpx;
    justify-content: center;
    margin-left: 32rpx;
    width: 108rpx;
}
.agc .r5 .z_ .dpe .dpf {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.agc .r5 .z_ .dpe .dpf text {
    font-size: 24rpx;
}
.agc .r5 .z_ .dpe .dpg {
    align-items: center;
    display: flex;
    justify-content: flex-end;
    margin-top: 24rpx;
}
.agc .r5 .z_ .dpe .dpg .dph,
.agc .r5 .z_ .dpe .dpg .rl {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 28rpx;
    height: 52rpx;
    justify-content: center;
    width: 108rpx;
}
.agc .r5 .z_ .dpe .dpg .dph {
    border: 1px solid rgba(0, 0, 0, 0.16);
    color: #151516;
    margin-right: 24rpx;
}
.agc .r5 .z_ .dpe .dpg .rl {
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
}
</style>
