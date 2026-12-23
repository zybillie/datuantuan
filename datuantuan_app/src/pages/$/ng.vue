<template>
    <view>
        <v class="hdh">
            <v class="fo">
                <v class="a27">
                    <v class="hdi"></v>
                    <v class="fl"></v>
                    <a mode="aspectFill" :src="activityInfo.ownerAvatar" vClass="h" v-if="activityInfo.ownerAvatar"></a>
                    <block v-if="activityInfo.ownerNickName">
                        <v class="j">{{ activityInfo.ownerNickName }}</v>
                        <v class="hdj">推荐</v>
                    </block>
                </v>
                <v @tap.native="handleSwitch" class="flv" v-if="showSwitchBtn">
                    <e
                        useNew
                        @onImpr="onImpr($event, { elSn: trackingInfo && trackingInfo.BUY_ONE_MORE_SWITCH_BTN })"
                        :data-el-sn="trackingInfo && trackingInfo.BUY_ONE_MORE_SWITCH_BTN"
                        observerClass="hdk"
                        :rootBottom="108"
                    >
                        <v class="dzj"></v>
                        换一换
                    </e>
                </v>
            </v>
            <e
                useNew
                @onImpr="onImpr($event, { elSn: trackingInfo && trackingInfo.BUY_ONE_MORE_SELECTOR, tagId: 'buyOneMoreObserver' })"
                @tap.native="toggleSelect($event, { elSn: trackingInfo && trackingInfo.BUY_ONE_MORE_SELECTOR, tagId: 'buyOneMoreObserver' })"
                :data-el-sn="trackingInfo && trackingInfo.BUY_ONE_MORE_SELECTOR"
                id="buyOneMoreObserver"
                observerClass="r5"
                :rootBottom="108"
            >
                <j @tap.native.stop.prevent="previewImg" class="fj" mode="aspectFill" :src="activityInfo.goodsMap[skuInfo.goodsId].skuMap[skuInfo.skuId].thumbnailUrl"></j>
                <v class="adg">
                    <v class="a0x">
                        <v class="d0">{{ activityInfo.goodsMap[skuInfo.goodsId].goodsName }}</v>
                        <v class="ax_" v-if="activityInfo.goodsMap[skuInfo.goodsId].skuMap[skuInfo.skuId].selectSkuName">
                            {{ activityInfo.goodsMap[skuInfo.goodsId].skuMap[skuInfo.skuId].selectSkuName }}
                        </v>
                        <v class="hdl" v-if="activityInfo.buyPercent > 0">“{{ activityInfo.buyPercent }}%的团员顺手买过”</v>
                    </v>
                    <v class="e9-">
                        <wg
                            :afterDiscountPriceYuan="activityInfo.afterDiscountPriceYuan"
                            :fontSizeRpx="28"
                            :orderPriceYuan="activityInfo.orderPriceYuan"
                            :skuPrice="activityInfo.goodsMap[skuInfo.goodsId].skuMap[skuInfo.skuId].skuPrice"
                        ></wg>
                        <v class="hdm">包邮</v>
                    </v>
                </v>
                <v class="dyu">
                    <m :select="isSelected"></m>
                </v>
            </e>
            <v class="e22">
                <gh
                    @click="mH($event, { elSn: trackingInfo && trackingInfo.BUY_ONE_MORE_PROMOTION_BAR })"
                    @impr="onImpr($event, { elSn: trackingInfo && trackingInfo.BUY_ONE_MORE_PROMOTION_BAR })"
                    :data-el-sn="trackingInfo && trackingInfo.BUY_ONE_MORE_PROMOTION_BAR"
                    :displayPromotionList="activityInfo.displayPromotionList"
                    :totalPromotionPriceYuan="activityInfo.totalPromotionPriceYuan"
                ></gh>
            </v>
        </v>
    </view>
</template>

