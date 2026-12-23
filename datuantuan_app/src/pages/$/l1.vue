<template>
    <view>
        <v>
            <v class="age">
                <v class="bni">
                    <j :externalClass="disabled || skuInfo.isSoldOut || goodsInfo.isLimitBuyUseUp || goodsInfo.isSpikeGoodsInactive ? 'b' : ''" :src="skuInfo.thumbnailUrl"></j>
                    <v class="bny" v-if="skuInfo.isSoldOut"></v>
                    <v class="bnz" v-else-if="goodsInfo.isLimitBuyUseUp"></v>
                    <v class="bn0" v-else-if="goodsInfo.isSpikeGoodsInactive"></v>
                </v>
                <v :class="disabled || skuInfo.isSoldOut || goodsInfo.isLimitBuyUseUp || goodsInfo.isSpikeGoodsInactive ? ' adg b' : 'adg'">
                    <v class="gg3">
                        <v class="bnk">
                            <v class="bnl" v-if="goodsInfo.hasTierPrice"></v>
                            <v class="bnm" v-if="goodsInfo.giftConfigured"></v>
                            <v class="ayt" v-if="subActivityType === SUB_ACTIVITY_TYPE.LOCAL_LIFE">兑换券</v>
                            <text class="d0">{{ goodsInfo.goodsName }}</text>
                        </v>
                        <v class="dl">{{ skuInfo.selectSkuName || goodsInfo.goodsDesc }}</v>
                        <v class="dl bnn" v-if="goodsInfo.ignoreVipDiscount">
                            不参与会员折扣
                            <block v-if="goodsInfo.ignoreFullReduction">/满减优惠</block>
                        </v>
                        <v class="dl bnn" v-else-if="goodsInfo.ignoreFullReduction">不参与满减优惠</v>
                        <v class="bnw" v-if="subActivityType !== SUB_ACTIVITY_TYPE.LOTTERY">
                            <v :class="'_t ' + (goodsInfo.hadEndGoodsSpike ? 'bnx' : '')" v-if="goodsInfo.limitBuy">
                                限购{{ goodsInfo.limitBuy }}件
                                <text v-if="goodsInfo.purchasedNum">,已购{{ goodsInfo.purchasedNum }}件</text>
                            </v>
                            <v class="_t" v-else-if="goodsInfo.minBuy">必须购买</v>
                            <v class="_t" v-if="goodsInfo.startBuy">{{ goodsInfo.startBuy }}件起购</v>
                        </v>
                    </v>
                    <v class="tm">
                        <v class="bno">
                            <v class="ag1">
                                <v class="ep" v-if="skuInfo.fmtSkuPrice">
                                    <text class="a4o">¥</text>
                                    <text class="dj">{{ groupBuyParams ? skuInfo.fmtGroupPrice : skuInfo.fmtSkuPrice }}</text>
                                </v>
                                <v class="_z" v-if="goodsInfo.marketPrice">{{ goodsInfo.fmtMarketPrice }}</v>
                            </v>
                            <v class="bnp" v-if="goodsInfo.goodsShowLabelForOrder.length">
                                <a :src="goodsInfo.goodsShowLabelForOrder[0].iconUrl" vClass="bnq"></a>
                                {{ goodsInfo.goodsShowLabelForOrder[0].text }}
                            </v>
                        </v>
                        <v class="aak">
                            <v class="y5" v-if="displayType === DISPLAY_TYPE.pointMall">{{ goods.goodsNum }}件</v>
                            <v @tap.native.stop.prevent="emptyFunction" class="aal" v-else>
                                <v
                                    @tap.native="decreaseCount"
                                    :class="
                                        'gp ' +
                                        ((goodsInfo.startBuy && goods.goodsNum <= goodsInfo.startBuy) ||
                                        goods.goodsNum === 1 ||
                                        tools.disableEditCount(subActivityType, DISABLE_EDIT_SUB_ACTIVITY_TYPES)
                                            ? 'bns'
                                            : 'aan')
                                    "
                                    v-if="goods.goodsNum"
                                ></v>
                                <f3
                                    customInput
                                    focus
                                    @blur="handleCountChange"
                                    @tap.native="handleInputClick"
                                    :cursorSpacing="50"
                                    :disabled="
                                        disabled ||
                                        skuInfo.isSoldOut ||
                                        tools.disableEditCount(subActivityType, DISABLE_EDIT_SUB_ACTIVITY_TYPES) ||
                                        goodsInfo.isLimitBuyUseUp ||
                                        goodsInfo.isSpikeGoodsInactive
                                    "
                                    :inputValue="goods.goodsNum"
                                    inputareaClass="y5"
                                    :maxlength="5"
                                    type="number"
                                    v-if="goods.goodsNum"
                                ></f3>
                                <v
                                    @tap.native="increaseCount"
                                    :class="
                                        'gp ' +
                                        ((quantity < $gray.quantityThreshold && goods.goodsNum === quantity) ||
                                        tools.disableEditCount(subActivityType, DISABLE_EDIT_SUB_ACTIVITY_TYPES)
                                            ? 'bnr'
                                            : 'aar')
                                    "
                                ></v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="bn1" v-if="givingGoods.goodsName">
                <v class="bn2" v-if="givingGoods.goodsCover">
                    <a :src="givingGoods.goodsCover" vClass="fj"></a>
                </v>
                <v :class="'adg ' + (givingGoods.goodsCover ? 'bn3' : '')">
                    <v class="d0">
                        <v class="abm">赠品</v>
                        <v class="j2">{{ givingGoods.goodsName }}</v>
                    </v>
                    <v class="z_">
                        <v class="qb">¥0 < v class="bn4" wx:if="{{ givingGoods.marketPrice }}">¥{{ givingGoods.fmtMarketPrice }}</v>
                    </v>
                    <v class="bn5">×{{ givingGoods.givingGoodsNumber }}</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import f3 from './de';
