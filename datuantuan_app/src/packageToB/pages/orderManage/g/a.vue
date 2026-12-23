<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goods-item" v-if="false">
            <v :class="'abe ' + (originGoodsList.length === 1 ? 'hr1' : '')">
                <v class="h54">
                    <v class="h55" v-if="selectGoodsMap[item.skuId]"></v>
                    <v class="h56" v-else></v>
                </v>
                <v class="h53">
                    <v class="d0">{{ item.showName }}</v>
                </v>
                <v class="adg">
                    <text>共{{ item.goodsNumber }}件，</text>
                    <text v-if="item.goodsNumberToVerify">待核销{{ item.goodsNumberToVerify }}件</text>
                    <text v-else>已全部核销</text>
                </v>
            </v>
        </block>
        <v class="h5t aa" v-if="totalGoods > 0 || hasTriggerSearch">
            <v class="a9p" v-if="totalGoods <= 0 && !hasTriggerSearch">共0件商品</v>
            <block v-else>
                <v class="h5x">
                    <block v-if="!searchInputVisible || selectNumbers">
                        <v class="l4">
                            <v class="t">共{{ totalGoods }}件商品</v>
                            <v @tap.native="jj" class="gr">
                                {{ allVerifyText }}
                                <v class="hec">
                                    <v :class="'hed zt ' + (sortStrategy === SORT_STRATEGY.ORDER && 'lz')"></v>
                                    <v :class="'hed x1 ' + (sortStrategy === SORT_STRATEGY.REVERSE_ORDER && 'lz')"></v>
                                </v>
                            </v>
                        </v>
                        <v class="h5y" v-if="selectNumbers">
                            <v class="f_v">已选{{ selectNumbers }}件商品</v>
                            <v @tap.native="handleReset" class="ed8">重置</v>
                        </v>
                        <v @tap.native="jk" class="h5z" v-else>
                            <v class="h50"></v>
                        </v>
                    </block>
                    <block v-else>
                        <v class="byr">
                            <v class="epk"></v>
                            <input
                                @tap="jm"
                                @blur="jn"
                                @focus="handleSearchFocus"
                                @input="handleSearchInput"
                                :class="'ar4 ' + (searchInputFocus && 'h51')"
                                :focus="searchInputFocus"
                                :placeholder="searchInput ? '' : '搜索商品名(需区分大小写)'"
                                placeholderClass="h52"
                                :value="searchInput"
                            />
                            <v @tap.native="jo" class="bq" v-if="searchInput.length > 0"></v>
                        </v>
                        <v @tap.native="jl" class="u6" v-if="!(searchInput.length > 0)">取消</v>
                        <v class="ar7" v-else>搜索</v>
                    </block>
                </v>
                <scroll-view :class="'h5u ' + (expended ? 'gth' : '') + ' ' + (needExpend ? 'h5v' : '')" :scrollY="!expended && needExpend">
                    <v class="abd" v-if="originGoodsList.length > 0">
                        <s @loadMore="loadMore" :hasMore="hasMore" noMoreText="">
                            <v @tap.native="handleSelect($event, { item })" class="goods-item-wrapper" :data-item="item" v-for="(item, index) in originGoodsList" :key="index">
                                <!-- parse <template is="goods-item" :data="item:item,selected:selectGoodsMap[item.skuId],onlyOne:originGoodsList.length===1"></template> -->
                                <block name="goods-item">
                                    <v :class="'abe ' + (originGoodsList.length === 1 ? 'hr1' : '')">
                                        <v class="h54">
                                            <v class="h55" v-if="selectGoodsMap[item.skuId]"></v>
                                            <v class="h56" v-else></v>
                                        </v>
                                        <v class="h53">
                                            <v class="d0">{{ item.showName }}</v>
                                        </v>
                                        <v class="adg">
                                            <text>共{{ item.goodsNumber }}件，</text>
                                            <text v-if="item.goodsNumberToVerify">待核销{{ item.goodsNumberToVerify }}件</text>
                                            <text v-else>已全部核销</text>
                                        </v>
                                    </v>
                                </block>
                            </v>
                        </s>
                    </v>
                    <v class="gn_" v-else-if="searchInput">没有匹配到搜索结果</v>
                </scroll-view>
                <v @tap.native="handleExpend" class="h5w" v-if="needExpend">
                    {{ expended ? '收起' : '查看更多' }}
                    <v :class="'aq2 d ' + (expended ? 'zt' : 'x1')"></v>
                </v>
            </block>
        </v>
        <v @touchstart.native.stop.prevent.capture="jp" class="h57" v-if="searchInputFocus"></v>
    </view>
</template>

