<template>
    <view>
        <p show slow @close="close" title="批量设置">
            <v class="hqx" slot="body">
                <scroll-view scrollY class="hqy">
                    <v class="drj">
                        <v class="va">
                            选择规格
                            <text>(可多选)</text>
                        </v>
                        <v class="hqz" v-for="(item, index) in batchSkuInfoList" :key="index">
                            <v class="hq0">{{ item.parentName }}</v>

                            <v class="hq1">
                                <v @tap.native="handleSelectAll($event, { index })" :class="'hq2 ' + (item.isSelectAll ? 'arl' : '')" :data-index="index">全部</v>
                                <v
                                    @tap.native="G7($event, { index, subIndex })"
                                    :class="'hq2 ' + (subItem.isSelect && !item.isSelectAll ? 'arl' : '')"
                                    :data-index="index"
                                    :data-sub-index="subIndex"
                                    v-for="(subItem, subIndex) in item.specList"
                                    :key="subIndex"
                                >
                                    <v class="hq3">{{ subItem.name }}</v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="bf4"></v>
                    <v class="drj">
                        <v class="va">对已选规格批量设置</v>
                        <v class="aga">
                            <v class="bz0">价格</v>
                            <v class="by_">
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    class="dlx"
                                    :cursorSpacing="56"
                                    data-path="curBatchPrice"
                                    data-type="price"
                                    placeholder="请输入价格"
                                    placeholderClass="aam"
                                    type="digit"
                                    :value="curBatchPrice"
                                />
                                <text class="ep0">元</text>
                            </v>
                        </v>
                        <v class="aga" v-if="editConfig.showCostPrice && editConfig.canEditCostPrice">
                            <v class="bz0">成本价</v>
                            <v class="by_">
                                <input
                                    @blur="handleCostPriceBlur"
                                    @input="handleCostPriceInput"
                                    class="dlx"
                                    :cursorSpacing="56"
                                    data-path="curBatchCostPrice"
                                    placeholder="请输入成本价"
                                    placeholderClass="aam"
                                    type="digit"
                                    :value="curBatchCostPrice"
                                />
                                <text class="ep0">元</text>
                            </v>
                        </v>
                        <v class="aga" v-if="!disableEditQuantityMsg && editConfig.canEditQuantity">
                            <v class="bz0">库存</v>
                            <v class="by_ hq4">
                                <input
                                    @blur="Gb"
                                    @input="Gb"
                                    class="dlx"
                                    :cursorSpacing="56"
                                    placeholder="请输入库存"
                                    placeholderClass="aam"
                                    type="number"
                                    :value="curBatchQuantity"
                                />
                            </v>
                            <v @tap.native="G8($event, { path: 'curBatchUnLimit' })" class="hq5" data-path="curBatchUnLimit">
                                <m :select="curBatchUnLimit"></m>
                                <text>不限</text>
                            </v>
                        </v>
                        <v class="hq6" v-if="editConfig.canEditImage">
                            <v class="bz0">图片</v>
                            <v class="a-f">
                                <cr isRect @onImgChange.stop.prevent="G9" :data="curBatchImgUrl" :itemHeight="116" :itemWidth="116"></cr>
                            </v>
                        </v>
                    </v>
                    <block v-if="skuPropertyList.length">
                        <v class="bf4"></v>
                        <mv :goodsPropDataMp="goodsPropDataMp" id="skuPropertyFeatures" :skuPropertyList="skuPropertyList"></mv>
                    </block>
                </scroll-view>
                <v class="jr">
                    <v @tap.native="handleConfirm" class="btn">确定</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import cr from '../../../../e/by/a';
