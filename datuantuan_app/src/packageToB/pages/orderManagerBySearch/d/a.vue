<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goods-item" v-if="false">
            <v :class="'abe ' + (selectGoodsMap[item.skuId] ? 'h7' : '') + ' ' + (originGoodsList.length === 1 ? 'hr1' : '')">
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
        <v class="h5t" v-if="totalGoods > 0 || hasTriggerSearch">
            <v class="a9p" v-if="totalGoods <= 0 && !hasTriggerSearch">共0件商品</v>
            <block v-else>
                <v class="h5x">
                    <block v-if="!searchInputVisible || selectNumbers">
                        <v class="dd3">
                            <v class="h6x">共{{ totalGoods }}件商品</v>
                            <v class="gmz">
                                <v @tap.native="jj">{{ allVerifyText }}</v>
                                <v @tap.native="jj" class="hec">
                                    <v :class="'hed zt ' + (sortStrategy === SORT_STRATEGY.ORDER && 'lz')"></v>
                                    <v :class="'hed x1 ' + (sortStrategy === SORT_STRATEGY.REVERSE_ORDER && 'lz')"></v>
                                </v>
                                <v @tap.native="XQ" :class="'h6y ' + (canConfirmAll ? 'cks' : '')" v-if="totalGoodsToVerify > 0 && !isSiteCommission">
                                    全部核销
                                    <v class="h6z"></v>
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
                        <s @loadMore="loadMore" :hasMore="hasMore" :loading="isFetching" noMoreText="">
                            <v @tap.native="handleSelect($event, { item })" class="goods-item-wrapper" :data-item="item" v-for="(item, index) in originGoodsList" :key="index">
                                <!-- parse <template is="goods-item" :data="item:item,selected:selectGoodsMap[item.skuId],onlyOne:originGoodsList.length===1"></template> -->
                                <block name="goods-item">
                                    <v :class="'abe ' + (selectGoodsMap[item.skuId] ? 'h7' : '') + ' ' + (originGoodsList.length === 1 ? 'hr1' : '')">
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
                    <v class="h61" v-if="!expended"></v>
                </scroll-view>
                <v class="h60" v-if="!expended && needExpend"></v>
                <v @tap.native="handleExpend" class="h5w" v-if="needExpend">
                    {{ expended ? '收起' : '展开查看' }}
                    <v :class="'aq2 d ' + (expended ? 'zt' : 'x1')"></v>
                </v>
            </block>
        </v>
        <v @touchstart.native.stop.prevent.capture="jp" class="h57" v-if="searchInputFocus"></v>
    </view>
</template>