import a from '../../e/bv/e';
var t = require('../../c');
var s = [t.S.LOCAL_LIFE];
(0, t.p)({
    d: {
        DISPLAY_TYPE: t.bG,
        SUB_ACTIVITY_TYPE: t.S,
        DISABLE_EDIT_SUB_ACTIVITY_TYPES: s,
        $gray: {
            quantityThreshold: 200
        }
    },
    p: {
        index: [1, 0],
        goods: [3, {}],
        goodsInfo: [3, {}],
        skuInfo: [
            3,
            {},
            function (t) {
                this.s({
                    quantity: (t || {}).quantity
                });
            }
        ],
        isOversold: [2, false],
        displayType: [1, t.bG.normal],
        givingGoods: [3, {}],
        subActivityType: [1, t.S.NORMAL],
        groupBuyParams: [3],
        disabled: [2, false]
    },
    m: {
        emptyFunction() {},
        decreaseCount() {
            var { goods: t, subActivityType: i, goodsInfo: o, skuInfo: e, index: a, disabled: d } = this;
            var { goodsNum: n } = t;
            var { startBuy: u = 0 } = o;
            if (!(d || e.isSoldOut || o.isLimitBuyUseUp || o.isSpikeGoodsInactive)) {
                if (s.includes(i)) {
                    this.$showToast({
                        title: '卡券类商品单次限购1件。如需购买多件，请多次下单'
                    });
                } else {
                    if (!(u && n <= u)) {
                        return 1 === n
                            ? (this.$showToast({
                                  title: '商品数量不能小于1'
                              }),
                              null)
                            : void this.t('onDecrease', {
                                  index: a
                              });
                    }
                    this.$showToast({
                        title: '该商品' + u + '件起购'
                    });
                }
            }
        },
        increaseCount() {
            var { goods: t, subActivityType: i, skuInfo: o, index: e, goodsInfo: a, $gray: d, disabled: n } = this;
            var { quantity: u } = o;
            var { goodsNum: h } = t;
            n ||
                o.isSoldOut ||
                a.isLimitBuyUseUp ||
                a.isSpikeGoodsInactive ||
                (s.includes(i)
                    ? this.$showToast({
                          title: '卡券类商品单次限购1件。如需购买多件，请多次下单'
                      })
                    : u < d.quantityThreshold && h === u
                    ? this.$showToast({
                          title: '当前商品下单数量过多，请适当减少'
                      })
                    : this.t('onIncrease', {
                          index: e
                      }));
        },
        handleCountChange(s) {
            var { goods: i, goodsInfo: o, skuInfo: e, index: a, $gray: d, disabled: n } = this;
            var { startBuy: u } = o;
            var { quantity: h } = e;
            if (!(n || e.isSoldOut || o.isLimitBuyUseUp || o.isSpikeGoodsInactive)) {
                var { value: l } = (0, t.g)(s);
                var r = l;
                if (l <= 0) {
                    this.$showToast({
                        title: '请输入正确的数字'
                    });
                    r = i.goodsNum;
                }
                if (h < d.quantityThreshold && l > h) {
                    this.$showToast({
                        title: '当前商品下单数量过多，请适当减少'
                    });
                    r = h;
                }
                if (u && l < u) {
                    this.$showToast({
                        title: '该商品' + u + '件起购'
                    });
                    r = u;
                }
                this.t('onCountChange', {
                    value: r,
                    index: a
                });
            }
        },
        handleInputClick() {
            var { subActivityType: t } = this;
            if (s.includes(t)) {
                this.$showToast({
                    title: '卡券类商品单次限购1件。如需购买多件，请多次下单'
                });
            }
        }
    }
});
</script>
<style>
.b {
    opacity: 0.5;
}
.age {
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    min-height: 208rpx;
    padding: 24rpx 32rpx;
    position: relative;
    width: 100%;
}
.age image {
    border-radius: 4rpx;
}
.age .bni,
.age image {
    height: 168rpx;
    width: 168rpx;
}
.age .bni {
    border-radius: 8rpx;
    flex-shrink: 0;
    margin-right: 16rpx;
    overflow: hidden;
    position: relative;
}
.age .adg {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
    min-height: 160rpx;
    position: relative;
    width: 510rpx;
}
.age .adg .bnk {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.age .adg .bnk .bnl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ffeb.png.slim.png');
}
.age .adg .bnk .bnl,
.age .adg .bnk .bnm {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 88rpx 32rpx;
    display: inline-block;
    height: 40rpx;
    margin-right: 8rpx;
    vertical-align: bottom;
    width: 88rpx;
}
.age .adg .bnk .bnm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e02d.png.slim.png');
}
.age .adg .bnk .ayt {
    background-color: rgba(255, 103, 34, 0.1);
    border-radius: 4rpx;
    color: #ff6722;
    display: inline-block;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-right: 8rpx;
    text-align: center;
    vertical-align: middle;
    width: 88rpx;
}
.age .adg .bnk .d0 {
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    line-height: calc(40rpx * var(--ktt-font-scale, 1));
}
.age .adg .dl {
    color: #9c9c9c;
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    line-height: calc(38rpx * var(--ktt-font-scale, 1));
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.age .adg .bnn {
    color: #58595b;
}
.age .adg .tm {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    width: 100%;
}
.age .adg .tm .bno {
    align-items: center;
    display: flex;
    flex-grow: 1;
    flex-wrap: wrap;
}
.age .adg .tm .bno .ag1 {
    align-items: center;
    display: flex;
    font-family: ktt-number;
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    height: calc(44rpx * var(--ktt-font-scale, 1));
    line-height: 1;
    margin-right: 8rpx;
}
.age .adg .tm .bno .ag1 .ep {
    color: #151516;
}
.age .adg .tm .bno .ag1 ._z {
    color: #9c9c9c;
    margin-left: 2rpx;
    text-decoration: line-through;
}
.age .adg .tm .bno .bnp {
    align-items: center;
    border: 2rpx solid rgba(255, 103, 34, 0.4);
    border-radius: 4rpx;
    color: #ff6722;
    display: flex;
    font-size: 24rpx;
    height: calc(36rpx * var(--ktt-font-scale, 1));
    line-height: 1;
    padding: 0 8rpx;
}
.age .adg .tm .bno .bnp .bnq {
    height: 24rpx;
    margin-right: 4rpx;
    width: 24rpx;
}
.age .adg .tm .aak {
    display: flex;
    flex-shrink: 0;
    justify-content: flex-end;
}
.age .adg .tm .aak .aal {
    align-items: center;
    display: flex;
    justify-items: center;
}
.age .adg .tm .aak .aal .y5 {
    text-align: center;
    width: 100rpx;
}
.age .adg .tm .aak .aal .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2ac9.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: 48rpx 44rpx;
    box-sizing: initial;
    height: 44rpx;
    position: relative;
    width: 48rpx;
}
.age .adg .tm .aak .aal .gp.aar {
    padding-left: 10rpx;
}
.age .adg .tm .aak .aal .gp.bnr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4169.png.slim.png');
    padding-left: 10rpx;
}
.age .adg .tm .aak .aal .gp.bns {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4e46.png.slim.png');
    background-position: 0;
    padding-right: 10rpx;
}
.age .adg .tm .aak .aal .gp.aan {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6967.png.slim.png');
    background-position: 0;
    padding-right: 10rpx;
}
.age .bnw {
    display: flex;
}
.age .bnw ._t {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 32rpx;
    justify-content: center;
    margin: 6rpx 4rpx 16rpx 0;
    padding: 0 4rpx;
}
.age .bnw ._t.bnx {
    color: #9c9c9c;
}
.bn0,
.bny,
.bnz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e55a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 96rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 96rpx;
}
.bnz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/47bd.png.slim.png');
}
.bn0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1e6a.png.slim.png');
}
.bn1 {
    align-items: center;
    display: flex;
    height: 68rpx;
    justify-content: flex-start;
    margin: 0 32rpx 24rpx 216rpx;
}
.bn1 .bn2 {
    flex-shrink: 0;
    height: 68rpx;
    margin-right: 12rpx;
    width: 68rpx;
}
.bn1 .bn2 .fj {
    border-radius: 8rpx;
    height: 100%;
    width: 100%;
}
.bn1 .adg {
    width: 502rpx;
}
.bn1 .adg.bn3 {
    width: 422rpx;
}
.bn1 .adg .d0 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: flex-start;
    overflow: hidden;
}
.bn1 .adg .d0 .abm {
    align-items: center;
    background-color: rgba(255, 103, 34, 0.12);
    border-radius: 4rpx;
    color: #ff6722;
    display: flex;
    flex-shrink: 0;
    font-size: 24rpx;
    height: 28rpx;
    justify-content: center;
    margin-right: 8rpx;
    width: 56rpx;
}
.bn1 .adg .d0 .j2 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bn1 .adg .z_ {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.bn1 .adg .z_ .qb {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    justify-content: flex-start;
}
.bn1 .adg .z_ .qb .bn4 {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-left: 8rpx;
    text-decoration: line-through;
}
.bn1 .adg .z_ .bn5 {
    color: #151516;
    font-size: 28rpx;
}
</style>