import __wtu_imp_t from '../../../../e/b4/a/a';
import m from '../../../../e/b4/c/a';
import mv from '../f/a';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var i = require('../../../../@babel/runtime/a');
var e = require('../../../../c');
require('../../../../n/bh/a');
var s = require('../../../c');
(0, e.p)({
    b: [e.s, s.cz],
    p: {
        quantitySynchronize: [2, false],
        batchSkuInfoList: [4, []],
        editConfig: [3, {}],
        disableEditQuantityMsg: [0, ''],
        skuPropertyList: [4, []],
        goodsPropDataMp: [3, {}]
    },
    d: {
        curBatchPrice: '',
        curBatchCostPrice: '',
        curBatchQuantity: '',
        curBatchUnLimit: false,
        curBatchImgUrl: {},
        GOODS_CATEGORTY_SCENE: s.dw
    },
    skuPropertyContent: null,
    lifetimes: {
        attached() {}
    },
    m: {
        handleSelectAll(t) {
            var { index: s } = (0, e.g)(t);
            var { batchSkuInfoList: c } = this;
            var { isSelectAll: r, specList: a } = (0, e.k)(c, '' + s) || {};
            r ||
                a.forEach((t) => {
                    t.isSelect = false;
                });
            this.s(i(i({}, 'batchSkuInfoList[' + s + '].specList', a), 'batchSkuInfoList[' + s + '].isSelectAll', !r));
        },
        G7(t) {
            var { index: s, subIndex: c } = (0, e.g)(t);
            var { batchSkuInfoList: r } = this;
            var a = (0, e.k)(r, s + '.specList') || [];
            var { isSelect: u } = a[c] || {};
            a[c].isSelect = !u;
            this.s(i(i({}, 'batchSkuInfoList[' + s + '].specList', a), 'batchSkuInfoList[' + s + '].isSelectAll', false));
        },
        Gb(t) {
            var { value: i } = (0, e.g)(t);
            var { totalQuantity: c, quantityType: r } = (0, s.u)(i);
            this.s({
                curBatchQuantity: 1 === r ? '' : c
            });
        },
        G8() {
            var { curBatchUnLimit: t, curBatchQuantity: i, quantitySynchronize: e } = this;
            e
                ? this.$showToast({
                      title: '库存同步商品不可设置为无限库存'
                  })
                : (this.s({
                      curBatchUnLimit: !t
                  }),
                  setTimeout(() => {
                      this.s({
                          curBatchQuantity: t ? i : ''
                      });
                  }, 200));
        },
        G9(t) {
            var { url: i } = (0, e.g)(t);
            this.s({
                curBatchImgUrl: {
                    url: i
                }
            });
        },
        handleConfirm() {
            var i;
            var { curBatchPrice: e, curBatchCostPrice: s, curBatchQuantity: c, curBatchUnLimit: r, curBatchImgUrl: a, batchSkuInfoList: u } = this;
            var h = u.map((e) => {
                if (e.isSelectAll) {
                    return e;
                }
                var s = (e.specList || []).filter((t) => t.isSelect);
                s.length || (i = true);
                return t(
                    t({}, e),
                    {},
                    {
                        specList: s
                    }
                );
            });
            if (i) {
                this.$showToast({
                    title: '请选择规格'
                });
            } else {
                var n = [];
                var l = this.G6();
                if (l) {
                    n = l.getSubmitData();
                }
                this.t('confirm', {
                    curBatchPrice: e,
                    curBatchCostPrice: s,
                    curBatchQuantity: c,
                    curBatchUnLimit: r,
                    curBatchImgUrl: a,
                    skuPropertyList: n,
                    selectSkuInfoList: h
                });
            }
        },
        G6() {
            this.skuPropertyContent || (this.skuPropertyContent = this.zpSelectComponent('#skuPropertyFeatures'));
            return this.skuPropertyContent;
        },
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.hqx {
    background: #fff;
}
.hqx .hqy {
    max-height: 60vh;
    width: 100%;
}
.hqx .bf4 {
    background: #f5f5f5;
    height: 24rpx;
    width: 100%;
}
.hqx .drj {
    padding: 32rpx;
}
.hqx .drj .va {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.hqx .drj .va text {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    margin-left: 8rpx;
}
.hqx .drj .hqz {
    align-items: flex-start;
    display: flex;
    margin-top: 24rpx;
}
.hqx .drj .hqz .hq0 {
    color: #151516;
    flex-shrink: 0;
    font-size: 28rpx;
    line-height: 34rpx;
    overflow: hidden;
    padding-top: 12rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 80rpx;
}
.hqx .drj .hqz .hq1 {
    display: flex;
    flex-wrap: wrap;
}
.hqx .drj .hqz .hq1 .hq2 {
    align-items: center;
    background: #f7f7f7;
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 58rpx;
    justify-content: center;
    line-height: 36rpx;
    margin-left: 14rpx;
    padding: 0 16rpx;
    width: 192rpx;
}
.hqx .drj .hqz .hq1 .hq2 .hq3 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hqx .drj .hqz .hq1 .hq2.arl {
    background: var(--theme-color-green, #07c160);
    color: #fff;
}
.hqx .drj .hqz .hq1 .hq2:nth-child(n + 4) {
    margin-top: 16rpx;
}
.hqx .drj .hqz .hq1 .hq2:nth-child(3n + 1) {
    margin-left: 0;
}
.hqx .drj .bz0 {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
    width: 108rpx;
}
.hqx .drj .aga {
    align-items: center;
    display: flex;
    margin-top: 24rpx;
}
.hqx .drj .aga .by_ {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    height: 66rpx;
    justify-content: space-between;
    padding: 0 16rpx;
    width: 578rpx;
}
.hqx .drj .aga .by_.hq4 {
    width: 446rpx;
}
.hqx .drj .aga .by_ .dlx {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 30rpx;
    height: 60rpx;
    line-height: 1;
    width: 500rpx;
}
.hqx .drj .aga .by_ .ep0 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
}
.hqx .drj .hq5 {
    align-items: center;
    display: flex;
    height: 64rpx;
    margin-left: 32rpx;
}
.hqx .drj .hq5 text {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.hqx .drj .hq6 {
    align-items: flex-start;
    display: flex;
    margin-top: 32rpx;
}
.hqx .drj .hq6 .a-f {
    height: 116rpx;
    width: 116rpx;
}
.jr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 702rpx;
}
.aam {
    color: #9c9c9c;
}
</style>
