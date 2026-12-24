<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goods-item-detail" v-if="false">
            <v @tap.native="chooseGoodsById($event, { goodsId })" class="h_c" :data-goods-id="goodsId">
                <v class="eii" :style="isGray ? 'opacity:0.55' : ''">
                    <g lazyLoad externalClass="fj" mode="aspectFill" resizeMaxWidth="372" :src="imgUrl" :watermark="watermark"></g>
                </v>
                <v class="agc">
                    <v class="d0" :style="isGray ? 'color:#9C9C9C' : ''">{{ goodsName }}</v>
                    <v class="qb" :style="isGray ? 'color:#9C9C9C' : ''">
                        <v class="cke">
                            ¥
                            <text>{{ fmtPrice }}</text>
                            <text class="h_d" v-if="!isOnePrice">起</text>
                        </v>
                    </v>
                </v>
            </v>
        </block>
        <v :class="'feature-goods-entry ' + (totalGoodsCnt >= 2 ? 'eih' : '')">
            <v class="h_e" v-if="totalGoodsCnt <= 1">
                <v class="a61">
                    <!-- parse <template is="goods-item-detail" :data="...goodsList[0],watermark:watermark,isGray:isGray"></template> -->
                    <block name="goods-item-detail">
                        <v @tap.native="chooseGoodsById($event, { goodsId })" class="h_c" :data-goods-id="goodsId">
                            <v class="eii" :style="isGray ? 'opacity:0.55' : ''">
                                <g lazyLoad externalClass="fj" mode="aspectFill" resizeMaxWidth="372" :src="imgUrl" :watermark="watermark"></g>
                            </v>
                            <v class="agc">
                                <v class="d0" :style="isGray ? 'color:#9C9C9C' : ''">{{ goodsName }}</v>
                                <v class="qb" :style="isGray ? 'color:#9C9C9C' : ''">
                                    <v class="cke">
                                        ¥
                                        <text>{{ fmtPrice }}</text>
                                        <text class="h_d" v-if="!isOnePrice">起</text>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </block>
                </v>
                <v @tap.native="selectGoods" class="t">
                    <text>本团商品</text>
                    <g src="https://promotion.pddpic.com/promo/ktt/wx/4747.png.slim.png"></g>
                </v>
            </v>
            <v :class="'h_f ' + (totalGoodsCnt > 2 ? 'h_i' : '')" v-else-if="totalGoodsCnt <= 5">
                <v :class="'d5w ' + (totalGoodsCnt === 2 ? 'h_g' : '')">
                    <v class="h_h">
                        <!-- parse <template is="goods-item-detail" :data="...item,watermark:watermark,isGray:isGray" v-for="(item,index) in (goodsList)" :key="index"></template> -->
                        <block name="goods-item-detail" v-if="false" v-for="(item, index) in goodsList" :key="index">
                            <v @tap.native="chooseGoodsById($event, { goodsId })" class="h_c" :data-goods-id="goodsId">
                                <v class="eii" :style="isGray ? 'opacity:0.55' : ''">
                                    <g lazyLoad externalClass="fj" mode="aspectFill" resizeMaxWidth="372" :src="imgUrl" :watermark="watermark"></g>
                                </v>
                                <v class="agc">
                                    <v class="d0" :style="isGray ? 'color:#9C9C9C' : ''">{{ goodsName }}</v>
                                    <v class="qb" :style="isGray ? 'color:#9C9C9C' : ''">
                                        <v class="cke">
                                            ¥
                                            <text>{{ fmtPrice }}</text>
                                            <text class="h_d" v-if="!isOnePrice">起</text>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </block>
                    </v>
                </v>
                <v @tap.native="selectGoods" class="t">
                    <text>本团商品</text>
                    <g src="https://promotion.pddpic.com/promo/ktt/wx/4747.png.slim.png"></g>
                </v>
            </v>
            <v class="eij" v-else>
                <v class="d5w">
                    <v class="d8v">
                        <v
                            @tap.native="chooseGoodsById($event, { goodsId: item.goodsId })"
                            class="eii"
                            :data-goods-id="item.goodsId"
                            :style="isGray ? 'opacity:0.55' : ''"
                            v-for="(item, index) in goodsList"
                            :key="index"
                        >
                            <g lazyLoad externalClass="fj" mode="aspectFill" resizeMaxWidth="372" :src="item.imgUrl" :watermark="watermark"></g>
                        </v>
                    </v>
                </v>
                <v @tap.native="selectGoods" class="t">
                    <text>本团商品</text>
                    <g src="https://promotion.pddpic.com/promo/ktt/wx/4747.png.slim.png"></g>
                </v>
            </v>
            <v class="hb6" v-if="isGray">
                <g lazyLoad externalClass="hb7" :src="imgUtil.getCDNImgURL(isStopped ? 'wx/20f2' : 'wx/c715')"></g>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var t = require('../../../../c');
