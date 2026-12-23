<template>
    <view>
        <v class="ax7">
            <e useNew @onImpr="handleItemImpr" observerClass="bso">
                <v @tap.native="showSkuSelector" :class="'r5 ' + (goodsInfo.isOver || isSoldOut ? 'ahd' : '') + ' ' + (orderingSkuGivingGoods.givingGoodsNumber ? 'bsx' : '')">
                    <v class="sk" :data-index="index">
                        <j :maskClass="goodsInfo.isOver || isSoldOut ? 'bsg' : ''">
                            <g externalClass="un" mode="aspectFill" resizeWidth="312" :src="skuInfo.thumbUrl || goodsInfo.imgUrl"></g>
                        </j>
                        <v class="agf" v-if="goodsInfo.isOver || isSoldOut">{{ goodsInfo.isOver ? '已下架' : isSoldOut ? '已抢光' : '已售罄' }}</v>
                    </v>
                    <v class="age">
                        <v class="agc">
                            <v class="_a">{{ goodsInfo.goodsName }}</v>
                            <v class="bsr">
                                <text class="ai0">{{ skuInfo.selectSkuName || goodsInfo.goodsDesc }}</text>
                            </v>
                            <v
                                class="bss"
                                v-if="
                                    goodsInfo.ignoreVipDiscount ||
                                    goodsInfo.ignoreFullReduction ||
                                    goodsInfo.limitBuy ||
                                    goodsInfo.minBuy ||
                                    goodsInfo.startBuy ||
                                    goodsInfo.ignoreQuantityDiscount
                                "
                            >
                                <v class="bnn" v-if="goodsInfo.ignoreVipDiscount">
                                    不参与会员折扣
                                    <block v-if="goodsInfo.ignoreFullReduction">/满减优惠</block>
                                </v>
                                <v class="bnn" v-else-if="goodsInfo.ignoreFullReduction">不参与满减优惠</v>
                                <v class="bnn" v-else-if="goodsInfo.ignoreQuantityDiscount">不参与多件多折优惠</v>
                                <v class="_t" v-if="goodsInfo.limitBuy">限购{{ goodsInfo.limitBuy }}件</v>
                                <v class="_t" v-else-if="goodsInfo.minBuy">必须购买</v>
                                <v class="_t" v-else-if="goodsInfo.startBuy">{{ goodsInfo.startBuy }}件起购</v>
                            </v>
                        </v>
                        <v class="bst">
                            <v class="ep">
                                <text class="bsu" v-if="goodsInfo.sourceType === 6">活动价</text>
                                <text>¥</text>
                                {{ skuInfo.priceYuan }}
                                <text class="_z" v-if="goodsInfo.fmtMarketPrice">¥{{ goodsInfo.fmtMarketPrice }}</text>
                            </v>
                            <v @tap.native.stop.prevent="move" :class="'ahc ' + ($isAcgTheme ? 'gc' : '')" v-if="!goodsInfo.isOver && !isSoldOut">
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
                                <v
                                    @tap.native="increaseCount($event, { tagId: 'shop-cart-increase-' + goodsInfo.goodsId })"
                                    class="bsv"
                                    :id="'shop-cart-increase-' + goodsInfo.goodsId"
                                ></v>
                            </v>
                        </v>
                    </v>
                </v>
            </e>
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
import g from '../../e/bz/d';
import j from '../../e/b6/b';
import __wtu_imp_e from '../../e/b1/b';
import __wtu_imp_a from '../../e/bv/e';
var o = require('../../c');
require('../../n/bh/a');
var e = require('./fz.js');
var s = require('./f0.js');
(0, o.p)({
    p: {
        goodsInfo: [3, {}],
        skuInfo: [3, {}],
        selectSkuInfo: [3, {}],
        skuId: [1, 0],
        isSoldOut: [2, false],
        isB: [2, false],
        orderingSkuGivingGoods: [3, {}],
        index: [1, 0]
    },
    d: {
        $gray: {
            quantityThreshold: 200
        }
    },
    m: {
        decreaseCount(o) {
            var {
                skuId: e,
                goodsInfo: { goodsId: d }
            } = this;
            this.nj();
            this.t('decrease', {
                skuId: e,
                goodsId: d,
                origin: s.O.SHOP_CART
            });
        },
        increaseCount: (0, o._)(function (e) {
            var that = this;
            var {
                skuId: t,
                goodsInfo: { goodsId: i }
            } = that;
            var n = {
                x: e.touches[0].clientX,
                y: e.touches[0].clientY
            };
            return (0, o.f)(that.ni(i), function (o) {
                var { x: e, y: a } = o;
                if (e && a) {
                    n.x = e;
                    n.y = a;
                }
                that.nj();
                that.t('increase', {
                    skuId: t,
                    goodsId: i,
                    point: n,
                    isSkuItem: true,
                    origin: s.O.SHOP_CART
                });
            });
        }),
        ni(s) {
            var d = '#shop-cart-increase-' + s;
            var t = uni.createSelectorQuery().in(this);
            return new Promise((s) => {
                try {
                    t.select(d).boundingClientRect();
                    t.exec((d) => {
                        var t = {};
                        var i = (0, o.k)((d = d || {}), '[0].top');
                        var n = (0, o.k)(d, '[0].left');
                        var a = (0, o.k)(d, '[0].width');
                        if (n && i) {
                            t.x = n + a + 36;
                            t.y = i - e.F;
                        }
                        s(t);
                    });
                } catch (o) {
                    console.log('CatchClause', o);
                    console.log('CatchClause', o);
                    s({});
                }
            });
        },
        showSkuSelector: (0, o._)(function () {
            var that = this;
            var { goodsId: d } = that.goodsInfo || {};
            var { skuId: t } = that;
            that.nk();
            return (0, o.f)(that.ni(d), function (o) {
                var { x: i, y: n } = o;
                if (i && n) {
                    that.t('onShowDetail', {
                        id: d,
                        selectedSkuId: t,
                        point: {
                            x: i,
                            y: n
                        },
                        origin: s.O.SHOP_CART
                    });
                } else {
                    that.t('onShowDetail', {
                        id: d,
                        selectedSkuId: t,
                        origin: s.O.SHOP_CART
                    });
                }
            });
        }),
        move() {},
        handleCountChange(e) {
            var s = (0, o.g)(e, 'value');
            var {
                skuId: d,
                goodsInfo: { goodsId: t }
            } = this;
            this.t('countChange', {
                value: s,
                skuId: d,
                goodsId: t
            });
        },
        nj() {
            var { isB: e } = this;
            this.$click({
                page_el_sn: e ? o.a1.COUNT_CHANGE_IN_SHOPPING_CART : 4679439
            });
        },
        handleItemImpr() {
            var { isB: e, goodsInfo: s, index: d } = this;
            var { goodsId: t } = s || {};
            this.$impr({
                page_el_sn: e ? o.a1.GOODS_DETAIL_IN_SHOPPING_CART : 4679438,
                extParams: {
                    idx: d,
                    goods_id: t
                }
            });
        },
        nk() {
            var { isB: e, goodsInfo: s, index: d } = this;
            var { goodsId: t } = s || {};
            this.$click({
                page_el_sn: e ? o.a1.GOODS_DETAIL_IN_SHOPPING_CART : 4679438,
                extParams: {
                    idx: d,
                    goods_id: t
                }
            });
        },
        nl() {
            var {
                skuId: o,
                goodsInfo: { goodsId: e }
            } = this;
            this.t('onSelect', {
                goodsId: e,
                skuId: o
            });
        }
    }
});
</script>
<style>
.bso {
    align-items: center;
    display: flex;
}
.r5 {
    flex-wrap: wrap;
    padding: 30rpx 0;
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
    height: 184rpx;
    margin-right: 16rpx;
    overflow: hidden;
    width: 184rpx;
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
.r5 .sk .un {
    height: 100%;
    width: 100%;
}
.r5 .sk .bsg {
    background-color: hsla(0, 0%, 100%, 0.4);
}
.r5 ._a {
    font-size: calc(30rpx * var(--ktt-font-scale, 1));
    font-weight: 500;
    height: calc(34rpx * var(--ktt-font-scale, 1));
    line-height: calc(34rpx * var(--ktt-font-scale, 1));
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    white-space: nowrap;
}
.r5 .bsr {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 30rpx;
    margin-top: 8rpx;
}
.r5 .bsr .ai0 {
    display: inline-block;
    max-height: 60rpx;
    overflow: hidden;
    white-space: normal;
}
.r5 .bss {
    align-items: center;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin: 8rpx 0;
}
.r5 .bss,
.r5 .bss .bnn {
    color: #9c9c9c;
}
.r5 .bss ._t {
    background: rgba(255, 103, 34, 0.07);
    border-radius: 2rpx;
    color: #ff6722;
    display: inline-block;
    font-size: 24rpx;
    font-weight: 400;
    height: 32rpx;
    line-height: 32rpx;
    margin-right: 12rpx;
    padding: 0 10rpx;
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
    font-size: calc(36rpx * var(--ktt-font-scale, 1));
    line-height: calc(36rpx * var(--ktt-font-scale, 1));
    max-width: 254rpx;
    position: relative;
}
.r5 .ep .bsu {
    color: #ff6722;
    font-weight: 400;
    line-height: calc(24rpx * var(--ktt-font-scale, 1));
    margin-right: 4rpx;
}
.r5 .ep .bsu,
.r5 .ep text {
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
}
.r5 .ep ._z {
    color: #9b9b9d;
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    line-height: calc(26rpx * var(--ktt-font-scale, 1));
    text-decoration: line-through;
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
    margin-right: -6rpx;
    position: relative;
}
.r5 .ahc .y5 {
    max-width: 100rpx;
    min-width: 68rpx;
    text-align: center;
    z-index: 0;
}
.r5 .ahc.gc .gp.aao {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ccb4.png.slim.png') !important;
}
.r5 .ahc .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bf76.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx 44rpx;
    height: 68rpx;
    width: 60rpx;
}
.r5 .ahc .gp.aan {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d44f.png.slim.png');
    background-position: 50%;
}
.r5 .ahc .gp.aao {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/60af.png.slim.png');
}
.r5 .ahc.gc .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/adc9.png.slim.png');
}
.r5 .ahc.gc .gp.aan {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8202.png.slim.png');
}
.r5 .ahc.gc .gp.aao {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ccb4.png.slim.png');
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
    margin-left: 200rpx;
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
    width: 430rpx;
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
