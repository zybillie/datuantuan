<template>
    <view>
        <v class="agc">
            <v class="agd" v-if="isLive && showLiveBg"></v>
            <v @tap.native="ps" class="r5 goods-card-live">
                <v class="sk" :data-value="goodsInfo.originIndex">
                    <j>
                        <a lazyLoad mode="aspectFill" resizeWidth="200" :src="goodsInfo.imgUrl" vClass="un"></a>
                    </j>
                    <v :class="'agg ' + ((isHorizonTab ? goodsInfo.originIndex + 1 : goodsInfo.globalIdx) > 100 ? 'agh' : '')" v-if="showIndex">
                        {{ isHorizonTab ? goodsInfo.originIndex + 1 : goodsInfo.globalIdx }}
                    </v>
                    <v class="z9" v-if="isLive">
                        <a mode="widthFix" :src="imgUtil.getCDNImgURL('wx/3707.gif')" vClass="av"></a>
                        <text>讲解中</text>
                    </v>
                </v>
                <v class="age">
                    <v class="z_">
                        <v class="jn" v-if="goodsInfo.goodsActivityType === 1">
                            <v :class="'agj ' + (goodsInfo.hadEndGoodsSpike ? 'agk' : '')"></v>
                            <v class="agi" v-if="!goodsInfo.hadEndGoodsSpike">
                                <q
                                    :afterText="goodsInfo.noStartGoodsSpike ? '后开始' : '后结束'"
                                    @activityStart="pz"
                                    @activityStop="pA"
                                    :endTime="goodsInfo.spikeEndTime"
                                    :notStart="goodsInfo.noStartGoodsSpike && !goodsInfo.goodsSpikeGoing"
                                    :startTime="goodsInfo.spikeStartTime"
                                ></q>
                            </v>
                            <v class="agi ko" v-else>已结束</v>
                        </v>
                        <v :class="'_a ' + (goodsInfo.hadEndGoodsSpike ? 'agl' : '')">{{ goodsInfo.goodsName }}</v>
                        <v class="agm">
                            <v class="agn">
                                <v
                                    :class="'agr __' + (showGoodsStock.showQuantityStress(goodsInfo, isB) && 'stress')"
                                    v-if="showGoodsStock.canShow(isB, showGoodsStockType, goodsInfo, authGoodsStock).status"
                                >
                                    <text v-if="goodsInfo.quantityType === 1">库存不限</text>
                                    <text v-else-if="goodsItemTools.getGoodsQuantity(isB, goodsInfo) >= 100">
                                        剩{{ isB ? goodsItemTools.getGoodsQuantity(isB, goodsInfo) : '100+' }}件
                                    </text>
                                    <v class="agu" v-else-if="showGoodsStock.canShow(isB, showGoodsStockType, goodsInfo, authGoodsStock).text">
                                        <a :src="imgUtil.getCDNImgURL('wx/bec4')" vClass="agv"></a>
                                        {{ showGoodsStock.canShow(isB, showGoodsStockType, goodsInfo, authGoodsStock).text }}
                                    </v>
                                    <text v-else>
                                        {{ goodsItemTools.getGoodsQuantity(isB, goodsInfo) <= 20 ? '仅剩' : '剩' }}
                                        <text class="agp">{{ goodsItemTools.getGoodsQuantity(isB, goodsInfo) }}</text>
                                        件
                                    </text>
                                </v>
                                <v :class="'vy ddy ' + (goodsInfo.hadEndGoodsSpike ? 'agt' : '')" v-if="goodsInfo.limitBuy">
                                    限购{{ goodsInfo.limitBuy }}件
                                    <text v-if="goodsInfo.purchasedNum">,已购{{ goodsInfo.purchasedNum }}件</text>
                                </v>
                            </v>
                            <v :class="'agw ' + (goodsInfo.hadEndGoodsSpike ? 'agx' : '')" v-if="goodsItemTools.getGoodsSoldQuantity(isB, goodsInfo)">
                                已团{{ goodsItemTools.getGoodsSoldQuantity(isB, goodsInfo) }}
                            </v>
                        </v>
                    </v>
                    <v class="ag_" v-if="goodsInfo.goodsActivityType !== 1 || !goodsInfo.hadEndGoodsSpike">
                        <v class="agy">
                            <v class="ep" v-if="goodsInfo.skuNum <= 1 && goodsInfo.selectSkuName">
                                <text :class="'di ' + (goodsInfo.hadEndGoodsSpike ? 'ag0' : '')">￥</text>
                                <text :class="'ep ' + (goodsInfo.hadEndGoodsSpike ? 'ag2' : '')">{{ goodsInfo.fmtPrice }}</text>
                                /{{ goodsInfo.selectSkuName }}
                            </v>
                            <v class="ep agz" v-else>
                                <v class="ag1">
                                    <text :class="'di ' + (goodsInfo.hadEndGoodsSpike ? 'ag0' : '')">¥</text>
                                    <text :class="'ep ' + (goodsInfo.hadEndGoodsSpike ? 'ag2' : '')">{{ goodsInfo.fmtPrice }}</text>
                                </v>
                                <v class="ag3" v-if="isHelpCommander && goodsInfo.canPartHelpSell && goodsInfo.isHelpSellAct && goodsInfo.fmtCommissionPrice">
                                    <text class="ag4">{{ goodsInfo.fmtCommissionPrice }}</text>
                                </v>
                                <v class="_z" v-else-if="goodsInfo.fmtMarketPrice">¥{{ goodsInfo.fmtMarketPrice }}</v>
                            </v>
                        </v>
                        <v class="ahc">
                            <v class="ag-" v-if="isB">
                                <v @tap.native.stop.prevent="afl" class="btn">{{ isLive ? '结束讲解' : '立即讲解' }}</v>
                            </v>
                            <v class="aag" v-else>
                                <v
                                    @tap.native.stop.prevent="afm($event, { tagId: 'goods-buy-' + goodsInfo.goodsId })"
                                    :class="
                                        'aai ' +
                                        (goodsItemTools.getGoodsQuantity(isB, goodsInfo) <= 0 ||
                                        (goodsInfo.goodsActivityType === 1 && goodsInfo.noStartGoodsSpike) ||
                                        status === ActivityStatus.STOPPED ||
                                        status === ActivityStatus.DELETE
                                            ? 'ahb'
                                            : '')
                                    "
                                    :id="'goods-buy-' + goodsInfo.goodsId"
                                >
                                    跟团购买
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import q from '../../e/eg/b';
import a from '../../e/bv/e';
var o = require('../../c');
require('../../n/bh/a');
var t = require('./fq.js');
(0, o.p)({
    p: {
        goodsInfo: [3, {}],
        isB: [2, false],
        status: [1, o.M.DOING],
        showGoodsStockType: [1, t.S.LIMIT_20_SHOW],
        authGoodsStock: [2, false],
        isHelpCommander: [2, false],
        isHorizonTab: [2, false],
        showIndex: [2, false],
        liveIntroId: [
            1,
            -1,
            function (o) {
                var { goodsId: t } = this.goodsInfo || {};
                this.s({
                    isLive: o === t
                });
            }
        ],
        showLiveBg: [2, false]
    },
    d: {
        ActivityStatus: o.M,
        $gray: {
            quantityThreshold: 200
        }
    },
    m: {
        emptyFunction() {},
        pq() {
            var { status: t, goodsInfo: i } = this;
            var s = t === o.M.STOPPED;
            var e = t === o.M.DELETE;
            return !!((i && i.noStartGoodsSpike && 1 === i.goodsActivityType) || s || e);
        },
        decreaseCount() {
            if (!this.pq()) {
                var {
                    goodsInfo: { selectedSkuId: o, goodsId: t, collectionActivityNo: i }
                } = this;
                this.t('onDecrease', {
                    selectedSkuId: o,
                    goodsId: t,
                    collectionActivityNo: i
                });
            }
        },
        increaseCount() {
            if (!this.pq()) {
                var { goodsInfo: t } = this;
                var { noStartGoodsSpike: i, goodsSpikeGoing: s, goodsActivityType: e, selectedSkuId: d, goodsId: c, collectionActivityNo: n } = t;
                if (1 !== e || !i || s) {
                    this.t('onIncrease', {
                        selectedSkuId: d,
                        goodsId: c,
                        collectionActivityNo: n,
                        toOrder: true
                    });
                } else {
                    (0, o.h)({
                        title: '秒杀尚未开始',
                        icon: 'none'
                    });
                }
            }
        },
        handleCountChange(t) {
            var { value: i } = (0, o.g)(t);
            var {
                goodsInfo: { selectedSkuId: s, goodsId: e, collectionActivityNo: d }
            } = this;
            this.t('onCountChange', {
                value: i,
                selectedSkuId: s,
                goodsId: e,
                collectionActivityNo: d
            });
        },
        ps(t) {
            var { onlyBuy: i = false } = void 0 === t ? {} : t;
            var { goodsInfo: s } = this;
            var { noStartGoodsSpike: e, goodsSpikeGoing: d, goodsActivityType: c, goodsId: n, collectionActivityNo: a } = s;
            1 !== c || !e || d
                ? this.t('onShowDetail', {
                      id: n,
                      collectionActivityNo: a,
                      onlyBuy: i
                  })
                : (0, o.h)({
                      title: '秒杀尚未开始',
                      icon: 'none'
                  });
        },
        pz(o) {
            var { goodsId: t = '', collectionActivityNo: i } = this.goodsInfo || {};
            if (t) {
                this.t('spikeActivityStart', {
                    goodsId: t,
                    collectionActivityNo: i
                });
            }
        },
        pA(o) {
            var { goodsId: t = '', collectionActivityNo: i } = this.goodsInfo || {};
            if (t) {
                this.t('spikeActivityStop', {
                    goodsId: t,
                    collectionActivityNo: i
                });
            }
        },
        afl() {
            var {
                goodsInfo: { goodsId: o, collectionActivityNo: t },
                isLive: i
            } = this;
            this.t('onIntroGoods', {
                goodsId: o,
                collectionActivityNo: t,
                isStart: !i
            });
        },
        afm() {
            var {
                goodsInfo: { skuNum: o }
            } = this;
            o > 1
                ? this.ps({
                      onlyBuy: true
                  })
                : this.increaseCount();
        }
    }
});
</script>
<style>
.agc {
    position: relative;
}
.agc .agd {
    background: rgba(255, 103, 34, 0.08);
    border-radius: 16rpx;
    bottom: -16rpx;
    left: -16rpx;
    position: absolute;
    right: -16rpx;
    top: -16rpx;
}
.agc:first-child {
    margin-top: 0;
}
.agc .r5 {
    display: flex;
}
.agc .r5 .age {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
    position: relative;
}
.agc .r5 .sk {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 200rpx;
    margin-right: 20rpx;
    overflow: hidden;
    position: relative;
    width: 200rpx;
}
.agc .r5 .sk .un {
    height: 100%;
    width: 100%;
}
.agc .r5 .sk .agg {
    align-items: center;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 8rpx 0 8rpx 0;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 48rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    top: 0;
    width: 48rpx;
}
.agc .r5 .sk .agg.agh {
    padding: 0 6rpx;
    width: auto;
}
.agc .r5 .sk .z9 {
    align-items: center;
    background: rgba(255, 103, 34, 0.8);
    bottom: 0;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    right: 0;
}
.agc .r5 .sk .z9 .av {
    height: 20rpx;
    margin-right: 4rpx;
    width: 20rpx;
}
.agc .r5 .z_ .jn {
    align-items: center;
    display: flex;
    margin-bottom: 16rpx;
}
.agc .r5 .z_ .jn .agi {
    margin-left: 8rpx;
}
.agc .r5 .z_ .jn .agj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/57d0.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 64rpx;
}
.agc .r5 .z_ .jn .agj.agk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/028a.png.slim.png');
}
.agc .r5 .z_ .jn .ko {
    color: #9c9c9c;
    font-size: 26rpx;
    height: 26rpx;
    line-height: 26rpx;
}
.agc .r5 ._a {
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 36rpx;
    max-height: 36rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 470rpx;
    word-break: break-all;
}
.agc .r5 ._a.agl {
    color: #9c9c9c;
}
.agc .r5 .agm {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin: 16rpx 0 8rpx;
}
.agc .r5 .agm .agn {
    align-items: center;
    display: flex;
    justify-content: center;
}
.agc .r5 .agm .agn .agr,
.agc .r5 .agm .agn .vy {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    font-weight: 400;
    height: 32rpx;
    padding: 0 4rpx;
}
.agc .r5 .agm .agn .agr.agt,
.agc .r5 .agm .agn .vy.agt {
    color: #9c9c9c;
}
.agc .r5 .agm .agn .agr .agu,
.agc .r5 .agm .agn .vy .agu {
    align-items: center;
    color: #ff6722;
    display: flex;
}
.agc .r5 .agm .agn .agr .agu .agv,
.agc .r5 .agm .agn .vy .agu .agv {
    height: 28rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.agc .r5 .agm .agw {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
    line-height: 26rpx;
}
.agc .r5 .agm .agw.agx {
    color: #9c9c9c;
}
.agc .r5 .agy {
    align-items: baseline;
    display: flex;
    flex-wrap: wrap;
}
.agc .r5 .agy .ep {
    color: #9c9c9c;
    display: inline-block;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 1;
}
.agc .r5 .agy .ep.agz {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
}
.agc .r5 .agy .ep .di {
    color: #ff6722;
    font-size: 24rpx;
    font-weight: 700;
}
.agc .r5 .agy .ep .di.ag0 {
    color: #9c9c9c;
}
.agc .r5 .agy .ep .ag1 {
    display: inline-block;
    white-space: nowrap;
}
.agc .r5 .agy .ep .ep {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 36rpx;
    font-weight: 700;
}
.agc .r5 .agy .ep .ep.ag2 {
    color: #9c9c9c;
}
.agc .r5 .agy .ep .ag3 {
    line-height: 46rpx;
}
.agc .r5 .agy .ep .ag3 .ag4 {
    border: 1px solid #07c160;
    border-radius: 2px;
    color: #07c160;
    font-size: 22rpx;
    line-height: 30rpx;
    margin-left: 4rpx;
    padding: 0 8rpx;
    white-space: nowrap;
}
.agc .r5 .agy .ep ._z {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-left: 8rpx;
    text-decoration: line-through;
    white-space: nowrap;
}
.agc .r5 .ag_ {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    width: 100%;
}
.agc .r5 .ag_ .aag,
.agc .r5 .ag_ .ag- {
    display: flex;
    flex-grow: 1;
    justify-content: flex-end;
}
.agc .r5 .ag_ .btn {
    background: #07c160;
    line-height: 1;
    width: 144rpx;
}
.agc .r5 .aai,
.agc .r5 .ag_ .btn {
    align-items: center;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
}
.agc .r5 .aai {
    background: var(--theme-color-green, #07c160);
    width: 136rpx;
}
.agc .r5 .aai.ahb {
    background: rgba(7, 193, 96, 0.2);
}
.agc .r5 .ahc {
    align-items: center;
    color: #151516;
    display: flex;
    flex-grow: 1;
    font-size: 30rpx;
    height: 60rpx;
    justify-items: center;
    z-index: 0;
}
</style>