<script>
import __wtu_imp_s from '../../../../e/b4/h/b';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var s = require('../../../c');
(0, t.p)({
    options: {},
    b: [s.cR],
    p: {
        activityNo: [0, ''],
        isSiteCommission: [2, false],
        trackingData: [3, {}]
    },
    d: {
        originGoodsList: [],
        selectGoodsMap: {},
        expended: false,
        selectNumbers: 0,
        serviceTime: Date.now() + '',
        canConfirmAll: true,
        activityNo: '',
        selectExpress: s.cS,
        helpSellActivityNo: '',
        helpSellUserNo: '',
        totalGoods: 0,
        hasMore: true,
        isFetching: false
    },
    page: 1,
    m: {
        Xv: () => ({
            selectNumbers: 0,
            selectGoodsMap: {},
            searchInputVisible: false,
            searchInput: '',
            searchInputFocus: false,
            sortStrategy: s.cT.DEFAULT
        }),
        fetchGoodsData(t) {
            var {
                activityNo: s,
                selectExpress: i,
                helpSellActivityNo: o,
                helpSellUserNo: a,
                config: { resetExpend: r = false }
            } = t;
            var l = '' === i.expressType && !o;
            var { expended: c } = this;
            this.s(
                e(
                    e({}, this.Xv()),
                    {},
                    {
                        canConfirmAll: l,
                        activityNo: s,
                        selectExpress: i,
                        helpSellActivityNo: o,
                        helpSellUserNo: a,
                        expended: !r && c
                    }
                )
            );
            this.loadFromFirstPage();
        },
        initDataWithDebounce: (0, t.bV)(function () {
            this.loadFromFirstPage();
        }, 300),
        initData: (0, t._)(function () {
            this.loadFromFirstPage();
            return (0, t.f)();
        }),
        loadFromFirstPage: (0, t._)(function () {
            var that = this;
            that.page = 1;
            that.s({
                hasMore: true
            });
            that.loadMore();
            return (0, t.f)();
        }),
        loadMore: (0, t._)(function () {
            var that = this;
            var {
                isFetching: o,
                hasMore: a,
                activityNo: r,
                selectExpress: l,
                helpSellActivityNo: c,
                helpSellUserNo: n,
                searchInput: d,
                sortStrategy: h,
                isSiteCommission: p
            } = that;
            if (!o && a) {
                that.s({
                    isFetching: true
                });
                return (0, t.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, s.cV),
                                {},
                                {
                                    noErrorToast: true,
                                    data: {
                                        activityNo: r,
                                        selfSiteNo: l.siteNo,
                                        expressType: l.expressType,
                                        querySelfSiteManagerOrder: !!p,
                                        helpSellActivityNo: c,
                                        helpSellShareUid: n || '',
                                        pageSize: s.cU,
                                        pageNumber: that.page,
                                        keyword: d,
                                        sortStrategy: h
                                    }
                                }
                            )
                        )
                        .catch(t.e),
                    function (e) {
                        if (e && e.success) {
                            var { totalGoods: t = 0, serviceTime: o = '', goodsOrderStatisticsList: a = [], totalGoodsToVerify: r = 0 } = e.result || {};
                            var l = (0, s.cW)(a);
                            if (1 === that.page) {
                                that.s({
                                    totalGoods: t,
                                    totalGoodsToVerify: r,
                                    hasTriggerSearch: !!d,
                                    serviceTime: o || Date.now() + '',
                                    allVerifyText: r ? '待核销' + r + '件' : '已全部核销'
                                });
                            }
                            that.s({
                                originGoodsList: (1 === that.page ? [] : that.originGoodsList).concat(l),
                                hasMore: !!a.length,
                                isFetching: false
                            });
                            that.s({
                                needExpend: that.originGoodsList.length > 5
                            });
                            that.page++;
                        } else {
                            that.s({
                                isFetching: false
                            });
                        }
                    }
                );
            }
        }),
        updateGoodsMap: (0, t._)(function (e) {
            var { selectGoodsMap: t } = this;
            return e.reduce((e, s) => (t[s.skuId] && (e[s.skuId] = true), e), {});
        }),
        handleExpend() {
            var { expended: e } = this;
            this.s({
                expended: !e
            });
        },
        handleSelect(e) {
            var { item: s } = (0, t.g)(e);
            var { selectGoodsMap: i, selectNumbers: o } = this;
            var a = {
                searchInputVisible: false
            };
            var r = !i[s.skuId];
            a['selectGoodsMap.' + s.skuId] = r;
            a.selectNumbers = r ? o + 1 : o - 1;
            this.s(a);
            this.Xx();
        },
        handleReset() {
            this.s(e({}, this.Xv()));
            this.loadFromFirstPage();
            this.t('confirm', {
                skuIdList: [],
                needFetch: true
            });
        },
        Xx: (0, t.bV)(function () {
            var { originGoodsList: e, selectGoodsMap: t } = this;
            var s = e.filter((e) => t[e.skuId]);
            this.t('confirm', {
                skuIdList: s.map((e) => e.skuId),
                needFetch: true
            });
        }),
        XQ() {
            var { canConfirmAll: e } = this;
            if (e) {
                this.t('allConfirm', {
                    allConfirmTime: this.serviceTime
                });
            }
        }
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
    max-height: 404rpx;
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
.h5x {
    align-items: center;
    border-bottom: 2rpx solid #f4f4f4;
    display: flex;
    height: 144rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.h5x .dd3 .h6x {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.h5x .dd3 .gmz,
.h5x .dd3 .h6x {
    align-items: center;
    display: flex;
    justify-content: flex-start;
    line-height: 1;
}
.h5x .dd3 .gmz {
    color: #58595b;
    font-size: 28rpx;
    margin-top: 12rpx;
    max-width: 400rpx;
    white-space: nowrap;
}
.h5x .dd3 .gmz .hec {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-left: 4rpx;
}
.h5x .dd3 .gmz .hec .hed {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cbe8.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 10rpx;
    width: 18rpx;
}
.h5x .dd3 .gmz .hec .hed.zt {
    margin-bottom: 1px;
}
.h5x .dd3 .gmz .hec .hed.x1 {
    transform: rotate(180deg);
}
.h5x .dd3 .gmz .hec .hed.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/06e7.png.slim.png');
}
.h5x .dd3 .gmz .h6y {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 2px;
    color: #58595b;
    display: flex;
    font-weight: 400;
    margin-left: 24rpx;
    opacity: 0.5;
    padding: 4rpx 4rpx 4rpx 10rpx;
}
.h5x .dd3 .gmz .h6y.cks {
    opacity: 1;
}
.h5x .dd3 .gmz .h6y .h6z {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b74e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 28rpx;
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
.h60 {
    background: linear-gradient(hsla(0, 0%, 100%, 0), #fff);
    bottom: 76rpx;
    height: 60rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.h5w {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    margin-top: 30rpx;
    padding-bottom: 40rpx;
    position: relative;
}
.h5w .d {
    margin-left: 10rpx;
}
.h5w .d.x1 {
    margin-top: -10rpx;
    transform: rotate(135deg);
}
.h5w .d.zt {
    margin-top: 4rpx;
    transform: rotate(-45deg);
}
.aq2 {
    border-right: 2rpx solid #9c9c9c;
    border-top: 2rpx solid #9c9c9c;
    height: 16rpx;
    width: 16rpx;
}
.abd {
    background: #fff;
    color: #58595b;
    font-size: 28rpx;
    padding-top: 7rpx;
}
.abd .h61 {
    height: 60rpx;
}
.abe {
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    padding: 13rpx 32rpx;
}
.abe.hr1 {
    padding: 32rpx;
}
.abe.h7 {
    color: #151516;
    font-weight: 700;
}
.abe .h53 {
    flex: 1;
}
.abe .adg {
    flex-shrink: 0;
    margin-left: 24rpx;
    white-space: nowrap;
}
.abe .d0 {
    line-height: 40rpx;
    overflow: hidden;
    word-break: break-all;
}
.abe .h54 {
    display: flex;
    margin: 2rpx 16rpx 2rpx 0;
    position: relative;
}
.abe .h54::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.abe .h54 .h55 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.abe .h54 .h56 {
    border: 1px solid #9c9c9c;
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
@import '@/packageToB/pages/orderManagerBySearch/d/a.css';
</style>
