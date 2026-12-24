<template>
    <view>
        <v :class="'adc ' + (hasCouponDiscount ? 'a4t' : '')">
            <v class="fo" v-if="hasCouponDiscount">
                <a mode="heightFix" src="wx/4a31" vClass="fn3"></a>
                <text v-if="participateCount > 0">{{ participateCount }}人已经跟团，快来抢购吧</text>
                <text v-else-if="pageViewCount > 0">{{ pageViewCount }}人查看，快来跟团吧</text>
            </v>
            <v class="r5">
                <v @tap.native="handlePreviewSkuImage" class="ax6">
                    <j>
                        <a mode="aspectFill" resizeWidth="276" :src="goodsInfo.skuMap[selectedSkuId].thumbnailUrl || goodsImgUrl" vClass="hdp"></a>
                    </j>
                </v>
                <v class="awm">
                    <v class="hdq" v-if="isShare">
                        <a @tap.native="mC" src="wx/c947" vClass="ayh"></a>
                    </v>
                    <v class="bpo">
                        <v class="hdr">
                            <v class="c-b" v-if="selectedSkuId && afterDiscountPriceYuan && afterDiscountPriceYuan !== '0' && afterDiscountPriceYuan !== orderPriceYuan">
                                <v class="fb5">
                                    券后
                                    <text class="ay4">¥</text>
                                    <text class="cme">{{ afterDiscountPriceYuan }}</text>
                                </v>
                                <text class="hdo">券前¥{{ orderPriceYuan }}</text>
                            </v>
                            <block v-else>
                                <v class="bll" v-if="giveawayEditable && giveawayEditable.quantity > 0">
                                    <a src="wx/114e" vClass="el4"></a>
                                    送赠品
                                </v>
                                <v class="bll" v-else-if="goodsStepPrice">
                                    <a src="wx/e749" vClass="el4"></a>
                                    阶梯价
                                </v>
                                <v class="bll" v-else-if="goodsShowLabelForOrder.length">
                                    <a :src="goodsShowLabelForOrder[0].iconUrl" vClass="el4"></a>
                                    {{ goodsShowLabelForOrder[0].text }}
                                </v>
                                <v class="hds" v-if="selectedSkuId">
                                    <block v-if="afterDiscountPriceYuan && afterDiscountPriceYuan !== '0'">
                                        <text>¥</text>
                                        {{ afterDiscountPriceYuan }}
                                    </block>
                                    <block v-else>
                                        <text>¥</text>
                                        {{ skuTotalPriceYuan }}
                                    </block>
                                </v>
                                <v class="hds" v-else>
                                    <text>¥</text>
                                    {{ fmtPrice }}
                                </v>
                                <v class="hdt" v-if="marketPrice">¥{{ fmtMarketPrice }}</v>
                            </block>
                        </v>
                        <v class="hdu" v-if="ignoreDiscountText || limitBuyText">
                            <v class="goods-limit" v-if="limitBuyText">{{ limitBuyText }}</v>
                            <v class="hdv" v-if="limitBuyText && ignoreDiscountText"></v>
                            <v class="goods-limit" v-if="ignoreDiscountText">{{ ignoreDiscountText }}</v>
                        </v>
                        <v class="ayp">{{ selectedSkusText }}</v>
                    </v>
                    <v class="l-">
                        <e useNew @tap.native="mJ" log="8259539" observerClass="hdx">
                            <v @tap.native="decreaseCount" :class="'gp ' + (tools.decreaseDisable(selectedSkuId, selectedGoodsNum, goodsInfo.startBuy) ? 'bns' : 'aan')"></v>
                            <f3
                                customInput
                                focus
                                @onTap="mJ"
                                @blur="handleCountChange"
                                :cursorSpacing="50"
                                :disabled="!selectedSkuId"
                                :inputValue="selectedGoodsNum"
                                inputareaClass="y5"
                                :maxlength="5"
                                type="number"
                            ></f3>
                            <v
                                @tap.native="increaseCount"
                                :class="
                                    'gp ' +
                                    (tools.increaseDisable(selectedSkuId, skuMap[selectedSkuId].desensitizedQuantity, $gray.quantityThreshold, selectedGoodsNum) ? 'bnr' : 'aar')
                                "
                            ></v>
                        </e>
                        <v class="ag9" v-if="soldQuantityTip">
                            <v class="hdw"></v>
                            已团{{ soldQuantityTip }}件
                        </v>
                    </v>
                </v>
            </v>
        </v>
        <v class="bn1" v-if="giveawayEditable.goodsName">
            <a :src="giveawayEditable.goodsCover" vClass="hdy" v-if="giveawayEditable.goodsCover"></a>
            <v class="hdz">
                <v class="hd0">
                    <v class="hd1">赠品</v>
                    <v class="hd2">{{ giveawayEditable.goodsName }}</v>
                </v>
                <v class="hd3">
                    <v class="hd4">¥0 < v class="hd5" wx:if="{{ giveawayEditable.marketPrice }}">¥{{ giveawayEditable.fmtMarketPrice }}</v>
                </v>
                <v class="hd6">×{{ giveawayEditable.giveNum }}</v>
            </v>
        </v>
    </view>