<script>
import m from '../../e/b4/c/a';
import j from '../../e/b6/b';
import __wtu_imp_e from '../../e/b1/b';
import gh from './nf';
import wg from './nh';
import a from '../../e/bv/e';
var i = require('../../c');
require('../../n/bh/a');
(0, i.p)({
    p: {
        skuInfo: [
            3,
            {},
            function (i, t) {
                if ((null == i ? void 0 : i.skuId) && (null == i ? void 0 : i.skuId) !== (null == t ? void 0 : t.skuId) && (null == t ? void 0 : t.skuId)) {
                    this.mG();
                }
            }
        ],
        activityInfo: [3, {}],
        isSelected: [2, false],
        trackingInfo: [3, {}],
        showSwitchBtn: [2, false]
    },
    d: {
        showPromotionDetail: false
    },
    lifetimes: {
        attached() {
            this.toggleSelect = (0, i.bX)(this.toggleSelect, 200);
        }
    },
    m: {
        toggleSelect() {
            var { trackingInfo: i } = this;
            if (null == i ? void 0 : i.BUY_ONE_MORE_SELECTOR) {
                this.$click({
                    page_el_sn: i.BUY_ONE_MORE_SELECTOR,
                    extParams: this.mI()
                });
            }
            this.t('toggleSelect');
        },
        previewImg() {
            var t;
            var e;
            var s;
            var l;
            var { activityInfo: o, skuInfo: a } = this;
            var n =
                (null ===
                    (l =
                        null === (s = null === (e = null === (t = null == o ? void 0 : o.goodsMap) || void 0 === t ? void 0 : t[a.goodsId]) || void 0 === e ? void 0 : e.skuMap) ||
                        void 0 === s
                            ? void 0
                            : s[a.skuId]) || void 0 === l
                    ? void 0
                    : l.thumbnailUrl) || '';
            if (n) {
                i.w.previewImage({
                    current: n,
                    urls: [n]
                });
            }
        },
        handleSwitch() {
            var { trackingInfo: i } = this;
            if (null == i ? void 0 : i.BUY_ONE_MORE_SWITCH_BTN) {
                this.$click({
                    page_el_sn: i.BUY_ONE_MORE_SWITCH_BTN
                });
            }
            this.t('switch');
        },
        mG() {
            var i;
            null === (i = this.zpSelectComponent('#buyOneMoreObserver')) || void 0 === i || i.retachObserver();
        },
        onImpr(t) {
            var { elSn: e } = (0, i.g)(t);
            if (e) {
                this.$impr({
                    page_el_sn: e,
                    extParams: this.mI()
                });
            }
        },
        mH(t) {
            var { elSn: e } = (0, i.g)(t);
            if (e) {
                this.$click({
                    page_el_sn: e,
                    extParams: this.mI()
                });
            }
        },
        mI() {
            var { skuInfo: i } = this;
            return {
                activity_no: i.activityNo,
                goods_id: i.goodsId,
                sku_id: i.skuId
            };
        }
    }
});
</script>
<style>
.hdh {
    background-color: #fff;
    width: 100%;
}
.hdh .e22 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding-bottom: 32rpx;
}
.fo {
    height: 78rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.fo,
.fo .a27 {
    align-items: center;
    display: flex;
}
.fo .hdi {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c9bd.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 122rpx;
}
.fo .fl {
    background-color: rgba(0, 0, 0, 0.08);
    height: 30rpx;
    margin: 0 14rpx;
    width: 2rpx;
}
.fo .h {
    border-radius: 4rpx;
    display: block;
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.fo .j {
    max-width: 224rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .flv .hdk,
.fo .hdj,
.fo .j {
    color: #9c9c9c;
    font-size: 28rpx;
}
.fo .flv .hdk {
    align-items: center;
    display: flex;
    height: 78rpx;
    line-height: 1;
}
.fo .flv .dzj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/01e3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.r5 {
    align-items: stretch;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx 32rpx;
}
.r5 .fj {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 152rpx;
    overflow: hidden;
    width: 152rpx;
}
.r5 .adg {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
    margin-left: 16rpx;
    overflow: hidden;
}
.r5 .adg .a0x .d0 {
    color: #15141c;
    font-size: 28rpx;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.r5 .adg .a0x .ax_ {
    color: #9c9c9c;
}
.r5 .adg .a0x .ax_,
.r5 .adg .a0x .hdl {
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.r5 .adg .a0x .hdl {
    color: #ff6722;
}
.r5 .adg .e9- {
    align-items: center;
    display: flex;
    margin-top: 16rpx;
}
.r5 .adg .e9- .hdm {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.4);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 22rpx;
    height: 28rpx;
    line-height: 1;
    margin-left: 8rpx;
    width: 52rpx;
}
.r5 .adg .e9- .hdm,
.r5 .dyu {
    display: flex;
    justify-content: center;
}
.r5 .dyu {
    flex-direction: column;
    flex-shrink: 0;
    margin-left: 28rpx;
}
</style>
