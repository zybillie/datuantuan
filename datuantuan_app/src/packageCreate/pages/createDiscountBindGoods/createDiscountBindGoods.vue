<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="context.pageTitle"></el>
            <v class="sticky-area" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx;'">
                <v @tap.native="searchClickTrack" class="t7">
                    <eg doesLiveSearch @onSearch="handleSearch" exClsSearchClass="du4" placeholder="搜索商品名称、规格" placeholderStyle="color: #9c9c9c"></eg>
                </v>
                <v class="d5t" v-if="searchGoodsIndexList.length">
                    <v class="d5u">选择不参与{{ context.discountName }}的商品</v>
                    <v class="d5v">新添加的商品默认参与{{ context.discountName }}</v>
                </v>
            </v>
            <v class="a4i">
                <v class="d5w" v-if="searchGoodsIndexList.length">
                    <v @tap.native="handleSelect($event, { idx })" class="dx8" :data-idx="idx" v-for="(idx, index) in searchGoodsIndexList" :key="index">
                        <v class="d5x">
                            <v :class="'ld ' + (goodsList[idx][context.ignoreKey] ? 'lz' : '')"></v>
                        </v>

                        <v class="abe">
                            <j externalClass="fj" :src="goodsList[idx].goodsCover"></j>
                            <v class="dd">
                                <v class="_a">{{ goodsList[idx].goodsName }}</v>
                                <v class="ai0" v-if="goodsList[idx].goodsDesc">{{ goodsList[idx].goodsDesc }}</v>
                                <v class="d5y">
                                    <v class="ep">
                                        <block v-if="goodsList[idx].priceInterval[0] !== goodsList[idx].priceInterval[1]">
                                            <v class="azy">¥</v>
                                            <v class="abf">{{ goodsList[idx].priceInterval[0] }}-{{ goodsList[idx].priceInterval[1] }}</v>
                                        </block>
                                        <block v-else-if="goodsList[idx].priceInterval[0]">
                                            <v class="azy">¥</v>
                                            <v class="abf">{{ goodsList[idx].priceInterval[0] }}</v>
                                        </block>
                                        <v class="abf" v-else>暂无</v>
                                    </v>
                                    <v class="d5z" v-if="goodsList[idx].skuText">¥{{ goodsList[idx].skuText }}</v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="tt" v-if="!searchGoodsIndexList.length">
                <bw hintText="暂无搜索结果" type="search"></bw>
            </v>
            <t deltaHeight="162"></t>
            <v class="dt1">
                <v class="pg">
                    <v @tap.native="submit" class="btn">确认({{ selectGoodsCount }})</v>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var s = require('../../$/a5');