<script>
import __wtu_imp_s from '../../../../e/b4/h/b';
import a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var s = require('../../../c');
(0, t.p)({
    options: {},
    b: [s.cR],
    p: {
        activityNo: [0, ''],
        isSiteCommission: [2, false],
        isShareHelpSell: [2, false],
        selectExpress: [
            3,
            s.cS,
            function (e, t) {
                (e.siteNo === t.siteNo && e.expressType === t.expressType) || this.Xw();
            }
        ],
        selectActivity: [
            3,
            {},
            function (e, t) {
                (e.activityNo === t.activityNo && e.helpSellUserNo === t.helpSellUserNo) || this.Xw();
            }
        ],
        trackingData: [3, {}]
    },
    d: {
        originGoodsList: [],
        selectGoodsMap: {},
        expended: false,
        selectNumbers: 0,
        totalGoods: 0,
        hasMore: false,
        isFetching: false,
        hasTriggerSearch: false
    },
    page: 1,
    lifetimes: {
        attached() {
            this.page = 1;
            this.initDataWithDebounce();
        }
    },
    m: {
        Xv: () => ({
            selectNumbers: 0,
            selectGoodsMap: {},
            searchInputVisible: false,
            searchInput: '',
            searchInputFocus: false,
            sortStrategy: s.cT.DEFAULT
        }),
        initDataWithDebounce: (0, t.bV)(function () {
            this.initData();
        }, 300),
        resetData: (0, t._)(function (s) {
            var that = this;
            var { resetExpend: a = false } = s || {};
            var { expended: o } = that;
            that.s(
                e(
                    e({}, that.Xv()),
                    {},
                    {
                        expended: !a && o
                    }
                )
            );
            return (0, t.a8)(that.initData().catch(t.e));
        }),
        Xw: (0, t.bV)(function () {
            this.resetData();
        }, 300),
        getListParams() {
            var { activityNo: e, selectExpress: i, selectActivity: a, isSiteCommission: o, isShareHelpSell: r, searchInput: n, sortStrategy: c } = this;
            var d = r ? (0, t.ae)() || '' : a.helpSellUserNo || '';
            return {
                activityNo: e,
                selfSiteNo: i.siteNo,
                expressType: i.expressType,
                querySelfSiteManagerOrder: !!o,
                helpSellActivityNo: a.activityNo || '',
                helpSellShareUid: d,
                pageSize: s.cU,
                pageNumber: this.page,
                keyword: n,
                sortStrategy: c
            };
        },
        initData: (0, t._)(function () {
            var that = this;
            that.page = 1;
            var { searchInput: a, isFetching: o } = that;
            if (!o) {
                that.s({
                    isFetching: true
                });
                return (0, t.G)(
                    (0, t.o)(
                        function () {
                            return (0, t.f)(
                                that.$baseRequest(
                                    e(
                                        e({}, s.cV),
                                        {},
                                        {
                                            noErrorToast: true,
                                            data: e({}, that.getListParams())
                                        }
                                    )
                                ),
                                function (e) {
                                    that.page++;
                                    var { totalGoods: t = 0, goodsOrderStatisticsList: o = [], totalGoodsToVerify: r = 0 } = e.result || {};
                                    var n = (0, s.cW)(o);
                                    var c = o.length === s.cU;
                                    that.s({
                                        totalGoods: t,
                                        totalGoodsToVerify: r,
                                        hasTriggerSearch: !!a,
                                        allVerifyText: r ? '待核销' + r + '件' : '已全部核销',
                                        originGoodsList: n,
                                        needExpend: n.length > 5,
                                        hasMore: c,
                                        isFetching: false
                                    });
                                }
                            );
                        },
                        function () {
                            that.s({
                                hasMore: false,
                                isFetching: false
                            });
                        }
                    )
                );
            }
        }),
        loadMore: (0, t._)(function () {
            var that = this;
            if (!that.isFetching) {
                that.s({
                    isFetching: true
                });
                return (0, t.G)(
                    (0, t.o)(
                        function () {
                            return (0, t.f)(
                                that.$baseRequest(
                                    e(
                                        e({}, s.cV),
                                        {},
                                        {
                                            noErrorToast: true,
                                            data: e({}, that.getListParams())
                                        }
                                    )
                                ),
                                function (e) {
                                    e = e || {};
                                    that.page++;
                                    var { totalGoods: t = 0, goodsOrderStatisticsList: a = [], totalGoodsToVerify: o = 0 } = e.result || {};
                                    var { originGoodsList: r } = that;
                                    that.s({
                                        totalGoods: t,
                                        totalGoodsToVerify: o,
                                        allVerifyText: o ? '待核销' + o + '件' : '已全部核销',
                                        originGoodsList: r.concat((0, s.cW)(a)),
                                        hasMore: a.length === s.cU,
                                        isFetching: false
                                    });
                                }
                            );
                        },
                        function () {
                            that.s({
                                hasMore: false,
                                isFetching: false
                            });
                        }
                    )
                );
            }
        }),
        handleExpend() {
            var { expended: e } = this;
            this.s({
                expended: !e
            });
        },
        updateGoodsMap(e) {
            var { selectGoodsMap: t } = this;
            return e.reduce((e, s) => (t[s.skuId] && (e[s.skuId] = true), e), {});
        },
        handleSelect(e) {
            var { item: s } = (0, t.g)(e);
            var { selectGoodsMap: i, selectNumbers: a } = this;
            var o = {
                searchInputVisible: false
            };
            var r = !i[s.skuId];
            o['selectGoodsMap.' + s.skuId] = r;
            o.selectNumbers = r ? a + 1 : a - 1;
            this.s(o);
            this.Xx();
        },
        handleReset() {
            this.resetData();
            this.t('confirm', {
                skuIdList: [],
                skuNameList: [],
                needFetch: true
            });
        },
        Xx: (0, t.bV)(function () {
            var { originGoodsList: e, selectGoodsMap: t } = this;
            var s = e.filter((e) => t[e.skuId]);
            this.t('confirm', {
                skuIdList: s.map((e) => e.skuId),
                skuNameList: s.map((e) => e.showName),
                needFetch: true
            });
        })
    }
});
</script>
<style>
.h5t {
    background: #fff;
    margin-bottom: 24rpx;
    overflow: hidden;
    position: relative;
    width: 100%;
}
.h5t .a9p {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    padding: 28rpx 32rpx;
}
.h5t .h5u {
    max-height: auto;
}
.h5t .h5u .gn_ {
    color: #58595b;
    font-size: 28rpx;
    padding: 24rpx 36rpx;
}
.h5t .h5u.h5v {
    height: auto;
    max-height: 340rpx;
}
.h5t .h5u.gth {
    height: auto;
    max-height: none;
}
.h5t .h5u ::-webkit-scrollbar {
    color: transparent;
    height: 0;
    width: 0;
}
.h5t .h5w {
    padding: 22rpx 0 32rpx;
}
.h5x {
    align-items: center;
    border-bottom: 1px solid #f4f4f4;
    display: flex;
    height: 120rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    position: relative;
}
.h5x .l4 {
    flex: 1;
    line-height: 1;
}
.h5x .l4 .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    margin-bottom: 12rpx;
}
.h5x .l4 .gr {
    color: #58595b;
    font-size: 28rpx;
}
.h5x .l4 .gr,
.h5x .l4 .gr .hec {
    align-items: center;
    display: flex;
}
.h5x .l4 .gr .hec {
    flex-direction: column;
    margin-left: 4rpx;
}
.h5x .l4 .gr .hec .hed {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cbe8.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 10rpx;
    width: 18rpx;
}
.h5x .l4 .gr .hec .hed.zt {
    margin-bottom: 1px;
}
.h5x .l4 .gr .hec .hed.x1 {
    transform: rotate(180deg);
}
.h5x .l4 .gr .hec .hed.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/06e7.png.slim.png');
}
.h5x .h5y {
    display: flex;
}
.h5x .h5y .f_v {
    color: #58595b;
    font-size: 28rpx;
    margin-right: 12rpx;
}
.h5x .h5y .ed8 {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    color: #58505b;
    font-size: 24rpx;
    line-height: 1;
    padding: 6rpx 12rpx;
}
.h5x .h5z {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 100%;
    height: 72rpx;
    padding: 12rpx;
    width: 72rpx;
}
.h5x .h5z .h50 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e8cb.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 100%;
    width: 100%;
}
.h5x .byr {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    display: flex;
    height: 80rpx;
    padding: 0 24rpx;
    width: 590rpx;
}
.h5x .byr .epk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/30f2.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 16rpx;
    width: 48rpx;
}
.h5x .byr .ar4 {
    flex-grow: 1;
    font-size: 32rpx;
    height: 32rpx;
    line-height: 1;
    min-width: 300rpx;
}
.h5x .byr .ar4.h51 {
    z-index: calc(10 + 1);
}
.h5x .byr .h52 {
    color: #9c9c9c;
}
.h5x .byr .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d9fb.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: 32rpx 32rpx;
    padding: 32rpx 0 32rpx 64rpx;
    z-index: calc(10 + 1);
}
.h5x .ar7,
.h5x .u6 {
    font-size: 32rpx;
    line-height: 1;
}
.h5x .u6 {
    color: #9c9c9c;
    z-index: calc(10 + 1);
}
.h5x .ar7 {
    color: var(--theme-color-green, #07c160);
}
.h5w {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
}
.h5w .d.zt {
    transform: rotate(180deg);
}
.aq2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cc4e.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.abd {
    background: #fff;
    color: #000;
}
.abd,
.abe {
    font-size: 28rpx;
}
.abe {
    align-items: flex-start;
    color: #58595b;
    display: flex;
    line-height: 40rpx;
    padding: 14rpx 32rpx;
}
.abe.hr1 {
    padding: 32rpx;
}
.abe .h53 {
    flex-grow: 1;
    flex-shrink: 1;
    min-width: 0;
}
.abe .h53 .d0 {
    word-break: break-all;
}
.abe .adg {
    flex-shrink: 0;
    margin-left: 24rpx;
    white-space: nowrap;
}
.abe .h54 {
    align-items: center;
    display: flex;
    height: 100%;
    margin: 2rpx 16rpx 2rpx 0;
}
.abe .h54 .h55 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 36rpx;
    width: 36rpx;
}
.abe .h54 .h56 {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 50%;
    height: 36rpx;
    width: 36rpx;
}
.h57 {
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    z-index: 10;
}
@import '@/packageToB/pages/orderManage/g/a.css';
</style>