require('../../../../n/bh/a');
(0, t.p)({
    p: {
        goodsList: [4, []],
        totalGoodsCnt: [1, 0],
        isB: [2, false],
        showAddEntry: [2, false],
        watermark: [3, {}],
        captainUserNo: [0, ''],
        isStopped: [2, false],
        activityIsSoldOut: [2, false]
    },
    observer: null,
    observers: {
        'isStopped,activityIsSoldOut': function (t, s) {
            this.s({
                isGray: t || s
            });
        }
    },
    attached() {
        this.aed();
        var { isB: t } = this;
        if (!t) {
            this.$impr({
                page_el_sn: 4678731
            });
        }
    },
    detached() {
        this.disconnect();
    },
    d: {
        topGoods: [],
        isGray: false
    },
    m: {
        chooseGoodsById(s) {
            var { isB: e, captainUserNo: i } = this;
            var { goodsId: o } = (0, t.g)(s);
            this.$click({
                page_el_sn: e ? t.a1.VIEW_GOODS_BY_TOP_SELECT : 4678732
            });
            if (this.tq()) {
                this.t('chooseGoodsById', {
                    goodsId: o,
                    entry: 'topQuickList'
                });
                if (i) {
                    (0, t.cr)(i);
                }
            }
        },
        selectGoods() {
            var { isB: s } = this;
            this.$click({
                page_el_sn: s ? t.a1.VIEW_GOODS_LIST_BY_TOP_SELECT : 4678733
            });
            if (this.tq()) {
                this.t('selectGoods');
            }
        },
        tq() {
            var { goodsList: s } = this;
            return (
                !(!s || !s.length) ||
                ((0, t.h)({
                    title: '商品加载中，请稍后'
                }),
                false)
            );
        },
        aed() {
            var { navBarHeight: s } = (0, t.H)();
            this.observer = this.createIntersectionObserver({});
            this.observer
                .relativeToViewport({
                    top: -s,
                    bottom: 64
                })
                .observe('.feature-goods-entry', (t) => {
                    var { intersectionRatio: s } = t || {};
                    s > 0 ? this.t('onInViewPort') : this.t('onViewPortLeave');
                });
        },
        disconnect() {
            this.observer.disconnect();
            this.observer = null;
        }
    }
});
</script>
<style>
.feature-goods-entry {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 128rpx;
    padding: 24rpx 0 24rpx 24rpx;
    position: relative;
    width: 686rpx;
}
.feature-goods-entry.eih {
    padding-right: 0;
}
.feature-goods-entry .hb6 {
    bottom: 0;
    display: flex;
    position: absolute;
    right: 0;
}
.feature-goods-entry .hb6 .hb7 {
    height: 96rpx;
    width: 96rpx;
}
.feature-goods-entry .t {
    align-items: center;
    border-left: 1px solid rgba(0, 0, 0, 0.06);
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    height: 90rpx;
    justify-content: center;
    width: 108rpx;
}
.feature-goods-entry .t text {
    color: #58595b;
    display: block;
    font-size: 26rpx;
    line-height: 30rpx;
    margin-bottom: 4rpx;
    text-align: center;
    width: 60rpx;
}
.feature-goods-entry .t image {
    display: block;
    height: 24rpx;
    width: 24rpx;
}
.feature-goods-entry .eii {
    border-radius: 8rpx;
    height: 80rpx;
    overflow: hidden;
    position: relative;
    width: 80rpx;
}
.feature-goods-entry .eii .fj {
    height: 80rpx;
    width: 80rpx;
}
.feature-goods-entry .h_c {
    align-items: center;
    display: flex;
}
.feature-goods-entry .h_c .d0 {
    color: #151516;
    font-size: 26rpx;
    height: 32rpx;
    line-height: 32rpx;
    overflow: hidden;
    white-space: normal;
}
.feature-goods-entry .h_c .qb {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-family: ktt-number;
    font-size: 24rpx;
    justify-content: space-between;
    line-height: 24rpx;
}
.feature-goods-entry .h_c .qb text {
    font-size: 30rpx;
    line-height: 30rpx;
}
.feature-goods-entry .h_c .qb .h_d {
    font-size: 26rpx;
    position: relative;
    top: -1rpx;
}
.feature-goods-entry .h_c .qb .cke {
    position: relative;
    top: 1px;
}
.feature-goods-entry .h_c .agc {
    display: flex;
    flex-direction: column;
    height: 80rpx;
    justify-content: space-between;
    margin-left: 12rpx;
}
.feature-goods-entry .h_e {
    align-items: center;
    display: flex;
}
.feature-goods-entry .h_e .a61 {
    flex-grow: 1;
    height: 80rpx;
}
.feature-goods-entry .h_e .d0 {
    max-width: 436rpx;
}
.feature-goods-entry .h_e .agc {
    flex-grow: 1;
}
.feature-goods-entry .h_f {
    align-items: center;
    display: flex;
}
.feature-goods-entry .h_f .d5w {
    -webkit-overflow-scrolling: touch;
    flex-grow: 1;
    height: 80rpx;
    overflow-x: scroll;
    overflow-y: hidden;
    padding-right: 24rpx;
}
.feature-goods-entry .h_f .d5w.h_g {
    overflow: hidden;
}
.feature-goods-entry .h_f .h_c {
    flex-shrink: 0;
    margin-right: 20rpx;
}
.feature-goods-entry .h_f .h_c:last-child {
    margin-right: 0;
}
.feature-goods-entry .h_f .h_h {
    display: inline-flex;
}
.feature-goods-entry .h_f .agc {
    width: 170rpx;
}
.feature-goods-entry .h_f .qb {
    max-width: 170;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.feature-goods-entry .h_f.h_i .agc {
    width: 138rpx;
}
.feature-goods-entry .eij {
    align-items: center;
    display: flex;
}
.feature-goods-entry .eij .d8v {
    display: inline-flex;
}
.feature-goods-entry .eij .d5w {
    -webkit-overflow-scrolling: touch;
    flex-grow: 1;
    overflow-x: scroll;
    padding-right: 24rpx;
}
.feature-goods-entry .eij .eii {
    flex-shrink: 0;
    height: 80rpx;
    margin-right: 20rpx;
    width: 80rpx;
}
.feature-goods-entry .eij .eii:last-child {
    margin-right: 0;
}
@import '@/pages/c/a/j/a.css';
</style>