var i = require('../../../c');
var o = require('../../c');
require('../../../n/bh/a');
var a = 4790128;
(0, s.p)({
    pageProperties: o.cd,
    mixins: [i.gf],
    data: {
        context: {
            ignoreKey: 'ignoreFullReduction',
            pageTitle: '满减商品设置',
            discountName: '满减优惠'
        },
        selectGoodsCount: 0,
        searchGoodsIndexList: [],
        goodsList: []
    },
    onLoad() {
        this.setup();
        this.$impr({
            page_el_sn: a
        });
        i.J.listen(104, (t) => {
            var e = (0, i.dB)((0, i.k)(t, 'goodsList') || []);
            var {
                context: { ignoreKey: s }
            } = this;
            this.setData({
                goodsList: e,
                searchGoodsIndexList: e.map((t, e) => e),
                selectGoodsCount: e.filter((t) => t[s]).length
            });
        });
    },
    setup() {
        this.discountType = this.$query.show_coupon || '';
        if (this.discountType === o.b0.multiple) {
            this.setData({
                context: {
                    ignoreKey: 'ignoreQuantityDiscount',
                    pageTitle: '折扣商品设置',
                    discountName: '多件多折优惠'
                }
            });
        }
    },
    onUnload() {
        i.J.cancel(104);
    },
    handleSearch(t) {
        var { value: s } = (0, i.g)(t);
        var { goodsList: a = [] } = this;
        var n = (s || '').trim().toLowerCase();
        this.setData({
            searchGoodsIndexList: (0, o.bs)(
                a.map((t, s) =>
                    e(
                        e({}, t),
                        {},
                        {
                            index: s
                        }
                    )
                ),
                n
            ).map((t) => {
                var { index: e } = t;
                return e;
            })
        });
    },
    handleSelect(e) {
        var { idx: s } = (0, i.g)(e);
        var {
            goodsList: o = [],
            selectGoodsCount: a = 0,
            context: { ignoreKey: n, discountName: r }
        } = this;
        var d = o[s][n];
        var c = d ? a - 1 : a + 1;
        if (c === o.length) {
            return this.$showToast({
                title: '至少保留一件商品参与' + r
            });
        }
        this.setData(t(t({}, 'goodsList[' + s + '].' + n, !d), 'selectGoodsCount', c));
    },
    searchClickTrack() {
        this.$click({
            page_el_sn: a
        });
    },
    submit() {
        var {
            goodsList: t = [],
            selectGoodsCount: e = 0,
            context: { discountName: s }
        } = this;
        if (e === t.length) {
            return this.$showToast({
                title: '至少保留一件商品参与' + s
            });
        }
        this.$eventChannel.emit(105, {
            goodsList: (0, i.dB)(this.goodsList)
        });
        (0, i.dy)();
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.sticky-area {
    background-color: #fff;
    position: -webkit-sticky;
    position: sticky;
    z-index: 1;
}
.sticky-area .t7 .du4 {
    padding: 16rpx 32rpx;
}
.sticky-area .d5t {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    line-height: 1;
    padding: 16rpx 32rpx 32rpx;
}
.sticky-area .d5t .d5u {
    color: #151516;
    font-size: 32rpx;
}
.sticky-area .d5t .d5v {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 16rpx;
}
.d5w {
    background-color: #fff;
}
.dx8,
.dx8 .d5x {
    display: flex;
}
.dx8 .d5x {
    align-items: center;
    flex-shrink: 0;
    justify-content: center;
    width: 92rpx;
}
.dx8 .d5x .ld {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aa37.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.dx8 .d5x .ld.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0548.png.slim.png');
}
.dx8 .abe {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-grow: 1;
    padding: 32rpx 0;
}
.dx8 .abe .fj {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 168rpx;
    width: 168rpx;
}
.dx8 .abe .dd {
    flex-grow: 1;
    line-height: 1;
    margin-left: 16rpx;
}
.dx8 .abe .dd ._a {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    line-height: 40rpx;
    white-space: normal;
    word-break: break-all;
}
.dx8 .abe .dd ._a,
.dx8 .abe .dd .ai0 {
    max-width: 442rpx;
    overflow: hidden;
    text-overflow: ellipsis;
}
.dx8 .abe .dd .ai0 {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 6rpx;
    white-space: nowrap;
}
.dx8 .abe .dd .d5y {
    align-items: flex-end;
    display: flex;
    margin-top: 16rpx;
}
.dx8 .abe .dd .d5y .ep {
    align-items: flex-end;
    color: #ff6722;
    display: flex;
}
.dx8 .abe .dd .d5y .ep .azy {
    font-size: 24rpx;
    font-weight: 700;
    line-height: 28rpx;
}
.dx8 .abe .dd .d5y .ep .abf {
    font-family: ktt-number;
    font-size: 32rpx;
}
.dx8 .abe .dd .d5y .d5z {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-left: 4rpx;
}
.dx8:last-of-type .abe {
    border-bottom: none;
}
.dt1 {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
}
.dt1 .pg {
    padding: 24rpx;
}
.dt1 .pg .btn {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
}
.tt {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
</style>
