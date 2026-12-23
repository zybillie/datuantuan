<template>
    <view>
        <v class="ax7">
            <v class="bso">
                <v @tap.native.stop.prevent="nl" class="dx">
                    <m :disabled="selectDisable" :select="selectStatus"></m>
                </v>
                <v @tap.native="showSkuSelector" :class="'r5 ' + (goodsInfo.isOver || isSoldOut ? 'ahd' : '') + ' ' + (orderingSkuGivingGoods.givingGoodsNumber ? 'bsx' : '')">
                    <v class="sk" :data-index="index">
                        <j externalClass="un" :maskClass="goodsInfo.isOver || isSoldOut ? 'bsg' : ''">
                            <g lazyLoad externalClass="sk" mode="aspectFill" resizeWidth="286" :src="skuInfo.thumbUrl || goodsInfo.imgUrl"></g>
                        </j>
                        <v class="agf" v-if="goodsInfo.isOver || isSoldOut || goodsInfo.isOffShelves">
                            {{ goodsInfo.isOffShelves || goodsInfo.isOver ? '已下架' : isSoldOut ? '已抢光' : '已售罄' }}
                        </v>
                        <v class="gzt" v-else>
                            <ck :goodsInfo="skuInfo" :showGoodsStockType="showGoodsStockType"></ck>
                        </v>
                    </v>
                    <v class="age">
                        <v class="agc">
                            <v class="_a">
                                <e useNew @onImpr="ahX" v-if="doImpr">{{ goodsInfo.goodsName }}</e>
                                <block v-else>{{ goodsInfo.goodsName }}</block>
                            </v>
                            <v class="ai0" v-if="skuInfo.selectSkuName || goodsInfo.goodsDesc">{{ skuInfo.selectSkuName || goodsInfo.goodsDesc }}</v>
                            <v class="gzu" v-if="skuInfo.isOnSpike && !goodsInfo.isOver">
                                <v class="left">秒杀</v>
                                <v class="right">
                                    <v class="gzv" v-if="skuInfo.isMoreThanTenHours">结束时间 {{ skuInfo.isMoreThanTenHours }}</v>
                                    <block v-else>
                                        <v class="gzv">距结束还剩</v>
                                        <q @activityStop="handleActivityStop" :endTime="goodsInfo.spikeEndTime" timeWrapStyle="bhf"></q>
                                    </block>
                                </v>
                            </v>
                            <v class="bss" v-if="goodsInfo.limitBuy || goodsInfo.minBuy || goodsInfo.startBuy">
                                <v class="_t" v-if="goodsInfo.limitBuy">限购{{ goodsInfo.limitBuy }}件</v>
                                <v class="_t" v-else-if="goodsInfo.minBuy">必须购买</v>
                                <v class="_t" v-else-if="goodsInfo.startBuy">{{ goodsInfo.startBuy }}件起购</v>
                            </v>
                        </v>
                        <v class="goods-content-bottom">
                            <v class="bst">
                                <v class="ep">
                                    <text class="bsu" v-if="goodsInfo.sourceType === 6">活动价</text>
                                    <text>¥</text>
                                    {{ skuInfo.priceYuan }}
                                    <text class="_z" v-if="goodsInfo.fmtMarketPrice">¥{{ goodsInfo.fmtMarketPrice }}</text>
                                </v>
                                <v @tap.native.stop.prevent="move" class="ahc" v-if="!(goodsInfo.isOver || isSoldOut || goodsInfo.isOffShelves)">
                                    <v class="gp aan" v-if="selectSkuInfo.count"></v>
                                    <input
                                        @blur="handleCountChange"
                                        class="y5"
                                        confirmType="done"
                                        maxlength="5"
                                        type="number"
                                        :value="selectSkuInfo.count"
                                        v-if="selectSkuInfo.count"
                                    />
                                    <v :class="'gp ' + (tools.increaseAvaliable(isB, skuInfo, selectSkuInfo.count || 0, $gray.quantityThreshold) ? 'aao' : '')"></v>
                                    <v @tap.native="decreaseCount" class="bsw" v-if="selectSkuInfo.count"></v>
                                    <v @tap.native="increaseCount" class="bsv"></v>
                                </v>
                            </v>
                            <v class="gzw" v-if="!(goodsInfo.isOver || isSoldOut || goodsInfo.isOffShelves) && skuInfo.discountPrice">比加入时降价{{ skuInfo.discountPrice }}元</v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="ay8" v-if="orderingSkuGivingGoods.givingGoodsNumber || orderingSkuGivingGoods.giveNum">
                <v class="ay9" v-if="goodsInfo.giveawayEditable.goodsCover">
                    <j>
                        <g
                            :data-src="goodsInfo.giveawayEditable.goodsCover"
                            externalStyle="width:68rpx; height:68rpx"
                            mode="aspectFill"
                            resizeWidth="136"
                            :src="goodsInfo.giveawayEditable.goodsCover"
                        ></g>
                    </j>
                </v>
                <v class="ay_">
                    <v class="ay-">
                        <v class="aa5">赠品</v>
                        <v class="aa6">{{ goodsInfo.giveawayEditable.goodsName }}</v>
                    </v>
                    <v class="aza">
                        <v class="bsy">
                            <v class="azb">¥0</v>
                            <v class="azc">¥{{ formateModule.formatPrice(goodsInfo.giveawayEditable.marketPrice) }}</v>
                        </v>
                        <v class="bsz" v-if="orderingSkuGivingGoods.givingGoodsNumber">×{{ orderingSkuGivingGoods.givingGoodsNumber }}</v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../e/bz/d';
