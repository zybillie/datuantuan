<template>
    <view>
        <v class="bso" v-if="goodsInfo.skuIdList.length > 1" v-for="(item, index) in goodsInfo.categoryList" :key="index">
            <v class="bwk">{{ item }}</v>

            <v class="bwl">
                <button
                    @tap="handleSelectSku"
                    :class="'a-i ' + (specItem.isSelected ? 'lz' : '')"
                    :data-category="item"
                    :data-index="specIndex"
                    :disabled="specItem.isDisabled"
                    v-for="(specItem, specIndex) in targetCategoryListMap[item]"
                    :key="specIndex"
                >
                    {{ specItem.name }}
                </button>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var a = require('./mw.js');
function r(e) {
    var { skuList: a } = e;
    try {
        var { minPrice: r, maxPrice: i, isOnePrice: s } = (0, t.eJ)(a);
        return s ? t.N.price(r, 100) : t.N.price(r, 100) + '-' + t.N.price(i, 100);
    } catch (a) {
        console.log('CatchClause', a);
        console.log('CatchClause', a);
        (0, t.aJ)({
            e: a,
            msg: 'getSkuPriceText fail'
        });
    }
    return '';
}
(0, t.p)({
    p: {
        show: [
            2,
            false,
            function (e, t) {
                if (e && e !== t) {
                    this.initData({
                        targetSelectSpecMap: {}
                    });
                }
            }
        ],
        selectedSkuId: [
            1,
            0,
            function () {
                var { show: e, selectedSkuId: t } = this;
                if (e && t) {
                    this.initData({
                        targetSelectSpecMap: {}
                    });
                }
            }
        ],
        skuMap: [3, {}],
        goodsInfo: [3, {}],
        isB: [2, false]
    },
    d: {
        targetCategoryListMap: {},
        targetSelectSpecMap: {}
    },
    m: {
        initData(i) {
            var { selectedSkuId: s = this.selectedSkuId, targetSelectSpecMap: d = this.targetSelectSpecMap } = i;
            var {
                skuMap: c,
                goodsInfo: { categoryListMap: l = {}, categoryList: p, fmtPrice: n, imgUrl: u, skuIdList: o, goodsCover: v },
                isB: g
            } = this;
            var S = (0, a.g)({
                skuIdList: o,
                skuMap: c,
                isB: g
            });
            if (s) {
                var { parentNameMap: I, thumbUrl: k, priceInYuan: m, groupPrice: h } = c[s];
                var M = {};
                Object.keys(l).map((t) => {
                    var a = S.filter((e) =>
                        p
                            .filter((e) => e !== t)
                            .every((t) => {
                                var a;
                                var r;
                                return I[t].specId === (null === (r = null === (a = c[e]) || void 0 === a ? void 0 : a.parentNameMap[t]) || void 0 === r ? void 0 : r.specId);
                            })
                    ).map((e) => {
                        var a;
                        var r;
                        return null === (r = null === (a = c[e]) || void 0 === a ? void 0 : a.parentNameMap[t]) || void 0 === r ? void 0 : r.specId;
                    });
                    M[t] = l[t].map((r) =>
                        e(
                            e({}, r),
                            {},
                            {
                                isSelected: I[t].specId === r.specId,
                                isDisabled: !a.some((e) => r.specId === e)
                            }
                        )
                    );
                });
                this.s({
                    targetCategoryListMap: M,
                    targetSelectSpecMap: Object.keys(I).reduce((e, t) => ((e[t] = I[t].specId), e), {})
                });
                var f = t.N.price(h || 0, 100);
                this.t('onSelectedSkuIdChange', {
                    selectedSkuId: s,
                    targetSkuImage: k || u || '',
                    skuPriceText: m,
                    groupPriceInYuan: f,
                    selectedSkusText: p.length ? '已选择：' + p.map((e) => I[e].name).join(' ') : ''
                });
            } else {
                var y = {};
                Object.keys(l).map((t) => {
                    var a = S.filter((e) =>
                        p
                            .filter((e) => e !== t && d[e])
                            .every((t) => {
                                var a;
                                var r;
                                return d[t] === (null === (r = null === (a = c[e]) || void 0 === a ? void 0 : a.parentNameMap[t]) || void 0 === r ? void 0 : r.specId);
                            })
                    ).map((e) => {
                        var a;
                        var r;
                        return null === (r = null === (a = c[e]) || void 0 === a ? void 0 : a.parentNameMap[t]) || void 0 === r ? void 0 : r.specId;
                    });
                    y[t] = l[t].map((r) =>
                        e(
                            e({}, r),
                            {},
                            {
                                isSelected: d[t] === r.specId,
                                isDisabled: !a.some((e) => r.specId === e)
                            }
                        )
                    );
                });
                this.s({
                    targetCategoryListMap: y,
                    targetSelectSpecMap: d
                });
                this.t('onSelectedSkuIdChange', {
                    selectedSkuId: '',
                    targetSkuImage: v || (o.length && c[o[0]].thumbUrl) || (0, t.ed)(),
                    skuPriceText: n || r(o.map((e) => c[e])),
                    selectedSkusText: p.length ? '未选择：' + p.filter((e) => !d[e]).join(' ') : ''
                });
            }
        },
        handleSelectSku(a) {
            var r;
            var that = this;
            var { index: s, category: d } = (0, t.g)(a);
            var {
                targetCategoryListMap: c,
                targetSelectSpecMap: l,
                skuMap: p,
                goodsInfo: { skuIdList: n, categoryList: u }
            } = this;
            var o = null === (r = c[d]) || void 0 === r ? void 0 : r[s];
            if (o && !o.isDisabled) {
                var v = e({}, l);
                o.isSelected ? delete v[d] : (v[d] = o.specId);
                var g = Object.keys(v);
                if (g.length === u.length) {
                    for (
                        var S,
                            I = function (e) {
                                if (
                                    g.every((t) => {
                                        var a;
                                        var r;
                                        return v[t] === (null === (r = null === (a = p[n[e]]) || void 0 === a ? void 0 : a.parentNameMap[t]) || void 0 === r ? void 0 : r.specId);
                                    })
                                ) {
                                    return {
                                        v: that.initData({
                                            selectedSkuId: n[e]
                                        })
                                    };
                                }
                            },
                            k = 0,
                            m = n.length;
                        k < m;
                        k++
                    ) {
                        if ((S = I(k))) {
                            return S.v;
                        }
                    }
                    this.$errorV2({
                        name: 'no_target_sku_select',
                        data: {
                            skuIdList: n,
                            nextTargetSelectSpecList: g,
                            skuMapList: n.map((e) => p[e])
                        },
                        errorCode: 17728201
                    });
                } else {
                    this.initData({
                        selectedSkuId: '',
                        targetSelectSpecMap: v
                    });
                }
            }
        }
    }
});
</script>
<style>
.bso {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    margin-left: 32rpx;
    padding: 32rpx 8rpx 32rpx 0;
    width: calc(100% - 32rpx);
}
.bso .bwk {
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    line-height: calc(28rpx * var(--ktt-font-scale, 1));
}
.bso .bwl {
    display: flex;
    flex-wrap: wrap;
}
.bso .bwl .a-i {
    background: #f2f2f2;
    border-radius: 8rpx;
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    height: calc(58rpx * var(--ktt-font-scale, 1));
    line-height: calc(58rpx * var(--ktt-font-scale, 1));
    margin: 20rpx 20rpx 0 0;
    padding: 0 calc(24rpx * var(--ktt-font-scale, 1));
}
.bso .bwl .a-i.lz {
    background: var(--theme-color-green, #07c160);
    color: #fff;
}
</style>
