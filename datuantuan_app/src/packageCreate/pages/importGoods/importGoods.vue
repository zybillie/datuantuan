<template>
    <view>
        <r style="display: contents">
            <el usePlace title="从团购导入商品"></el>
            <v class="d84">
                <v class="sticky-area" :style="'top: ' + kttHeader.navBarHeight + 'px'">
                    <v class="deb">仅支持导入近6个月发布团购内的商品，已导入的商品不支持再次导入</v>
                    <v class="t7">
                        <eg @onSearch="trySearch" exClsSearchClass="aea" placeholder="搜索商品名称" placeholderStyle="color: #9C9C9C"></eg>
                    </v>
                </v>
                <s
                    @loadMore="loadMoreList"
                    :hasMore="hasMore"
                    noMoreBgColor="transparent"
                    :noMoreText="goodsList.length > 1 ? '没有更多了' : ''"
                    :rootMargin="400"
                    v-if="goodsList && goodsList.length > 0"
                >
                    <block v-for="(item, index) in goodsList" :key="index">
                        <v @tap.native="handleSelectGoods($event, { idx: index })" class="abe" :data-idx="index">
                            <v class="d8_">
                                <m :select="item.select"></m>
                            </v>
                            <j externalClass="d8-" mode="aspectFill" :src="item.goodsCover || item.picUrlList[0] || defaultGoodsImg"></j>
                            <v class="d9a">
                                <v class="d9b">{{ item.goodsName }}</v>
                                <v class="d9c">{{ item.goodsSpec }}</v>
                                <v class="dsl" v-if="item.skuInfoList">
                                    <v class="d9d" v-for="(item, index1) in item.skuInfoList" :key="index1">
                                        <text class="ag5" v-if="item.parentName && item.parentName !== '默认规格'">{{ item.parentName }}:</text>

                                        <text class="ag5">{{ item.specs }}</text>
                                    </v>
                                </v>
                                <v class="agp">库存 {{ item.quantityType === 1 ? '不限' : item.totalQuantity || 0 }}</v>
                                <v class="ct1">
                                    <v class="tm">
                                        <text class="au_">￥</text>
                                        <text class="ep" v-if="item.minPriceYuan === item.maxPriceYuan">{{ item.minPriceYuan }}</text>
                                        <text class="ep" v-else>{{ item.minPriceYuan }}-{{ item.maxPriceYuan }}</text>
                                    </v>
                                </v>
                            </v>
                        </v>

                        <v class="d89">
                            <v class="h9"></v>
                        </v>
                    </block>
                </s>
                <v class="d7k" v-else>
                    <v class="gp"></v>
                    <v class="dl">
                        <v>暂无搜索结果哦</v>
                    </v>
                </v>
            </v>
            <v class="awb">
                <v class="d9e">
                    <v class="d9f">
                        <v class="d9g">
                            <text>添加到</text>
                            <picker @change="handleTabChange" headerText="请选择分类" :range="tabList" rangeKey="value" :value="selectTab.tabKey">
                                <text class="a0o">{{ selectTab.value }}</text>
                                <v class="x0"></v>
                            </picker>
                        </v>
                        <v class="tab-num">共{{ selectTotal }}件</v>
                    </v>
                    <v @tap.native="handleExecuteImport" class="d9h">确认添加</v>
                </v>
                <v class="a_4"></v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
