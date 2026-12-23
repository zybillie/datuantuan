<template>
    <view>
        <p @close="close" :customIndex="shoppingCartLevel" :show="show">
            <v :class="'av2 ' + (isB ? 'av3' : '')" slot="body">
                <v class="fo">
                    <v class="h6" v-if="isHelpCommander && helpSellFeedsItemList.length">
                        <do
                            @onTabSelect="sq"
                            :height="108"
                            :selectTabKey="topCategorySelected"
                            :showCnt="false"
                            tabItemClass="awg"
                            tabItemContainer="av8"
                            :tabs="topCategoryTabs"
                            :tabsMap="topCategoryTabsMap"
                        ></do>
                    </v>
                    <v class="t" v-else>直播商品</v>
                    <v class="right">
                        <v @tap.native="close" v-if="isB">
                            <v class="g0"></v>
                        </v>
                        <block v-else>
                            <v @tap.native="sg" class="av9 ach">
                                <v class="gp ch"></v>
                                <v>订单</v>
                            </v>
                            <v @tap.native="sf" class="av9">
                                <v class="gp av_" id="shop-cart"></v>
                                <e useNew :log="tracking.goShoppingCart">
                                    <v>购物车</v>
                                </e>
                            </v>
                        </block>
                    </v>
                </v>
                <block v-if="topCategorySelected === TOP_CATEGORY_MAP.BROADCAST_GOODS">
                    <v class="d5w">
                        <v class="w_" v-if="isColoumTab">
                            <e useNew @onImpr="sm">
                                <do
                                    inPanel
                                    isInitScollLeft
                                    @onTabSelect="handleTabSelect"
                                    :height="80"
                                    :selectTabKey="selectTabKey"
                                    :show="show"
                                    :showCnt="false"
                                    tabItemClass="av1"
                                    tabItemContainer="av8"
                                    :tabs="activityNoList"
                                    tabsClass="av7"
                                    :tabsMap="activityTabsMap"
                                    v-if="activityNoList.length"
                                ></do>
                            </e>
                        </v>
                        <scroll-view
                            refresherEnabled
                            scrollY
                            @refresherrefresh="sh"
                            @scroll="sk"
                            :class="'av4 ' + (isColoumTab ? 'av5' : '')"
                            :data-idx="0"
                            refresherBackground="#f0f0f0"
                            refresherDefaultStyle="white"
                            :refresherThreshold="100"
                            :refresherTriggered="triggerRefresh"
                            :scrollTop="topCategoryList[0].scrollTop"
                            slot="content"
                        >
                            <block v-if="introGoodsInfo.goodsId && activityInfoMap[introGoodsInfo.activityNo].goodsMap[introGoodsInfo.goodsId]">
                                <v class="av-" v-if="!isColoumTab || selectTabKey === introGoodsInfo.activityNo">
                                    <v class="agd">
                                        <dp
                                            showLiveBg
                                            :authGoodsStock="false"
                                            @onCountChange="handleCountBlur"
                                            @onDecrease="handleCountDecrease"
                                            @onIncrease="handleCountIncrease"
                                            @onIntroGoods="handleIntroGoods"
                                            @onShowDetail="handleShowDetailById"
                                            @spikeActivityStart="ft"
                                            @spikeActivityStop="fu"
                                            :goodsInfo="activityInfoMap[introGoodsInfo.activityNo].goodsMap[introGoodsInfo.goodsId]"
                                            :isB="isB"
                                            :liveIntroId="introGoodsInfo.goodsId"
                                            :serverTime="activityInfoMap[introGoodsInfo.activityNo].serverTime"
                                            :showGoodsStockType="activityInfoMap[introGoodsInfo.activityNo].showGoodsStockType"
                                            :status="activityInfoMap[introGoodsInfo.activityNo].status"
                                        ></dp>
                                    </v>
                                </v>
                                <v class="awa"></v>
                            </block>
                            <s
                                @loadMore="loadMoreCacheList"
                                :hasMore="hasMore"
                                :loading="isLoading"
                                noMoreBgColor="#fff"
                                noMoreText="没有更多了"
                                :rootMargin="500"
                                v-if="loadFinish"
                            >
                                <block v-if="isColoumTab">
                                    <v @tap.native="ss($event, { activityNo: selectTabKey })" class="awd" :data-activity-no="selectTabKey">
                                        <v class="t">更多团购详情</v>
                                        <v class="awe">去看看</v>
                                    </v>
                                    <v
                                        class="z2"
                                        v-if="goodsIndex <= activityLoadIndexMap[selectTabKey]"
                                        v-for="(goodsId, goodsIndex) in activityInfoMap[selectTabKey].goodsList"
                                        :key="goodsIndex"
                                    >
                                        <dp
                                            showIndex
                                            isHorizonTab
                                            :authGoodsStock="false"
                                            @onCountChange="handleCountBlur"
                                            @onDecrease="handleCountDecrease"
                                            @onIncrease="handleCountIncrease"
                                            @onIntroGoods="handleIntroGoods"
                                            @onShowDetail="handleShowDetailById"
                                            @spikeActivityStart="ft"
                                            @spikeActivityStop="fu"
                                            :goodsInfo="activityInfoMap[selectTabKey].goodsMap[goodsId]"
                                            :isB="isB"
                                            :isHelpCommander="isHelpCommander"
                                            :liveIntroId="introGoodsInfo.goodsId"
                                            :serverTime="activityInfoMap[selectTabKey].serverTime"
                                            :showGoodsStockType="activityInfoMap[selectTabKey].showGoodsStockType"
                                            :status="activityInfoMap[selectTabKey].status"
                                        ></dp>
                                    </v>
                                </block>
                                <v class="awc" v-else>
                                    <block v-if="activityIndex <= loadActivityIndex" v-for="(activityNo, activityIndex) in activityNoList" :key="activityIndex">
                                        <v @tap.native="ss($event, { activityNo })" class="ek" :data-activity-no="activityNo">
                                            <v class="t">{{ activityInfoMap[activityNo].title }}</v>
                                            <v class="awe">团购详情</v>
                                        </v>

                                        <v class="abd">
                                            <v
                                                :class="'z2 ' + (introGoodsInfo.goodsId === goodsId ? 'live-padding' : '')"
                                                v-if="goodsIndex <= activityLoadIndexMap[activityNo]"
                                                v-for="(goodsId, goodsIndex) in activityInfoMap[activityNo].goodsList"
                                                :key="goodsIndex"
                                            >
                                                <dp
                                                    showIndex
                                                    :authGoodsStock="false"
                                                    @onCountChange="handleCountBlur"
                                                    @onDecrease="handleCountDecrease"
                                                    @onIncrease="handleCountIncrease"
                                                    @onIntroGoods="handleIntroGoods"
                                                    @onShowDetail="handleShowDetailById"
                                                    @spikeActivityStart="ft"
                                                    @spikeActivityStop="fu"
                                                    :goodsInfo="activityInfoMap[activityNo].goodsMap[goodsId]"
                                                    :isB="isB"
                                                    :isHelpCommander="isHelpCommander"
                                                    :liveIntroId="introGoodsInfo.goodsId"
                                                    :serverTime="activityInfoMap[activityNo].serverTime"
                                                    :showGoodsStockType="activityInfoMap[activityNo].showGoodsStockType"
                                                    :status="activityInfoMap[activityNo].status"
                                                ></dp>
                                            </v>
                                        </v>
                                    </block>
                                </v>
                            </s>
                        </scroll-view>
                    </v>
                    <v @tap.native="sr" class="awb" v-if="isB">
                        <v class="hk">添加团购</v>
                    </v>
                </block>
                <scroll-view
                    refresherEnabled
                    scrollY
                    @refresherrefresh="fp"
                    @scroll="sk"
                    :class="'av6 ' + (isColoumTab ? 'av5' : '')"
                    :data-idx="1"
                    refresherBackground="#f0f0f0"
                    refresherDefaultStyle="white"
                    :refresherThreshold="100"
                    :refresherTriggered="triggerHelpSellRefresh"
                    :scrollTop="topCategoryList[1].scrollTop"
                    v-else
                >
                    <v class="awf">以下内容仅帮卖团长可见</v>
                    <v class="help-sell-item-container" v-for="(item, index) in helpSellFeedsItemList" :key="index">
                        <cn
                            noMarginTop
                            activitySrc="live"
                            @updateFeedsItem="fo"
                            :canCreateModifyGroup="canCreateModifyGroup"
                            :index="index"
                            :item="item"
                            :recUniversalSrc="recUniversalSrc"
                            :trackingData="tracking"
                        ></cn>
                    </v>
                </scroll-view>
                <t></t>
            </v>
        </p>
        <dq
            useDirectBuy
            inActivity
            @close="closeSkuSelector($event, { collectionActivityNo: selectGoodsInfo.collectionActivityNo })"
            @onSelectSku="handleSelectSku($event, { collectionActivityNo: selectGoodsInfo.collectionActivityNo })"
            @onSubmit="su($event, { collectionActivityNo: selectGoodsInfo.collectionActivityNo })"
            :collectionActivityNo="selectGoodsInfo.collectionActivityNo"
            :data-collection-activity-no="selectGoodsInfo.collectionActivityNo"
            :goodsInfo="selectGoodsInfo"
            :isB="isB"
            :onlyDirectBuy="onlyDirectBuy"
            :selectSkuMap="activityInfoMap[curActivityNo].selectSkuMap"
            :selectedList="activityInfoMap[curActivityNo].selectedList"
            :selectedSkuId="selectGoodsInfo.selectedSkuId"
            :show="showSkuSelector"
            :skuMap="selectGoodsInfo.skuMap"
            :skuTrackingInfo="skuTrackingInfo"
            :status="activityInfoMap[curActivityNo].status"
        ></dq>
    </view>