import j from '../../../e/b6/b';
import m from '../../../e/b4/c/a';
import q from '../../../e/eg/b';
import ck from '../../$/d3';
import e from '../../../e/b1/b';
import __wtu_imp_a from '../../../e/bv/e';
var s = require('../../../c');
var o = require('../../$/fq');
(0, s.p)({
    p: {
        goodsInfo: [3, {}],
        skuInfo: [3, {}],
        selectSkuInfo: [3, {}],
        skuId: [1, 0],
        isSoldOut: [2, false],
        isB: [2, false],
        orderingSkuGivingGoods: [3, {}],
        selectStatus: [2, false],
        selectDisable: [2, false],
        serverTime: [1, Date.now()],
        showGoodsStockType: [1, o.S.LIMIT_20_SHOW],
        doImpr: [2, false],
        index: [1, 0]
    },
    d: {
        $gray: {
            quantityThreshold: 200
        }
    },
    m: {
        decreaseCount(s) {
            var {
                skuId: o,
                goodsInfo: { goodsId: d },
                skuInfo: { uniKey: e }
            } = this;
            this.t('decrease', {
                skuId: o,
                goodsId: d,
                uniKey: e
            });
        },
        increaseCount(s) {
            var {
                skuId: o,
                goodsInfo: { goodsId: d },
                skuInfo: { uniKey: e }
            } = this;
            this.t('increase', {
                skuId: o,
                goodsId: d,
                uniKey: e
            });
        },
        showSkuSelector() {
            var {
                goodsInfo: { goodsId: s },
                skuInfo: { uniKey: o },
                skuId: d,
                index: e
            } = this;
            this.$click({
                page_el_sn: 8497093,
                extParams: {
                    goods_id: s,
                    idx: e
                }
            });
            this.t('onShowDetail', {
                id: s,
                selectedSkuId: d,
                uniKey: o
            });
        },
        move() {},
        handleCountChange(o) {
            var d = (0, s.g)(o, 'value');
            var {
                skuId: e,
                goodsInfo: { goodsId: i },
                skuInfo: { uniKey: t }
            } = this;
            this.t('countChange', {
                value: d,
                skuId: e,
                goodsId: i,
                uniKey: t
            });
        },
        nl() {
            var {
                skuId: s,
                goodsInfo: { goodsId: o },
                skuInfo: { uniKey: d },
                index: e
            } = this;
            this.t('onSelect', {
                goodsId: o,
                skuId: s,
                uniKey: d,
                index: e
            });
        },
        handleActivityStop() {
            this.s({
                'skuInfo.isOnSpike': false
            });
        },
        ahX() {
            if (this.doImpr) {
                var {
                    skuId: s,
                    goodsInfo: { goodsId: o, isOver: d, isOffShelves: e },
                    skuInfo: { discountPrice: i, activityNo: t },
                    isSoldOut: n,
                    index: u
                } = this;
                var a = !!i;
                this.$impr({
                    page_el_sn: 8497093,
                    extParams: {
                        sku_id: s,
                        goods_id: o,
                        has_reduction: a,
                        show_reduction: !(d || n || e) && a,
                        activity_no: t,
                        goods_status: n ? 1 : e ? 2 : d ? 3 : 4,
                        idx: u
                    }
                });
            }
        }
    }
});
</script>
<style>
.bso,
.bso .dx {
    align-items: center;
    display: flex;
}
.bso .dx {
    height: 168rpx;
    justify-content: center;
    padding: 0 12rpx 0 24rpx;
}
.r5 {
    flex-wrap: wrap;
    padding: 24rpx 0;
}
.r5,
.r5 .age {
    display: flex;
    flex-grow: 1;
}
.r5 .age {
    flex-direction: column;
    justify-content: space-between;
    width: 100rpx;
}
.r5 .age,
.r5 .sk {
    position: relative;
}
.r5 .sk {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 168rpx;
    margin-right: 16rpx;
    overflow: hidden;
    width: 168rpx;
}
.r5 .sk .agf {
    align-items: center;
    background: rgba(0, 0, 0, 0.6);
    border-radius: 50%;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 104rpx;
    justify-content: center;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 104rpx;
}
.r5 .sk .gzt {
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
}
.r5 .sk .un {
    height: 100%;
    width: 100%;
}
.r5 .sk .bsg {
    background-color: hsla(0, 0%, 100%, 0.4);
}
.r5 ._a {
    font-size: 30rpx;
    height: 34rpx;
    line-height: 34rpx;
}
.r5 ._a,
.r5 .ai0 {
    overflow: hidden;
    white-space: normal;
}
.r5 .ai0 {
    color: #9c9c9c;
    font-size: 24rpx;
    height: 30rpx;
    line-height: 30rpx;
    margin-top: 8rpx;
}
.r5 .gzu {
    align-items: center;
    border: 1px solid #ffe6db;
    border-radius: 4rpx;
    color: #ff6722;
    display: inline-flex;
    font-size: 22rpx;
    margin-top: 12rpx;
}
.r5 .gzu .left {
    background: rgba(255, 103, 34, 0.08);
    border-right: 1px solid #ffe6db;
    font-weight: 700;
}
.r5 .gzu .left,
.r5 .gzu .right {
    align-items: center;
    display: flex;
    height: 34rpx;
    padding: 0 8rpx;
}
.r5 .gzu .right .gzv {
    margin-right: 8rpx;
}
.r5 .gzu .right .bhf {
    font-size: 22rpx;
}
.r5 .bss {
    color: #9c9c9c;
    font-size: 24rpx;
    margin: 8rpx 0;
}
.r5 .bss,
.r5 .bss ._t {
    align-items: center;
    display: flex;
    line-height: 1;
}
.r5 .bss ._t {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    color: #58595b;
    font-size: 22rpx;
    height: 34rpx;
    justify-content: center;
    margin-right: 12rpx;
    padding: 6rpx 8rpx;
}
.r5 .bst {
    align-items: flex-end;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
}
.r5 .ep {
    bottom: -6rpx;
    color: #ff6722;
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 36rpx;
    max-width: 254rpx;
    position: relative;
}
.r5 .ep .bsu {
    color: #ff6722;
    font-weight: 400;
    line-height: 24rpx;
    margin-right: 4rpx;
}
.r5 .ep .bsu,
.r5 .ep text {
    font-size: 24rpx;
}
.r5 .ep ._z {
    color: #9b9b9d;
    font-size: 26rpx;
    line-height: 26rpx;
    text-decoration: line-through;
}
.r5 .gzw {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.r5 .ahc {
    align-items: center;
    color: #151516;
    display: flex;
    flex-grow: 1;
    font-size: 30rpx;
    height: 1.4rem;
    justify-content: flex-end;
    justify-items: center;
    position: relative;
}
.r5 .ahc .y5 {
    max-width: 100rpx;
    min-width: 68rpx;
    text-align: center;
    z-index: 0;
}
.r5 .ahc .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f648.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx 44rpx;
    height: 68rpx;
    width: 60rpx;
}
.r5 .ahc .gp.aan {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d82c.png.slim.png');
    background-position: 50%;
}
.r5 .ahc .gp.aao {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/60af.png.slim.png');
}
.r5 .ahc .bsv {
    margin-right: -20rpx;
    right: 0;
    width: 108rpx;
}
.r5 .ahc .bsv,
.r5 .ahc .bsw {
    height: 110rpx;
    position: absolute;
    z-index: 1;
}
.r5 .ahc .bsw {
    right: 132rpx;
    width: 114rpx;
}
.r5.ahd .age text,
.r5.ahd .age v,
.r5.ahd .age view {
    color: #9c9c9c !important;
}
.r5.ahd .age ._t {
    background: hsla(0, 0%, 61%, 0.07);
}
.r5.bsx {
    border-bottom: none;
}
.ay8 {
    display: flex;
    margin-left: 258rpx;
    padding-bottom: 24rpx;
}
.ay8 .ay9 {
    margin-right: 16rpx;
}
.ay8 .ay9,
.ay8 .ay9 image {
    border-radius: 8rpx;
    height: 68rpx;
    overflow: hidden;
    width: 68rpx;
}
.ay8 .ay9 image {
    background-color: #fff;
    display: block;
}
.ay8 .ay_ {
    display: flex;
    flex-direction: column;
    height: 68rpx;
    justify-content: center;
    width: 360rpx;
}
.ay8 .ay_ .ay-,
.ay8 .ay_ .ay- .aa5 {
    align-items: center;
    display: flex;
}
.ay8 .ay_ .ay- .aa5 {
    background: rgba(255, 103, 34, 0.12);
    border-radius: 4rpx;
    color: #ff6722;
    flex-shrink: 0;
    font-size: 24rpx;
    height: 28rpx;
    justify-content: center;
    margin-right: 8rpx;
    width: 56rpx;
}
.ay8 .ay_ .ay- .aa6 {
    color: #58595b;
    font-size: 26rpx;
    max-width: 360rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.ay8 .ay_ .aza {
    justify-content: space-between;
}
.ay8 .ay_ .aza,
.ay8 .ay_ .aza .bsy {
    align-items: center;
    display: flex;
}
.ay8 .ay_ .aza .bsy .azb {
    color: #151516;
    font-size: 28rpx;
    margin-right: 8rpx;
}
.ay8 .ay_ .aza .bsy .azc {
    color: #9c9c9c;
    font-size: 26rpx;
    text-decoration: line-through;
}
.ay8 .ay_ .aza .bsz {
    color: #151516;
    font-size: 28rpx;
    margin-right: 6rpx;
}
</style>