require('../../../n/bh/a');
var s = require('../../c');
(0, a.p)({
    behaviors: [t.Z],
    pageProperties: s.cV,
    data: {
        goodsList: [],
        tabList: [],
        selectTab: {},
        hasMore: true,
        selectTotal: 0,
        defaultGoodsImg: (0, t.ed)()
    },
    pageNumber: 1,
    isFetching: false,
    realSearchText: '',
    selectedIds: [],
    onLoad() {
        this.fetchData();
        this.queryCategory();
    },
    queryCategory() {
        var { store: e = {} } = getApp();
        var { biz: t = {} } = e.getState && e.getState();
        var a = t.libraryTabList || [];
        this.setData({
            selectTab: a[a.length - 1],
            tabList: a
        });
    },
    fetchData: (0, t._)(function () {
        var that = this;
        that.pageNumber = 1;
        if (!that.isFetching) {
            that.isFetching = true;
            return (0, t.f)(
                (0, t.b)(
                    e(
                        e({}, s.cI),
                        {},
                        {
                            data: {
                                pageNumber: that.pageNumber,
                                pageSize: 10,
                                goodsNameLike: that.realSearchText || ''
                            }
                        }
                    )
                ),
                function (e) {
                    e = e || {};
                    var { goodsList: t, total: s } = e.result || {};
                    that.pageNumber++;
                    that.setData(
                        {
                            goodsList: t.map(that.formatGoods),
                            total: s
                        },
                        () => {
                            that.isFetching = false;
                        }
                    );
                }
            );
        }
    }),
    loadMoreList: (0, t._)(function () {
        var that = this;
        var { goodsList: i } = that;
        if (!that.isFetching) {
            that.isFetching = true;
            return (0, t.f)(
                (0, t.b)(
                    e(
                        e({}, s.cI),
                        {},
                        {
                            data: {
                                pageNumber: that.pageNumber,
                                pageSize: 10,
                                goodsNameLike: that.realSearchText || ''
                            }
                        }
                    )
                ),
                function (e) {
                    var { result: t = {} } = e || {};
                    var s = t.goodsList || [];
                    if (s && s.length > 0) {
                        that.pageNumber++;
                        that.setData(
                            {
                                goodsList: i.concat(s.map(that.formatGoods)),
                                hasMore: true
                            },
                            () => {
                                that.isFetching = false;
                            }
                        );
                    } else {
                        that.setData(
                            {
                                hasMore: false
                            },
                            () => {
                                that.isFetching = false;
                            }
                        );
                    }
                }
            );
        }
    }),
    handleSelectGoods(e) {
        var { goodsList: t, selectTotal: a } = this;
        var { idx: s } = e.currentTarget.dataset;
        var i = t[s];
        var { select: r } = i || {};
        this.setData({
            goodsList: t.map((e, t) => (s === t && (e.select = !e.select), e)),
            selectTotal: a + (r ? -1 : 1)
        });
        if (t[s].select) {
            this.selectedIds.push(t[s].goodsId);
        } else {
            var o = this.selectedIds.indexOf(t[s].goodsId);
            if (-1 !== o) {
                this.selectedIds = this.selectedIds.slice(0, o).concat(this.selectedIds.slice(o + 1));
            }
        }
    },
    handleTabChange(e) {
        var t = parseInt(e.detail.value) || 0;
        var { tabList: a } = this;
        this.setData({
            selectTab: a[t]
        });
    },
    handleExecuteImport: (0, t._)(function () {
        var { selectTab: a } = this;
        if (a) {
            return (0, t.f)(
                (0, t.b)(
                    e(
                        e({}, s.cW),
                        {},
                        {
                            data: {
                                categoryId: a.tabKey,
                                goodsIdList: this.selectedIds
                            }
                        }
                    )
                ),
                function (e) {
                    var { success: s, result: { successImportGoodsList: i = [], skuCodeDuplicateGoodsList: r = [], skuCodeDuplicateGoodsCount: o } = {} } = e || {};
                    if (s) {
                        var c = r.length;
                        t.J.trigger('onImportGoodsSuccess', {
                            categoryId: a.tabKey,
                            importGoodsNum: i.length,
                            failList: r,
                            skuCodeDuplicateGoodsCount: o
                        });
                        c
                            ? (0, t.dz)({
                                  url: t.L.importGoodsFailResult
                              })
                            : (0, t.dy)();
                    }
                }
            );
        }
    }),
    showToast(e, a) {
        if (void 0 === a) {
            a = 1500;
        }
        (0, t.h)({
            title: e,
            icon: 'none',
            duration: a
        });
    },
    trySearch(e) {
        var { value: a } = (0, t.g)(e);
        if (a !== this.realSearchText) {
            this.realSearchText = a;
            this.setData({
                hasMore: true
            });
            this.fetchData();
        }
    },
    formatGoods(a) {
        var { skuList: s } = a;
        var i = ((s || [])[0] || {}).price;
        var r = ((s || [])[0] || {}).price;
        var o = 0;
        var c = {};
        var d = {};
        (s || []).forEach((e) => {
            var { price: t, quantity: a, specList: s } = e;
            (s || []).forEach((e) => {
                var { name: t, parentName: a } = e;
                c[a] ? d[a][t] || (c[a].push(e), (d[a][t] = true)) : ((c[a] = [e]), (d[a] = {}), (d[a][t] = true));
            });
            if (t > r) {
                r = t;
            }
            if (t < i) {
                i = t;
            }
            o += a;
        });
        if (this.selectedIds.includes(a.goodsId)) {
            a.select = true;
        }
        return e(
            e({}, a),
            {},
            {
                maxPriceYuan: t.N.price(r, 100),
                minPriceYuan: t.N.price(i, 100),
                totalQuantity: o,
                skuInfoList: (Object.keys(c) || []).map((e) => ({
                    parentName: e,
                    specs: c[e].map((e) => e.name).join(',')
                })),
                picUrlList: 0 === (a.picUrlList || []).length ? [(0, t.ed)()] : a.picUrlList
            }
        );
    }
});
</script>
<style>
page {
    background: #f5f5f5;
    position: relative;
}
v,
view {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
.d84 {
    padding-bottom: calc(104rpx + env(safe-area-inset-bottom));
    width: 100%;
}
.d84 .sticky-area {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    position: -webkit-sticky;
    position: sticky;
    width: 100vw;
    z-index: 1000;
}
.d84 .sticky-area .deb {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 32rpx;
}
.d84 .sticky-area .t7 .aea {
    padding: 16rpx 32rpx;
}
.d89 {
    background: #fff;
    width: 100%;
}
.d89 .h9 {
    background: #f4f4f4;
    height: 2rpx;
    margin-left: 96rpx;
    width: 654rpx;
}
.abe {
    background: #fff;
    display: flex;
    padding: 32rpx;
    position: relative;
    width: 100%;
}
.abe:not(:first-child)::before {
    background-color: #f4f4f4;
    content: '';
    height: 1px;
    left: 36rpx;
    position: absolute;
    right: 44rpx;
    top: -1px;
}
.abe:first-child::before {
    content: unset;
}
.abe .d8_ {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-right: 32rpx;
}
.abe .d8- {
    border-radius: 8rpx;
    height: 210rpx;
    margin-right: 20rpx;
    overflow: hidden;
    width: 210rpx;
}
.abe .d9a {
    overflow: hidden;
    width: 392rpx;
}
.abe .d9b {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 48rpx;
    margin-bottom: 10rpx;
    min-height: 48rpx;
}
.abe .d9b,
.abe .d9c {
    overflow: hidden;
    text-overflow: ellipsis;
}
.abe .d9c {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #9c9c9c;
    display: -webkit-box;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-bottom: 12rpx;
}
.abe .dsl {
    margin-top: 12rpx;
}
.abe .dsl .d9d {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    line-height: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.abe .dsl .d9d text {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 30rpx;
}
.abe .agp {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
    line-height: 26rpx;
    margin-top: 12rpx;
}
.abe .ct1 {
    align-items: flex-end;
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 14rpx;
}
.abe .ct1 .tm {
    align-items: flex-end;
    color: #ff6722;
    display: flex;
    font-size: 0;
    font-weight: 700;
    line-height: 40rpx;
}
.abe .ct1 .au_ {
    font-size: 28rpx;
    line-height: 34rpx;
    margin-right: 2rpx;
}
.abe .ct1 .ep {
    font-size: 32rpx;
}
.awb {
    background: #fff;
    bottom: 0;
    position: fixed;
    width: 100%;
}
.awb .d9e {
    display: flex;
    height: 104rpx;
    width: 100%;
}
.awb .d9f {
    color: #58595b;
    font-size: 30rpx;
    padding: 0 24rpx 0 32rpx;
}
.awb .d9f,
.awb .d9f .d9g {
    align-items: center;
    display: flex;
    flex: 1;
}
.awb .d9f .x0 {
    border-right: 2rpx solid var(--theme-color-green, #07c160);
    border-top: 2rpx solid var(--theme-color-green, #07c160);
    display: inline-block;
    height: 14rpx;
    margin-bottom: 8rpx;
    margin-left: 8rpx;
    transform: rotate(135deg);
    width: 14rpx;
}
.awb .d9f .a0o {
    color: var(--theme-color-green, #07c160);
    margin-left: 6rpx;
}
.awb .d9h {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    color: #fff;
    display: flex;
    font-size: 32rpx;
    justify-content: center;
    width: 256rpx;
}
.awb .a_4 {
    height: 68rpx;
    height: calc(env(safe-area-inset-bottom));
}
.d7k {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding-left: 0;
    text-align: center;
}
.d7k .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c144.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 216rpx;
    margin: 342rpx auto 0;
    width: 284rpx;
}
.d7k .dl {
    color: #9c9c9c;
    display: inline-block;
    font-size: 28rpx;
    font-weight: 300;
    line-height: 40rpx;
    margin: 60rpx auto 0;
}
.d7k .btn {
    background: var(--theme-color-green, #07c160);
    border-radius: 36rpx;
    color: #fff;
    font-size: 28rpx;
    font-weight: 400;
    height: 60rpx;
    line-height: 60rpx;
    margin: 32rpx auto 0;
    padding: 0 50rpx;
    width: 212rpx;
}
</style>
