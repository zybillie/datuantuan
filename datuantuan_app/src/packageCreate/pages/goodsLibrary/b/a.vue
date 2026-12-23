<template>
    <view>
        <v @tap.native="handleChoose" :class="'a0v ' + (info.existInChainStatus ? 'hpe' : '') + ' ' + (highLight ? 'ajo' : '')">
            <v class="left">
                <v class="vr">
                    <m :disabled="GOODS_MATERIAL_TYPE.SYNCHRONIZE === info.goodsMaterialType && info.existInChainStatus" :select="choosedGoodsListMap[info.materialId]"></m>
                </v>
            </v>
            <v class="right">
                <v class="gk">
                    <v class="a0w">
                        <j externalClass="sk" mode="aspectFill" :src="info.goodsCover || info.imageUrls[0] || defaultGoodsImg"></j>
                        <text class="dpi" v-if="info.existInChainStatus">{{ info.existInChainStatus }}</text>
                        <v class="hpa" v-if="GOODS_MATERIAL_TYPE.SYNCHRONIZE === info.goodsMaterialType">库存同步</v>
                    </v>
                    <v class="dd">
                        <v class="j2" v-if="info.goodsName">{{ info.goodsName || '' }}</v>
                        <v class="dsl" v-if="info.skuInfoList">
                            <v class="d9d" v-for="(item, index) in info.skuInfoList" :key="index">
                                <text class="d-_" v-if="item.parentName && item.parentName !== '默认规格'">{{ item.parentName }}：</text>

                                <text class="ag5">{{ item.specs }}</text>
                            </v>
                        </v>
                        <v class="agp">库存：{{ info.quantityType === 1 ? '不限' : info.totalQuantity || 0 }}</v>
                        <block v-if="GOODS_MATERIAL_TYPE.SYNCHRONIZE === info.goodsMaterialType">
                            <v class="hpb">可售库存：{{ info.quantityType === 1 ? '不限' : info.remainQuantity || 0 }}</v>
                            <v class="hpc" v-if="info.quantityType !== 1 && (info.remainQuantity || 0) <= 0">该商品已售罄，请及时补充库存</v>
                            <v class="hpc" v-else-if="info.hasSoldOutPartSku">部分规格已售罄，请及时补充库存</v>
                        </block>
                        <v class="ct1">
                            <v class="tm">
                                <text class="au_">￥</text>
                                <text class="ep" v-if="info.minPriceYuan === info.maxPriceYuan">{{ info.minPriceYuan }}</text>
                                <text class="ep" v-else>{{ info.minPriceYuan }}-{{ info.maxPriceYuan }}</text>
                                <text class="_z" v-if="info.marketPriceYuan">{{ info.marketPriceYuan }}</text>
                            </v>
                        </v>
                        <v class="e1j" v-if="!noEditBtns">
                            <v @tap.native.stop.prevent="handleCopy" class="bm1">
                                <v class="d4">复制</v>
                            </v>
                            <v @tap.native.stop.prevent="handleEdit" class="bm1">
                                <v class="d4">编辑</v>
                            </v>
                            <v @tap.native.stop.prevent="handleDelete" class="bm1">
                                <v class="d4">删除</v>
                            </v>
                        </v>
                        <v class="hpd" v-else></v>
                    </v>
                </v>
            </v>
        </v>
        <an id="_wxModal"></an>
    </view>
</template>