</template>

<script>
import f3 from './de';
import j from '../../e/b6/b';
import __wtu_imp_e from '../../e/b1/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    p: {
        afterDiscountPriceYuan: [0, ''],
        orderPriceYuan: [0, ''],
        goods: [
            3,
            {},
            function (e) {
                var { skuId: i = '', goodsNum: s = 0 } = e || {};
                var { goodsInfo: o } = this;
                var a = (0, t.k)(o, 'skuMap.' + i + '.skuPrice') || 0;
                this.s({
                    skuTotalPriceYuan: t.N.price(a * s || 0, 100),
                    selectedGoodsNum: s,
                    selectedSkuId: i
                });
            }
        ],
        goodsInfo: [3, {}],
        showGoodsInfo: [
            3,
            {},
            function (i) {
                var {
                    ignoreVipDiscount: s,
                    ignoreFullReduction: o,
                    limitBuy: a,
                    purchasedNum: r,
                    minBuy: u,
                    startBuy: d,
                    fmtPrice: n,
                    soldQuantityTip: l,
                    goodsShowLabelForOrder: c,
                    marketPrice: h,
                    fmtMarketPrice: g,
                    imgUrl: m,
                    goodsStepPrice: k,
                    giveawayEditable: p
                } = i || {};
                var y = '';
                var v = '';
                if (s) {
                    y = o ? '不参与会员折扣/满减优惠' : '不参与会员折扣';
                } else {
                    if (o) {
                        y = '不参与满减优惠';
                    }
                }
                a ? (v = '限购' + i.limitBuy + '件' + (r ? ',已购' + i.purchasedNum + '件' : '')) : u ? (v = '必须购买') : d && (v = i.startBuy + '件起购');
                this.s({
                    ignoreDiscountText: y,
                    limitBuyText: v,
                    fmtPrice: n,
                    soldQuantityTip: l,
                    goodsShowLabelForOrder: c,
                    marketPrice: h,
                    fmtMarketPrice: g,
                    goodsImgUrl: m,
                    goodsStepPrice: k,
                    giveawayEditable: e(
                        e({}, p),
                        {},
                        {
                            fmtMarketPrice: t.N.price((null == p ? void 0 : p.marketPrice) || 0, 100)
                        }
                    )
                });
            }
        ],
        participateCount: [1, 0],
        hasCouponDiscount: [2, false],
        pageViewCount: [1, 0],
        selectedSkusText: [0, ''],
        index: [1, 0],
        isShare: [2, false]
    },
    d: {
        $gray: {
            quantityThreshold: 200
        },
        skuTotalPriceYuan: '',
        ignoreDiscountText: '',
        limitBuyText: '',
        selectedGoodsNum: 0,
        selectedSkuId: '',
        fmtPrice: '',
        soldQuantityTip: '',
        goodsShowLabelForOrder: [],
        marketPrice: 0,
        fmtMarketPrice: '',
        goodsImgUrl: '',
        givingGoods: {},
        goodsStepPrice: null,
        giveawayEditable: null
    },
    attached() {
        this.s({
            inited: true
        });
    },
    m: {
        decreaseCount() {
            var { goodsInfo: e, index: t, selectedGoodsNum: i, selectedSkuId: s } = this;
            if (e && e.skuMap) {
                var o = e.skuMap[s] || {};
                var { startBuy: a = 0 } = e;
                if (!(o.isSoldOut || e.isLimitBuyUseUp || e.isSpikeGoodsInactive)) {
                    if (!(a && i <= a)) {
                        return 1 === i
                            ? (this.$showToast({
                                  title: '商品数量不能小于1'
                              }),
                              null)
                            : void this.t('onDecrease', {
                                  index: t
                              });
                    }
                    this.$showToast({
                        title: '该商品' + a + '件起购'
                    });
                }
            }
        },
        increaseCount() {
            var { index: e, goodsInfo: t, $gray: i, selectedGoodsNum: s, selectedSkuId: o } = this;
            if (t && t.skuMap) {
                var a = t.skuMap[o] || {};
                var { quantity: r } = a;
                a.isSoldOut ||
                    t.isLimitBuyUseUp ||
                    t.isSpikeGoodsInactive ||
                    (r < i.quantityThreshold && s === r
                        ? this.$showToast({
                              title: '当前商品下单数量过多，请适当减少'
                          })
                        : this.t('onIncrease', {
                              index: e
                          }));
            }
        },
        handleCountChange(e) {
            var { goodsInfo: i, index: s, $gray: o, selectedGoodsNum: a, selectedSkuId: r } = this;
            if (i && i.skuMap) {
                var u = i.skuMap[r] || {};
                var { startBuy: d } = i;
                var { quantity: n } = u;
                if (!(u.isSoldOut || i.isLimitBuyUseUp || i.isSpikeGoodsInactive)) {
                    var { value: l } = (0, t.g)(e);
                    var c = l;
                    if (l <= 0) {
                        this.$showToast({
                            title: '请输入正确的数字'
                        });
                        c = a;
                    }
                    if (n < o.quantityThreshold && l > n) {
                        this.$showToast({
                            title: '当前商品下单数量过多，请适当减少'
                        });
                        c = n;
                    }
                    if (d && l < d) {
                        this.$showToast({
                            title: '该商品' + d + '件起购'
                        });
                        c = d;
                    }
                    this.t('onCountChange', {
                        value: c,
                        index: s
                    });
                }
            }
        },
        mJ() {
            this.$click({
                page_el_sn: 8259539
            });
        },
        handlePreviewSkuImage() {
            this.t('handlePreviewSkuImage');
        },
        mC() {
            this.t('onShareGoods');
        }
    }
});
</script>
<style>
.adc {
    margin: 0 auto;
    width: 686rpx;
}
.adc.a4t {
    background-color: #ff6722;
    border: 4rpx solid #ff6722;
    border-radius: 16rpx;
}
.adc.a4t .fo {
    align-items: center;
    display: flex;
    height: 64rpx;
    padding-left: 20rpx;
}
.adc.a4t .fo .fn3 {
    height: 26rpx;
}
.adc.a4t .fo text {
    color: #fff;
    font-size: 26rpx;
}
.adc.a4t .r5 {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 16rpx;
}
.r5 {
    align-items: flex-start;
    display: flex;
    position: relative;
    width: 100%;
}
.r5 .ax6 {
    border: 1px solid #f2f2f2;
    flex-shrink: 0;
    margin-right: 24rpx;
    position: relative;
}
.r5 .ax6,
.r5 .ax6 .hdp {
    border-radius: 8rpx;
    height: 196rpx;
    overflow: hidden;
    width: 196rpx;
}
.r5 .ax6 .hdp {
    background-color: #fff;
    display: block;
}
.r5 .awm {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
    min-height: 196rpx;
    overflow: hidden;
    position: relative;
}
.r5 .awm .hdq {
    position: absolute;
    right: 0;
    top: 0;
}
.r5 .awm .ayh,
.r5 .awm .hdq {
    height: 40rpx;
    width: 40rpx;
}
.r5 .awm .bpo {
    width: 100%;
}
.r5 .awm .hdr {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
}
.r5 .awm .c-b {
    font-family: ktt-number;
}
.r5 .awm .c-b,
.r5 .awm .c-b .fb5 {
    align-items: baseline;
    display: flex;
}
.r5 .awm .c-b .fb5 {
    color: #ff6722;
    font-size: calc(30rpx * var(--ktt-font-scale, 1));
    font-weight: 700;
    line-height: 1;
}
.r5 .awm .c-b .fb5 .ay4 {
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    line-height: 1;
    margin-left: 4rpx;
}
.r5 .awm .c-b .fb5 .cme {
    font-family: ktt-number;
    font-size: calc(38rpx * var(--ktt-font-scale, 1));
    line-height: 1;
}
.r5 .awm .c-b .hdo {
    color: #9c9c9c;
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    line-height: calc(1 * var(--ktt-font-scale, 1));
    margin-left: 8rpx;
}
.r5 .awm .bll {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: calc(30rpx * var(--ktt-font-scale, 1));
    font-weight: 700;
    line-height: 1;
    margin-right: 8rpx;
    padding-top: 2rpx;
}
.r5 .awm .bll .el4 {
    height: calc(30rpx * var(--ktt-font-scale, 1));
    margin-right: 4rpx;
    width: calc(30rpx * var(--ktt-font-scale, 1));
}
.r5 .awm .hds {
    color: #ff6722;
    font-family: ktt-number;
    font-size: calc(38rpx * var(--ktt-font-scale, 1));
    line-height: 1;
}
.r5 .awm .hds text {
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    font-weight: 700;
    line-height: 1;
}
.r5 .awm .hdt {
    color: #9c9c9c;
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    line-height: 1;
    margin-left: 6rpx;
    text-decoration: line-through;
}
.r5 .awm .hdu {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.r5 .awm .hdu .hdv {
    background: rgba(0, 0, 0, 0.16);
    height: 22rpx;
    margin: 0 6rpx;
    width: 2rpx;
}
.r5 .awm .ayp {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    line-height: calc(34rpx * var(--ktt-font-scale, 1));
    margin-top: 12rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.r5 .awm .l- {
    margin-top: 16rpx;
    width: 100%;
}
.r5 .awm .l-,
.r5 .awm .l- .ag9 {
    align-items: center;
    display: flex;
}
.r5 .awm .l- .ag9 {
    color: #ff6722;
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    line-height: 1;
    margin-left: 16rpx;
}
.r5 .awm .l- .ag9 .hdw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/876d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-right: 4rpx;
    width: 26rpx;
}
.hdx {
    align-items: center;
    display: flex;
    justify-items: center;
}
.hdx .y5 {
    text-align: center;
    width: 100rpx;
}
.hdx .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2ac9.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: 48rpx 44rpx;
    box-sizing: initial;
    height: 44rpx;
    position: relative;
    width: 48rpx;
}
.hdx .gp.aar,
.hdx .gp.bnr {
    padding-left: 10rpx;
}
.hdx .gp.bnr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4169.png.slim.png');
}
.hdx .gp.bns {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4e46.png.slim.png');
}
.hdx .gp.aan,
.hdx .gp.bns {
    background-position: 0;
    padding-right: 10rpx;
}
.hdx .gp.aan {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6967.png.slim.png');
}
.bn1 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    margin: 16rpx auto 0;
    padding: 0 24rpx;
    width: 686rpx;
}
.bn1,
.bn1 .hdy {
    border-radius: 8rpx;
}
.bn1 .hdy {
    height: 64rpx;
    margin-right: 16rpx;
    width: 64rpx;
}
.bn1 .hdz {
    flex-grow: 1;
}
.bn1 .hd0,
.bn1 .hd0 .hd1 {
    align-items: center;
    display: flex;
}
.bn1 .hd0 .hd1 {
    background: rgba(255, 103, 34, 0.12);
    border-radius: 4rpx;
    color: #ff6722;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 1;
    padding: 0 8rpx;
}
.bn1 .hd0 .hd2 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-left: 8rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 460rpx;
}
.bn1 .hd3 {
    justify-content: space-between;
    margin-top: 4rpx;
}
.bn1 .hd3,
.bn1 .hd3 .hd4 {
    align-items: center;
    display: flex;
}
.bn1 .hd3 .hd4 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.bn1 .hd3 .hd4 .hd5 {
    color: #9c9c9c;
    font-weight: 400;
    margin-left: 4rpx;
    text-decoration: line-through;
}
.bn1 .hd3 .hd6 {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
}
</style>