</template>

<script>
import __wtu_imp_p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import dp from './di';
import dq from './ej';
import __wtu_imp_s from '../../e/b4/h/b';
import cn from './c9';
import __wtu_imp_e from '../../e/b1/b';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/a');
var e = require('../../@babel/runtime/w');
var i = require('../../c');
var o = require('./m1.js');
var s = require('./m2.js');
var a = require('./z.js');
var n = require('./k6.js');
var l = require('./lj.js');
var c = require('./y.js');
var r = require('./kf.js');
var d = require('./a1.js');
var u = require('./jj.js');
var p = require('./lb.js');
var g = /^\d+$/;
var h = (0, i.b$)({
    b: [c.q],
    m: {
        handleSelectSku(t) {
            var { selectedSkuId: e, count: o, goodsId: s, collectionActivityNo: a } = (0, i.g)(t);
            this.handleCountChange({
                deltaCount: o,
                goodsId: s,
                selectedSkuId: e,
                collectionActivityNo: a
            });
        },
        handleCountInput(t) {
            var { value: e, selectedSkuId: o, goodsId: s, skuId: a, collectionActivityNo: n } = (0, i.g)(t);
            var l = 0;
            if (g.test(e)) {
                l = +e;
            }
            this.handleCountChange({
                deltaCount: 0,
                goodsId: s,
                selectedSkuId: o || a,
                curCount: l,
                collectionActivityNo: n
            });
        },
        handleCountBlur(t) {
            var { value: e, selectedSkuId: o, skuId: s, goodsId: a, collectionActivityNo: n } = (0, i.g)(t);
            var l = 0;
            if (g.test(e)) {
                l = +e;
            }
            this.handleCountChange({
                deltaCount: 0,
                goodsId: a,
                selectedSkuId: o || s,
                curCount: l,
                collectionActivityNo: n
            });
        },
        handleCountIncrease(t) {
            var { selectedSkuId: e, goodsId: o, collectionActivityNo: s, skuId: a, toOrder: n } = (0, i.g)(t);
            this.handleCountChange({
                deltaCount: 1,
                goodsId: o,
                selectedSkuId: e || a,
                collectionActivityNo: s,
                toOrder: n
            });
        },
        handleCountDecrease(t) {
            var { selectedSkuId: e, goodsId: o, collectionActivityNo: s, skuId: a } = (0, i.g)(t);
            this.handleCountChange({
                deltaCount: -1,
                goodsId: o,
                selectedSkuId: e || a,
                collectionActivityNo: s
            });
        },
        fl(t, o) {
            var { serverTime: s, collectionActivityNo: a, canPartHelpSell: l, isHelpSellAct: c, startIdx: r } = void 0 === o ? {} : o;
            var d = 0;
            var u = r;
            var {
                tabs: p,
                tabsMap: g,
                goodsMap: h,
                list: v,
                skuMap: y
            } = (t || []).reduce(
                (t, o, r) => {
                    var p = e({}, o);
                    var { categoryName: g, goodsId: h, skuList: v = [], displayCategoryName: y = '', marketPrice: f = 0 } = p;
                    var {
                        categoryList: S,
                        categoryListMap: I,
                        skuMap: M = {},
                        isOnePrice: k,
                        minPrice: L,
                        maxPrice: C,
                        skuNum: m,
                        totalQuantity: _,
                        skuIdList: T,
                        allSkuImgUrlArray: A,
                        costPriceYuanInterval: b,
                        maxCommissionPrice: N,
                        minCommissionPrice: H
                    } = (0, i.eJ)(v, {
                        goodsId: h
                    });
                    var O = f ? i.N.price(f, 100) : '';
                    var x = i.N.price(L, 100);
                    var P = i.N.price(C, 100);
                    var w = k ? x : x + '-' + P;
                    var q = y || g;
                    var G = encodeURIComponent(q);
                    u += 1;
                    Object.assign(
                        p,
                        e(
                            e(
                                e(
                                    {
                                        originIndex: r,
                                        count: 0,
                                        fmtMarketPrice: O,
                                        fmtPrice: w,
                                        selectedSkuId: m <= 1 ? T[0] : '',
                                        imgUrl: (0, n.g)(p),
                                        quantity: _,
                                        skuNum: m,
                                        skuIdList: T,
                                        skuMap: M,
                                        categoryList: S,
                                        categoryListMap: I,
                                        allSkuImgUrlArray: A,
                                        collectionActivityNo: a,
                                        canPartHelpSell: l,
                                        isHelpSellAct: c
                                    },
                                    (0, n.a)(p, s)
                                ),
                                this.fm({
                                    costPriceYuanInterval: b,
                                    maxCommissionPrice: N,
                                    minCommissionPrice: H
                                })
                            ),
                            {},
                            {
                                globalIdx: u
                            }
                        )
                    );
                    Object.assign(t.skuMap, M);
                    t.list.push(h);
                    delete p.skuList;
                    t.goodsMap[h] = p;
                    Object.assign(p, {
                        index: d++
                    });
                    t.tabsMap[G]
                        ? (t.tabsMap[G].list.push(h), t.tabsMap[G].visibleCount++)
                        : (t.tabs.push(G),
                          (t.tabsMap[G] = {
                              categoryName: q,
                              formatName: q,
                              tabKey: G,
                              list: [h],
                              visibleCount: 1,
                              showTopLine: t.tabs.length - 1 > 0
                          }));
                    return t;
                },
                {
                    tabs: [],
                    tabsMap: {},
                    skuMap: {},
                    goodsMap: {},
                    list: []
                }
            );
            return {
                tabs: p,
                tabsMap: g,
                goodsMap: h,
                list: v,
                skuMap: y,
                globalIdx: u
            };
        },
        fm(t) {
            var { costPriceYuanInterval: e, maxCommissionPrice: o, minCommissionPrice: s } = void 0 === t ? {} : t;
            var a = '';
            if (e[1] - 0 > 0) a = '成本价' + (e[0] === e[1] ? '¥' + e[0] : '¥' + e[0] + '-' + e[1]);
            else if (o > 0) {
                var n = i.N.price(s, 100);
                var l = i.N.price(o, 100);
                a = s === o ? '佣金¥' + n : '佣金¥' + n + '-' + l;
            }
            return {
                fmtCommissionPrice: a
            };
        },
        _handleCountChange: (0, i._)(function (t) {
            var { deltaCount: o, goodsId: s, selectedSkuId: a, curCount: n = 0, goodsMap: c, skuMap: r, selectedList: d, selectSkuMap: u, collectionActivityNo: p } = t;
            var that = this;
            var { isB: h, $gray: v } = that;
            var y = 0;
            var f = e({}, u);
            var S = r[a];
            var I = c[s];
            var { count: M = 0 } = f[a] || {};
            y = n || M + o;
            var { desensitizedQuantity: k } = S;
            return (0, i.d)(
                function () {
                    if (!h) {
                        return (0, i.f)(
                            that.getAvaliableQuantity({
                                desensitizedQuantity: k,
                                quantityThreshold: v.quantityThreshold,
                                currentCount: y,
                                collectionActivityNo: p,
                                goodsId: s,
                                selectedSkuId: a
                            }),
                            function (t) {
                                S.quantity = t;
                            }
                        );
                    }
                },
                function () {
                    y = (0, l.c)({
                        deltaCount: o,
                        selectedSkuId: a,
                        curCount: n,
                        selectedList: d,
                        selectSkuMap: f,
                        skuInfo: S,
                        goodsInfo: I,
                        originDeltaCount: o
                    });
                    var t = [...d];
                    d.includes(a) ||
                        ((f[a] = {
                            count: 0
                        }),
                        t.push(a));
                    var e = y > 0 ? y : 0;
                    y || (t = t.filter((t) => t !== a));
                    f[a].count = e;
                    var { totalCount: s, currentPrice: c } = t.reduce(
                        (t, e) => {
                            var { count: i } = f[e];
                            var { price: o } = r[e];
                            t.totalCount += i;
                            t.currentPrice += o * i;
                            return t;
                        },
                        {
                            totalCount: 0,
                            currentPrice: 0
                        }
                    );
                    return {
                        nextSelectCount: e,
                        currentPrice: i.N.price(c, 100),
                        totalCount: s,
                        selectedList: t
                    };
                }
            );
        }),
        querySkus(t) {
            var { selectedList: e, skuMap: i, selectSkuMap: o, goodsMap: s } = t;
            return e
                .map((t) =>
                    this.formatSubmitSku({
                        skuId: t,
                        skuMap: i,
                        selectSkuMap: o,
                        goodsMap: s
                    })
                )
                .filter((t) => t.goodsNum);
        },
        _handleSubmit(t) {
            var { goodsList: e, goodsMap: o, skuMap: s, collectionActivityNo: a, selectedList: n, selectSkuMap: l } = t;
            var c = e.filter((t) => (this.isB ? o[t].quantity : o[t].desensitizedQuantity) > 0);
            if (0 !== c.length) {
                var r = c.filter((t) => !!o[t].noStartGoodsSpike);
                var d = c.filter((t) => !!o[t].hadEndGoodsSpike);
                if (r.length + d.length !== c.length) {
                    var u = this.querySkus({
                        selectedList: n,
                        skuMap: s,
                        selectSkuMap: l,
                        goodsMap: o
                    });
                    if (0 === u.length && c.length > 1) {
                        this.$showToast({
                            title: '请选择商品',
                            icon: 'none'
                        });
                        return void this.s({
                            scrollTop: 0
                        });
                    }
                    if (e.length >= 1) {
                        for (var p = 0; p < e.length; p++) {
                            var g = o[e[p]] || {};
                            if (g.minBuy && g.count < g.minBuy) {
                                var h = (0, i.eK)(g.goodsName, 8);
                                return this.$showToast({
                                    title: h + '，必须购买',
                                    icon: 'none'
                                });
                            }
                        }
                    }
                    if (!u.length && 1 === c.length) {
                        var v = o[c[0]];
                        if (v.skuIdList.length > 1) {
                            this.$showToast({
                                title: '请选择商品',
                                icon: 'none'
                            });
                            return void this.s({
                                scrollTop: 0
                            });
                        }
                        var y = s[v.skuIdList[0]];
                        var { skuId: f } = y;
                        u = [
                            this.formatSubmitSku({
                                skuId: f,
                                targetCount: 1
                            })
                        ];
                    }
                    this.initPayResultListener();
                    this.has2Checkout ||
                        ((0, i.K)({
                            type: 'order_filter',
                            tags: {
                                orderFilter: 'directOrder'
                            }
                        }),
                        (this.has2Checkout = true));
                    (0, i.O)({
                        url: i.L.orderCheckout,
                        params: {
                            is_from_live: 1,
                            collection_activity_no: a
                        },
                        success: () => {
                            i.J.trigger('acceptSkus', u);
                        }
                    });
                } else {
                    this.$showToast({
                        title: '商品秒杀未开始或已结束'
                    });
                }
            } else {
                this.$showToast({
                    title: '商品已售罄，不能购买',
                    icon: 'none'
                });
            }
        },
        formatSubmitSku(t) {
            var { skuId: e, targetCount: i, skuMap: o, selectSkuMap: s, goodsMap: a } = t;
            var { goodsId: n, priceYuan: l, selectSkuName: c, price: r } = o[e];
            var { goodsName: d } = a[n];
            var { count: u = 0 } = s[e] || {};
            return {
                skuId: e,
                goodsId: n,
                goodsNum: i || u || 0,
                goodsName: d,
                fmtPrice: l,
                goodsSpecification: c,
                price: r
            };
        },
        fn(t) {
            var { skuMap: o, goodsMap: s, selectSkuMap: a } = t;
            var n = e({}, a);
            var c = {};
            var r = [];
            var d = 0;
            var u = 0;
            var p = e({}, s);
            Object.keys(p).map((t) => {
                p[t].count = 0;
            });
            Object.keys(n).map((t) => {
                if (o[t]) {
                    var { price: i, goodsId: s, quantity: a, desensitizedQuantity: g } = o[t];
                    var h = (0, l.g)({
                        count: n[t].count,
                        goodsInfo: p[s],
                        selectedList: r,
                        skuInfo: e(
                            e({}, o[t]),
                            {},
                            {
                                quantity: this.isB ? a : g
                            }
                        ),
                        selectSkuMap: n
                    });
                    if (h) {
                        var v = parseInt(t, 10);
                        c[t] = e(
                            e({}, n[t]),
                            {},
                            {
                                count: h
                            }
                        );
                        r.push(v);
                        d += h;
                        u += i * h;
                        p[s].count = (p[s].count || 0) + h;
                        p[s].selectedSkuId = v;
                    }
                }
            });
            return {
                selectedList: r,
                totalCount: d,
                currentPrice: i.N.price(u, 100),
                selectSkuMap: c,
                goodsMap: p
            };
        }
    }
});
var v = {
    fo: (0, i._)(function () {
        var t;
        var that = this;
        var { liveInfo: { showId: s, externalSourceId: a } = {} } = that;
        if (s && a) {
            return (0, i.f)(
                ((t = {
                    data: {
                        ktt_show_id: s,
                        external_source_id: a
                    }
                }),
                (0, i.b)(
                    e(
                        {
                            url: '/api/ktt_group/activity_feeds/query_live_show_help_sell_feeds',
                            $c: true
                        },
                        t
                    )
                )).catch(i.e),
                function (t) {
                    var { result: { activityFeeds: e = [] } = {} } = t;
                    that.setData({
                        helpSellFeedsItemList: e.map((t) => (0, i.eL)(t))
                    });
                }
            );
        }
    }),
    fp: (0, i._)(function () {
        var that = this;
        if (!that._freshing) {
            that._freshing = true;
            that.setData({
                triggerHelpSellRefresh: true
            });
            return (0, i.G)(
                (0, o._)(
                    function () {
                        return (0, i.o)(function () {
                            return (0, i.f)(that.fo(), function () {
                                var { helpSellFeedsItemList: e = [], TOP_CATEGORY_MAP: i } = that;
                                if (0 === e.length) {
                                    that.setData({
                                        topCategorySelected: i.BROADCAST_GOODS
                                    });
                                }
                            });
                        }, i.q);
                    },
                    function (e, i) {
                        that.setData({
                            triggerHelpSellRefresh: false
                        });
                        that._freshing = false;
                        return (0, s._)(e, i);
                    }
                )
            );
        }
    })
};
var y = (0, i.b$)({
    d: {
        helpSellFeedsItemList: [],
        triggerHelpSellRefresh: false
    },
    m: e({}, v)
});
var f = {
    url: '/api/ktt_group/group_query/weak_auth/query_group_info_for_customer_for_live',
    auth: false,
    anti: 'antiContent',
    logFilter: p.f
};
var S = 50;
var I = {
    BROADCAST_GOODS: 'broadcastGoods',
    HELP_TO_SELL: 'helpToSell'
};
var M = {
    directHelpSell: 6236677,
    editHelpSell: 6236678,
    goShoppingCart: 6236679
};
var k = [
    {
        id: I.BROADCAST_GOODS,
        title: '直播商品',
        scrollTop: 0
    },
    {
        id: I.HELP_TO_SELL,
        title: '我要帮卖',
        scrollTop: 0
    }
];
(0, i.p)({
    b: [h, a.s, i.cc, y],
    p: {
        show: [
            2,
            false,
            function (t) {
                if (t && this.isHelpCommander && this.hasShow) {
                    this.fo();
                    (0, i.K)({
                        type: 'live_top_category_select',
                        tags: {
                            liveTopCategorySelect: I.HELP_TO_SELL
                        }
                    });
                }
                this.hasShow = true;
            }
        ],
        isB: [2, false],
        liveShowActivityVolist: [
            4,
            [],
            function (t) {
                if (Array.isArray(t) && t.length) {
                    this.s(e({}, this.so(t)));
                    this.si();
                }
            }
        ],
        isColoumTab: [2, true],
        liveInfo: [3, {}],
        isHelpCommander: [
            2,
            false,
            (0, i._)(function (t) {
                var that = this;
                return (0, i.D)(function () {
                    if (t) {
                        return (0, i.f)(that.fo(), function () {
                            var t = e({}, that.sp());
                            if (that.helpSellFeedsItemList.length > 0) {
                                t.topCategorySelected = I.HELP_TO_SELL;
                            }
                            that.s(t);
                            that.queryMyAdminPerm(false, () => {
                                that.s({
                                    canCreateModifyGroup: that.checkPerm('create_modify_group', false, true)
                                });
                            });
                        });
                    }
                });
            })
        ],
        trackingInfo: [3, {}],
        skuTrackingInfo: [3, {}],
        introGoodsInfo: [
            3,
            {},
            function (t) {
                var { goodsId: e, activityNo: i } = t || {};
                var { isColoumTab: o } = this;
                if (e && i) {
                    this.st(i);
                    if (o) {
                        this.handleTabSelect({
                            detail: {
                                value: i
                            }
                        });
                    }
                }
            }
        ]
    },
    d: {
        TOP_CATEGORY_MAP: I,
        tracking: M,
        recUniversalSrc: '10',
        topCategoryList: k,
        selectTabKey: '',
        loadActivityIndex: 0,
        showTopCategory: true,
        topCategorySelected: I.BROADCAST_GOODS,
        activityLoadIndexMap: {},
        showSkuSelector: false,
        selectGoodsInfo: {},
        activityInfoMap: {},
        curGoodsSkuMap: {},
        topCategoryTabs: [],
        topCategoryTabsMap: {},
        curActivityNo: '',
        shoppingCartLevel: {
            'z-index': 9990
        },
        $gray: {
            quantityThreshold: 200
        },
        activityNoList: [],
        activityTabsMap: {},
        hasMore: false,
        loadFinish: false,
        isLoading: false,
        triggerRefresh: false,
        scrollTop: 0,
        introGoodsInfo: {},
        curIntroGoodsId: '',
        introLock: false
    },
    lifetimes: {},
    hasShow: false,
    goodsIdx: 1,
    _freshing: false,
    activityNoList: '',
    m: {
        sf(t) {
            (0, i.O)({
                url: i.L.shoppingCart
            });
            this.$click({
                page_el_sn: M.goShoppingCart
            });
        },
        sg() {
            var { isB: t } = this;
            (0, i.O)({
                url: t ? i.L.allOrderManage : i.L.myOrderList
            });
        },
        sh: (0, i._)(function () {
            var that = this;
            if (!that._freshing) {
                that.goodsIdx = 0;
                that._freshing = true;
                that.s({
                    triggerRefresh: true
                });
                return (0, i.G)(
                    (0, o._)(
                        function () {
                            return (0, i.o)(function () {
                                return (0, i.f)(that.loadLiveBindActivityList(), function () {
                                    var { isColoumTab: o, selectTabKey: s, activityNoList: a } = that;
                                    var n = a[0] || '';
                                    var l = {
                                        hasMore: true,
                                        loadActivityIndex: 0
                                    };
                                    if (o) {
                                        n = a.includes(s) ? s : n;
                                        l.selectTabKey = n;
                                    }
                                    l.activityLoadIndexMap = t({}, '' + n, S);
                                    return (0, i.f)(
                                        that.getActivityInfo({
                                            collectionActivityNo: n
                                        }),
                                        function () {
                                            that.s(l);
                                        }
                                    );
                                });
                            }, i.q);
                        },
                        function (t, i) {
                            that.s({
                                triggerRefresh: false
                            });
                            that._freshing = false;
                            return (0, s._)(t, i);
                        }
                    )
                );
            }
        }),
        loadLiveBindActivityList: function () {
            var that = this;
            return (0, i.f)(
                (0, i.o)(function () {
                    var { isColoumTab: s, liveInfo: a } = that;
                    var { showId: n, externalSourceId: l } = a || {};
                    if (l && n) {
                        return (0, i.f)(
                            (0, r.q)({
                                data: {
                                    ktt_show_id: n,
                                    external_source_id: l
                                }
                            }),
                            function (a) {
                                var { liveShowActivityVolist: n, listStyle: l } = (0, i.k)(a, 'result.liveShowConfigVo') || {};
                                that.activityNoList = (n || []).map((t) => t.activityNo);
                                var c = e(
                                    e({}, that.so(n || [])),
                                    {},
                                    {
                                        isColoumTab: !l
                                    }
                                );
                                if (s !== c.isColoumTab) {
                                    c.activityLoadIndexMap = t({}, '' + that.activityNoList[0], S);
                                    c.loadActivityIndex = 0;
                                }
                                that.s(c);
                            }
                        );
                    }
                }, i.q)
            );
        },
        si: (0, i._)(function () {
            var that = this;
            var o = that.activityNoList[0] || '';
            if (o) {
                that.goodsIdx = 0;
                return (0, i.f)(
                    that.getActivityInfo({
                        collectionActivityNo: o
                    }),
                    function () {
                        that.s({
                            selectTabKey: o,
                            loadActivityIndex: 0,
                            activityLoadIndexMap: t({}, '' + o, S),
                            hasMore: true,
                            loadFinish: true
                        });
                    }
                );
            }
        }),
        loadMoreCacheList: (0, i._)(function () {
            var that = this;
            var { isColoumTab: o, loadActivityIndex: s, activityInfoMap: a, activityNoList: n, activityLoadIndexMap: l, selectTabKey: c } = that;
            var r = o ? c : n[s];
            var d = (0, i.k)(a, r + '.goodsList.length') || 0;
            var u = l[r] < d;
            var p = Math.min(l[r] + S, d);
            return (0, i.D)(function () {
                if (!o) {
                    return (0, i.D)(function () {
                        if (!u) {
                            var o = n[s + 1];
                            var a = !!o;
                            return (0, i.D)(function () {
                                if (a) {
                                    return (0, i.f)(
                                        that.getActivityInfo({
                                            collectionActivityNo: o
                                        }),
                                        function () {
                                            that.s(
                                                t(
                                                    t(
                                                        {
                                                            hasMore: true
                                                        },
                                                        'activityLoadIndexMap.' + o,
                                                        S
                                                    ),
                                                    'loadActivityIndex',
                                                    s + 1
                                                )
                                            );
                                        }
                                    );
                                }
                                that.s({
                                    hasMore: false
                                });
                            });
                        }
                        that.s(t(t({}, 'activityLoadIndexMap.' + r, p), 'hasMore', true));
                    });
                }
                that.s(t(t({}, 'activityLoadIndexMap.' + r, p), 'hasMore', u));
            });
        }),
        getActivityInfo(o) {
            var { collectionActivityNo: s } = o;
            var that = this;
            var { isB: l, isLoading: c } = this;
            if (!c && s) {
                this.s({
                    isLoading: true
                });
                var r = l ? u.g : f;
                this.$baseRequest(
                    e(
                        e({}, r),
                        {},
                        {
                            data: {
                                collectionActivityNo: s
                            }
                        }
                    )
                )
                    .then((o) => {
                        var {
                            goodsInfoWithSkuVoList: a = [],
                            serverTime: c,
                            status: r,
                            title: d,
                            showGoodsStockType: u,
                            activityType: p,
                            helpSellCopyActivity: g,
                            canMultiCopyHs: h,
                            multiCopyHs: v,
                            canMultiLevelHelpSell: y,
                            isDesignateToHelpSell: f
                        } = (0, i.k)(o || {}, 'result') || {};
                        var { canPartHelpSell: S, isHelpSellAct: I } = this.sj({
                            activityType: p,
                            helpSellCopyActivity: g,
                            canMultiCopyHs: h,
                            multiCopyHs: v,
                            canMultiLevelHelpSell: y,
                            isDesignateToHelpSell: f
                        });
                        var M = (a || []).filter((t) => {
                            var { quantity: e, desensitizedQuantity: i, goodsStatus: o } = t;
                            return o !== n.G.OFF_SHELVE && (l ? e : i) > 0;
                        });
                        var {
                            goodsMap: k,
                            list: L,
                            skuMap: C,
                            globalIdx: m
                        } = this.fl(M || [], {
                            serverTime: c,
                            collectionActivityNo: s,
                            canPartHelpSell: S,
                            isHelpSellAct: I,
                            startIdx: this.goodsIdx
                        });
                        this.goodsIdx = m;
                        this.s(
                            t(
                                t(
                                    t(
                                        {},
                                        'activityInfoMap.' + s,
                                        e(
                                            {
                                                goodsList: L,
                                                skuMap: C,
                                                serverTime: c,
                                                status: r,
                                                title: d,
                                                showGoodsStockType: u
                                            },
                                            this.sl({
                                                collectionActivityNo: s,
                                                skuMap: C,
                                                goodsMap: k
                                            })
                                        )
                                    ),
                                    'loadFinish',
                                    true
                                ),
                                'isLoading',
                                false
                            )
                        );
                    })
                    .catch(
                        (0, i._)(function (t) {
                            that.s({
                                loadFinish: true,
                                isLoading: false
                            });
                            var { errorMsg: e } = t;
                            return (0, i.D)(function () {
                                if ((e || '').indexOf('非社群团员') >= 0) {
                                    return (0, i.f)(
                                        (0, i.aj)({
                                            title: e,
                                            icon: 'none'
                                        }),
                                        function () {
                                            (0, i.dz)({
                                                url: i.L.index
                                            });
                                        }
                                    );
                                }
                            });
                        })
                    );
            }
        },
        sj(t) {
            var { activityType: e, helpSellCopyActivity: o, canMultiCopyHs: s, multiCopyHs: a, canMultiLevelHelpSell: n, isDesignateToHelpSell: l } = void 0 === t ? {} : t;
            var c = s && a === i.co.SECOND && o && o.status;
            return {
                isHelpSellAct:
                    (e === i.cm.DISTRIBUTION && o && o.status) ||
                    c ||
                    (e === i.cm.SHRAE_HELP_SELL && o && o.status === i.cn.HAS_SHARE_SELL) ||
                    (n && e === i.cm.DISTRIBUTION_HELPER && o && o.status === i.cn.HAS_SHARE_SELL),
                canPartHelpSell: l || (o && o.isDesignateToHelpSell)
            };
        },
        close() {
            var { topCategoryList: t } = this;
            t.forEach((t) => {
                t.scrollTop = 0;
            });
            this.s({
                topCategoryList: t
            });
            this.t('hideGoodsListPanel');
        },
        sk(t) {
            var { scrollTop: e, idx: o } = (0, i.g)(t);
            k[o].scrollTop = e;
        },
        sl(t) {
            var { collectionActivityNo: i, skuMap: o = {}, goodsMap: s } = t;
            var { activityInfoMap: a } = this;
            if (a[i]) {
                var { selectedList: n = [], selectSkuMap: l } = a[i];
                return n.length
                    ? (n || []).reduce(
                          (t, i) => {
                              var { goodsId: a } = o[i] || {};
                              var { count: n = 0 } = l[i] || {};
                              if (a && s[a]) {
                                  t.selectedList.push(i);
                                  t.selectSkuMap[i] = e({}, l[i]);
                                  t.goodsMap[a].count = n;
                              }
                              return t;
                          },
                          {
                              selectedList: [],
                              selectSkuMap: {},
                              goodsMap: s
                          }
                      )
                    : {
                          selectedList: [],
                          selectSkuMap: {},
                          goodsMap: s
                      };
            }
            return {
                selectedList: [],
                selectSkuMap: {},
                goodsMap: s
            };
        },
        handleTabSelect: (0, i._)(function (e) {
            var that = this;
            var { value: s } = (0, i.g)(e);
            var { selectTabKey: a, trackingInfo: n } = that;
            if (s !== a) {
                return (0, i.f)(
                    that.getActivityInfo({
                        collectionActivityNo: s
                    }),
                    function () {
                        that.s(
                            t(
                                t(
                                    {
                                        selectTabKey: s
                                    },
                                    'activityLoadIndexMap.' + s,
                                    S
                                ),
                                'hasMore',
                                true
                            )
                        );
                        if (n.categoryTab) {
                            that.$click({
                                page_el_sn: n.categoryTab
                            });
                        }
                    }
                );
            }
        }),
        sm() {
            var { trackingInfo: t } = this;
            if (t.categoryTab) {
                this.$impr({
                    page_el_sn: t.categoryTab
                });
            }
        },
        initPayResultListener() {
            i.J.cancel('payResult');
            i.J.listen('payResult', (t) => {
                if (t && t.result) {
                    this.$showToast({
                        title: '购买成功',
                        icon: 'none'
                    });
                }
                this.close();
                this.fy();
            });
        },
        fy() {
            var { activityInfoMap: e, selectTabKey: i } = this;
            var { goodsMap: o = {} } = e[i] || {};
            Object.keys(o).forEach((t) => {
                o[t].count = 0;
            });
            this.s(t(t(t({}, 'activityInfoMap.' + i + '.goodsMap', o), 'activityInfoMap.' + i + '.selectedList', []), 'activityInfoMap.' + i + '.selectSkuMap', {}));
        },
        handleSubmit() {
            var { isColoumTab: t, selectTabKey: e, activityInfoMap: o, activityNoList: s } = this;
            if (t) {
                this.sn({
                    collectionActivityNo: e
                });
            } else {
                var a = s.filter((t) => ((0, i.k)(o || {}, t + '.selectedList') || []).length);
                a.length > 1
                    ? this.sf()
                    : 1 === a.length
                    ? (this.sn({
                          collectionActivityNo: a[0]
                      }),
                      this.s({
                          selectTabKey: a[0]
                      }))
                    : this.$showToast({
                          title: '请选择商品',
                          icon: 'none'
                      });
            }
        },
        sn(t) {
            var { collectionActivityNo: e } = t;
            var { activityInfoMap: i } = this;
            var { goodsList: o, goodsMap: s, skuMap: a, selectedList: n = [], selectSkuMap: l } = i[e] || {};
            n.length
                ? this._handleSubmit({
                      goodsList: o,
                      goodsMap: s,
                      skuMap: a,
                      collectionActivityNo: e,
                      selectedList: n,
                      selectSkuMap: l
                  })
                : this.$showToast({
                      title: '请选择商品',
                      icon: 'none'
                  });
        },
        closeSkuSelector() {
            this.s({
                showSkuSelector: false
            });
        },
        handleShowDetailById(t) {
            var { id: e, collectionActivityNo: o, onlyBuy: s } = (0, i.g)(t);
            var { activityInfoMap: a } = this;
            var { goodsMap: n } = a[o] || {};
            var l = n[e];
            if (l) {
                this.s({
                    showSkuSelector: true,
                    selectGoodsInfo: l,
                    curActivityNo: o,
                    onlyDirectBuy: !!s
                });
            }
        },
        handleCountChange: (0, i.bM)(
            (0, i._)(function (o) {
                var { deltaCount: s, goodsId: a, selectedSkuId: n, curCount: l = 0, collectionActivityNo: c, toOrder: r } = o;
                var that = this;
                var { activityInfoMap: u } = that;
                var { goodsMap: p, selectedList: g = [], selectSkuMap: h = {}, skuMap: v, goodsList: y } = u[c] || {};
                var { count: f = 0 } = h[n] || {};
                return (0, i.d)(
                    function () {
                        if (!r) {
                            return (0, i.f)(
                                that._handleCountChange({
                                    deltaCount: s,
                                    goodsId: a,
                                    selectedSkuId: n,
                                    curCount: l,
                                    goodsMap: p,
                                    skuMap: v,
                                    selectedList: g,
                                    selectSkuMap: h,
                                    collectionActivityNo: c
                                }),
                                function (e) {
                                    var { nextSelectCount: o, selectedList: s } = e;
                                    var l = 'activityInfoMap.' + c;
                                    var { count: r = 0 } = p[a] || {};
                                    var u = r + o - f;
                                    that.s(
                                        t(
                                            t(t(t({}, l + '.selectedList', s), l + '.selectSkuMap.' + n + '.count', o), l + '.goodsMap.' + a + '.count', u),
                                            l + '.goodsMap.' + a + '.selectedSkuId',
                                            n
                                        )
                                    );
                                    that.updateSkuAmount(c, a, n, o).catch(i.e);
                                }
                            );
                        }
                        that._handleSubmit({
                            goodsList: y,
                            goodsMap: e(
                                e({}, (0, i.dB)(p)),
                                {},
                                t(
                                    {},
                                    a,
                                    e(
                                        e({}, p[a]),
                                        {},
                                        {
                                            selectedSkuId: n,
                                            count: s
                                        }
                                    )
                                )
                            ),
                            skuMap: v,
                            collectionActivityNo: c,
                            selectedList: [n],
                            selectSkuMap: e(
                                e({}, (0, i.dB)(h)),
                                {},
                                t({}, n, {
                                    count: s
                                })
                            )
                        });
                    },
                    function () {
                        that.hasAddOperate ||
                            ((0, i.K)({
                                type: 'order_filter',
                                tags: {
                                    orderFilter: 'addGoods'
                                }
                            }),
                            (that.hasAddOperate = true));
                    }
                );
            })
        ),
        ft(e) {
            var { goodsId: o, collectionActivityNo: s } = (0, i.g)(e);
            var a = 'activityInfoMap.' + s;
            if (o) {
                this.s(t(t({}, a + '.goodsMap.' + o + '.noStartGoodsSpike', false), a + 'goodsMap.' + o + '.goodsSpikeGoing', true));
            }
        },
        fu(e) {
            var { goodsId: o, collectionActivityNo: s } = (0, i.g)(e);
            var a = 'activityInfoMap.' + s;
            if (o) {
                this.s(t(t({}, a + '.goodsMap.' + o + '.hadEndGoodsSpike', true), a + '.goodsMap.' + o + '.goodsSpikeGoing', false));
            }
        },
        so: (t) =>
            (t || []).reduce(
                (t, e, i) => {
                    var { activityNo: o, title: s } = e;
                    t.activityNoList.push(o);
                    t.activityTabsMap[o] = {
                        formatName: i + 1 + '-' + (0, d.g)(s, 8),
                        title: s,
                        tabKey: o
                    };
                    return t;
                },
                {
                    activityNoList: [],
                    activityTabsMap: {}
                }
            ),
        sp: () =>
            k.reduce(
                (t, e) => {
                    var { id: i, title: o } = e;
                    t.topCategoryTabs.push(i);
                    t.topCategoryTabsMap[i] = {
                        formatName: o,
                        tabKey: i
                    };
                    return t;
                },
                {
                    topCategoryTabs: [],
                    topCategoryTabsMap: {}
                }
            ),
        sq(t) {
            var { value: e } = (0, i.g)(t);
            var { topCategorySelected: o } = this;
            (0, i.K)({
                tags: {
                    type: 'live_top_category_select',
                    liveTopCategorySelect: e
                }
            });
            if (e !== o) {
                this.s({
                    topCategorySelected: e,
                    topCategoryList: k
                });
            }
        },
        sr() {
            this.close();
            this.t('onEditSetting');
        },
        ss(t) {
            var { activityNo: e } = (0, i.g)(t);
            var { isB: o } = this;
            (0, i.bK)(e, {
                isSelf: o
            });
        },
        handleIntroGoods: (0, i._)(function (t) {
            var that = this;
            var { goodsId: o, collectionActivityNo: s, isStart: a } = (0, i.g)(t);
            var { liveInfo: n } = that;
            var { showId: l } = n || {};
            if (!that.introLock) {
                that.introLock = true;
                that.$showLoading();
                return (0, i.G)(
                    (0, i.o)(
                        function () {
                            return (0, i.f)(
                                that.$baseRequest({
                                    url: '/api/ktt_group/live_show/introduce_goods',
                                    $c: true,
                                    data: {
                                        ktt_show_id: l,
                                        goods_id: o,
                                        activity_no: s,
                                        operate_type: a ? 0 : 1
                                    }
                                }),
                                function (t) {
                                    that.$hideLoading();
                                    if (null == t ? void 0 : t.success) {
                                        that.$showToast({
                                            title: a ? '开始讲解' : '讲解结束'
                                        });
                                    }
                                    that.t('onIntroGoods', {
                                        introGoodsInfo: a
                                            ? {
                                                  goodsId: o,
                                                  activityNo: s
                                              }
                                            : {}
                                    });
                                    that.introLock = false;
                                }
                            );
                        },
                        function () {
                            that.$hideLoading();
                            that.introLock = false;
                        }
                    )
                );
            }
        }),
        st: (0, i._)(function (o) {
            var that = this;
            return (0, i.G)(
                (0, i.o)(
                    function () {
                        var { isB: a } = that;
                        var l = a ? u.g : f;
                        return (0, i.f)(
                            that.$baseRequest(
                                e(
                                    e({}, l),
                                    {},
                                    {
                                        data: {
                                            collectionActivityNo: o
                                        }
                                    }
                                )
                            ),
                            function (l) {
                                var {
                                    goodsInfoWithSkuVoList: c = [],
                                    serverTime: r,
                                    status: d,
                                    title: u,
                                    showGoodsStockType: p,
                                    activityType: g,
                                    helpSellCopyActivity: h,
                                    canMultiCopyHs: v,
                                    multiCopyHs: y,
                                    canMultiLevelHelpSell: f,
                                    isDesignateToHelpSell: S
                                } = (0, i.k)(l || {}, 'result') || {};
                                var { canPartHelpSell: I, isHelpSellAct: M } = that.sj({
                                    activityType: g,
                                    helpSellCopyActivity: h,
                                    canMultiCopyHs: v,
                                    multiCopyHs: y,
                                    canMultiLevelHelpSell: f,
                                    isDesignateToHelpSell: S
                                });
                                var k = (c || []).filter((t) => {
                                    var { quantity: e, desensitizedQuantity: i, goodsStatus: o } = t;
                                    return o !== n.G.OFF_SHELVE && (a ? e : i) > 0;
                                });
                                var L = 0;
                                var { activityInfoMap: C } = that;
                                if (C[o]) {
                                    var { goodsList: m, goodsMap: _ } = C[o];
                                    var T = m[0];
                                    if (null == _ ? void 0 : _[T]) {
                                        var { globalIdx: A } = _[T];
                                        L = Math.max(A - 1, 0);
                                    }
                                }
                                var {
                                    goodsMap: b,
                                    list: N,
                                    skuMap: H
                                } = that.fl(k || [], {
                                    serverTime: r,
                                    collectionActivityNo: o,
                                    canPartHelpSell: I,
                                    isHelpSellAct: M,
                                    startIdx: L
                                });
                                that.s(
                                    t(
                                        {},
                                        'activityInfoMap.' + o,
                                        e(
                                            {
                                                goodsList: N,
                                                skuMap: H,
                                                serverTime: r,
                                                status: d,
                                                title: u,
                                                showGoodsStockType: p
                                            },
                                            that.sl({
                                                collectionActivityNo: o,
                                                skuMap: H,
                                                goodsMap: b
                                            })
                                        )
                                    )
                                );
                            }
                        );
                    },
                    function (t) {
                        that.$error({
                            msg: 'query live info',
                            data: t
                        });
                    }
                )
            );
        }),
        showCurIntroGoods: (0, i._)(function (t, e) {
            var that = this;
            return (0, i.G)(
                (0, i.o)(
                    function () {
                        return (0, i.f)(that.st(e), function () {
                            that.handleShowDetailById({
                                detail: {
                                    id: t,
                                    collectionActivityNo: e
                                }
                            });
                        });
                    },
                    function (t) {
                        that.$error({
                            msg: 'show live intro error',
                            data: t
                        });
                    }
                )
            );
        }),
        su(t) {
            var { handBuySkuInfo: e, collectionActivityNo: o } = (0, i.g)(t);
            var { skuId: s, count: a, goodsId: n } = e;
            this.handleCountChange({
                deltaCount: a,
                goodsId: n,
                selectedSkuId: s,
                collectionActivityNo: o,
                toOrder: true
            });
        }
    }
});
</script>
<style>
.av1 {
    color: #58595b;
}
.av2 {
    background-color: #fff;
}
.av2.av3 .av4 {
    height: calc(80vh - 108rpx - 140rpx - constant(safe-area-inset-bottom));
    height: calc(80vh - 108rpx - 140rpx - env(safe-area-inset-bottom));
}
.av2.av3 .av4.av5 {
    height: calc(80vh - 108rpx - 140rpx - 80rpx - constant(safe-area-inset-bottom));
    height: calc(80vh - 108rpx - 140rpx - 80rpx - env(safe-area-inset-bottom));
}
.av2.av3 .av6,
.av2.av3 .av6.av5 {
    height: calc(80vh - 108rpx - 140rpx + 1px - constant(safe-area-inset-bottom));
    height: calc(80vh - 108rpx - 140rpx + 1px - env(safe-area-inset-bottom));
}
.av2 .av7 {
    padding: 0;
}
.av2 .av8 {
    padding: 0 32rpx;
}
.av2 .fo {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 108rpx;
    justify-content: space-between;
    position: relative;
}
.av2 .fo .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 44rpx;
    padding: 0 32rpx;
    text-align: left;
}
.av2 .fo .right {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 22rpx;
    line-height: 24rpx;
}
.av2 .fo .right .av9 {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-left: 15rpx;
    margin-right: 32rpx;
}
.av2 .fo .right .gp {
    height: 36rpx;
    margin-bottom: 8rpx;
    width: 36rpx;
}
.av2 .fo .right .g0,
.av2 .fo .right .gp {
    background-repeat: no-repeat;
    background-size: contain;
}
.av2 .fo .right .g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4530.png.slim.png');
    height: 48rpx;
    margin: 30rpx 18rpx;
    width: 48rpx;
}
.av2 .fo .right .ch {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e88b.png.slim.png');
}
.av2 .fo .right .av_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3ba3.png.slim.png');
}
.av2 .fo .h6 {
    margin-left: -32rpx;
}
.av2 .av- {
    padding: 24rpx 32rpx;
}
.av2 .awa {
    background-color: #f5f5f5;
    height: 24rpx;
}
.av2 .z2 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    box-sizing: border-box;
    padding: 24rpx 32rpx;
}
.av2 .av4 {
    height: 70vh;
    height: calc(80vh - 108rpx - constant(safe-area-inset-bottom));
    height: calc(80vh - 108rpx - env(safe-area-inset-bottom));
    width: 100%;
}
.av2 .av4.av5 {
    height: calc(80vh - 108rpx - 80rpx - constant(safe-area-inset-bottom));
    height: calc(80vh - 108rpx - 80rpx - env(safe-area-inset-bottom));
}
.av2 .av6 {
    height: 70vh;
    width: 100%;
}
.av2 .av6,
.av2 .av6.av5 {
    height: calc(80vh - 108rpx + 1px - constant(safe-area-inset-bottom));
    height: calc(80vh - 108rpx + 1px - env(safe-area-inset-bottom));
}
.av2 .w_ {
    background: #fff;
    z-index: 3;
}
.av2 .awb {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.av2 .awb .hk {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.av2 .awc {
    background-color: #f5f5f5;
}
.av2 .awd {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    height: 74rpx;
    justify-content: space-between;
    margin: 24rpx 32rpx 0;
    padding: 0 16rpx;
}
.av2 .awd,
.av2 .awd .awe {
    align-items: center;
    display: flex;
    font-size: 26rpx;
}
.av2 .awd .awe {
    color: #9c9c9c;
}
.av2 .awd .awe::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/949b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 26rpx;
    width: 26rpx;
}
.av2 .ek {
    align-items: center;
    background-color: #fff;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    justify-content: space-between;
    line-height: 1;
    margin-top: 24rpx;
    padding: 24rpx 32rpx;
    position: -webkit-sticky;
    position: sticky;
    top: -1px;
    z-index: 3;
}
.av2 .ek:first-child {
    margin-top: 0;
}
.av2 .ek .t {
    flex: 1;
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100rpx;
    word-break: break-all;
}
.av2 .ek .awe {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    margin-left: 40rpx;
}
.av2 .ek .awe::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/949b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 26rpx;
    width: 26rpx;
}
.av2 .abd {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.av2 .abd .z2:first-child {
    padding-top: 0;
}
.av2 .abd .z2:last-child {
    border-bottom: none;
}
.av2 .awf {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    padding: 18rpx 32rpx;
}
.awg {
    color: #58595b;
    font-size: 32rpx;
    font-weight: 400;
}
</style>