<script>
import an from '../../../../e/ep/b';
import m from '../../../../e/b4/c/a';
import j from '../../../../e/b6/b';
import a from '../../../../e/bv/e';
var o = require('../../../../c');
var t = require('../../../c');
require('../../../../n/bh/a');
(0, o.p)({
    p: {
        info: [3, {}],
        choosedGoodsListMap: [3, {}],
        noEditBtns: [2, false],
        index: [1, 0],
        highLight: [2, false]
    },
    d: {
        GOODS_MATERIAL_TYPE: t.h,
        defaultGoodsImg: (0, o.ed)()
    },
    m: {
        handleChoose() {
            var {
                info: { existInChainStatus: n, hadImported: e, goodsMaterialType: i }
            } = this;
            if (i !== t.h.SYNCHRONIZE || (!n && !e)) {
                this.t('onGoodsChoose', {
                    info: this.info
                });
            } else {
                (0, o.h)({
                    title: '库存同步商品不可重复导入'
                });
            }
        },
        handleDelete: (0, o._)(function () {
            var that = this;
            var {
                info: { goodsMaterialType: e, hasQuantitySyncRelation: i }
            } = that;
            return (0, o.D)(function () {
                return e === t.h.SYNCHRONIZE && i
                    ? (0, o.f)(
                          o.w.showModal({
                              title: '确认删除',
                              content: '该商品为库存同步商品，若删除该商品则团购内的商品会被被重置为库存不限。',
                              cancelText: '再想想',
                              confirmText: '确认删除',
                              cancelColor: '#9C9C9C',
                              confirmColor: '#07C160'
                          }),
                          function (o) {
                              if (o.confirm) {
                                  that.handleDeleteConfirm();
                              }
                          }
                      )
                    : (0, o.f)(
                          that.$showModal({
                              title: '确认从商品库删除此商品吗？',
                              content: '已经发布此商品的团购不受影响'
                          }),
                          function (o) {
                              if (null == o ? void 0 : o.confirm) {
                                  that.handleDeleteConfirm();
                              }
                          }
                      );
            });
        }),
        handleEdit() {
            this.t('onGoodsEdit', {
                info: this.info
            });
        },
        handleCopy() {
            var { info: o, index: t } = this;
            this.t('onCopy', {
                info: o,
                index: t
            });
        },
        handleDeleteConfirm() {
            this.t('onGoodsDelete', {
                info: this.info
            });
        }
    }
});
</script>
<style>
.a0v {
    align-items: flex-start;
    display: flex;
    padding: 32rpx 24rpx 0;
}
.a0v.ajo {
    background: rgba(7, 193, 96, 0.04);
}
.a0v .left {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    height: 168rpx;
}
.a0v .left .vr {
    border-radius: 100%;
    height: 36rpx;
    width: 36rpx;
}
.a0v .right {
    flex-grow: 1;
    margin-left: 28rpx;
}
.a0v .gk {
    border-bottom: 1px solid #f4f4f4;
    display: flex;
}
.a0v .gk .a0w {
    flex-shrink: 0;
    height: 168rpx;
    overflow: hidden;
    position: relative;
    width: 168rpx;
}
.a0v .gk .hpa {
    background-color: rgba(0, 0, 0, 0.4);
    border-bottom-left-radius: 4rpx;
    bottom: 0;
    height: 40rpx;
    line-height: 40rpx;
    right: 0;
}
.a0v .gk .dpi,
.a0v .gk .hpa {
    border-bottom-right-radius: 4rpx;
    color: #fff;
    font-size: 24rpx;
    left: 0;
    position: absolute;
    text-align: center;
}
.a0v .gk .dpi {
    background-color: var(--theme-color-green, #07c160);
    border-top-left-radius: 4rpx;
    height: 32rpx;
    line-height: 32rpx;
    padding: 0 4rpx;
    top: 0;
}
.a0v .gk .sk {
    border-radius: 4rpx;
    display: block;
    flex-shrink: 0;
    height: 168rpx;
    overflow: hidden;
    width: 168rpx;
}
.a0v .gk .dd {
    flex-grow: 1;
    height: 100%;
    margin-left: 24rpx;
    position: relative;
}
.a0v .gk .dd .j2 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 28rpx;
    line-height: 40rpx;
    max-height: 80rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 268rpx;
    word-break: break-all;
}
.a0v .gk .dd .dsl {
    margin-top: 14rpx;
    width: 268rpx;
}
.a0v .gk .dd .dsl .d9d {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-wrap: wrap;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 6rpx;
}
.a0v .gk .dd .dsl .d9d,
.a0v .gk .dd .dsl .d9d .d-_ {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.a0v .gk .dd .dsl .d9d .d-_ {
    flex-shrink: 0;
    max-width: 134rpx;
}
.a0v .gk .dd .dsl .d9d .ag5 {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 134rpx;
}
.a0v .gk .dd .agp,
.a0v .gk .dd .hpb {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.a0v .gk .dd .agp {
    margin-top: 14rpx;
}
.a0v .gk .dd .hpb {
    margin-top: 8rpx;
}
.a0v .gk .dd .hpc {
    color: #ff6722;
    font-size: 24rpx;
    line-height: 28rpx;
    margin-top: 16rpx;
}
.a0v .gk .dd .ct1 {
    align-items: flex-end;
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 16rpx;
}
.a0v .gk .dd .ct1 .tm {
    color: #ff6722;
    font-size: 0;
    font-weight: 700;
    line-height: 1;
    max-width: 268rpx;
}
.a0v .gk .dd .ct1 .au_ {
    font-size: 28rpx;
}
.a0v .gk .dd .ct1 .ep {
    font-size: 36rpx;
    max-width: 140rpx;
}
.a0v .gk .dd .ct1 ._z {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    margin-left: 8rpx;
    text-decoration: line-through;
}
.a0v .e1j {
    color: var(--theme-color-green, #07c160);
    line-height: 1;
    margin-left: -20rpx;
    padding: 24rpx 0 44rpx;
}
.a0v .e1j,
.a0v .e1j .bm1 {
    align-items: center;
    display: flex;
}
.a0v .e1j .bm1 {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
    padding: 0 20rpx;
    white-space: nowrap;
}
.a0v .e1j .bm1:last-child {
    border: none;
    margin-right: 0;
}
.a0v .e1j .bm1 .d4 {
    color: #58595b;
    font-size: 26rpx;
}
.a0v .hpd {
    height: 32rpx;
}
.hpe {
    background: #f2fcf7;
}
</style>
