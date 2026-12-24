Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.R = exports.L = exports.G = void 0;
exports.a = o;
exports.b = u;
exports.f = function (s) {
    var { goodsList: t, useRecycle: i = false, serverTime: r, subActivityType: n } = s;
    var p = i ? 10 : 32;
    var c = [];
    var d = 0;
    var { tabsSortMap: m, sortList: l } = t.reduce(
        (e, s) => {
            var { displayCategoryName: t, categoryName: i } = s;
            var a = t || i;
            e.tabsSortMap[a] ? e.tabsSortMap[a].push(s) : ((e.tabsSortMap[a] = [s]), e.sortList.push(a));
            return e;
        },
        {
            tabsSortMap: {},
            sortList: []
        }
    );
    var g = 0;
    var y = '';
    var {
        soldOutGoodsMap: b,
        tabs: f,
        tabsMap: M,
        goodsMap: v,
        maxActivitySubsidyAmount: k,
        list: h,
        skuMap: S
    } = l
        .reduce((e, s) => e.concat(m[s]), [])
        .reduce(
            (s, t, m) => {
                var l = e({}, t);
                var { goodsInfo: b, skuMap: f } = u({
                    goodsInfo: l,
                    serverTime: r,
                    subActivityType: n
                });
                Object.assign(l, b, {
                    originIndex: m
                });
                Object.assign(s.skuMap, f);
                delete l.skuList;
                if (l.foreignGoodsId && 7 === l.sourceType) {
                    y = l.foreignGoodsId;
                }
                var { categoryName: M, goodsId: v, displayCategoryName: k = '', quantity: h, tabKey: S, skuIdList: N, startBuy: x, desensitizedQuantity: I, goodsStatus: P } = l;
                var L = I || h;
                l.isOffShelves = P === a.OFF_SHELVE;
                s.goodsMap[v] = l;
                if (L <= 0 || o(l, r).hadEndGoodsSpike || (x && L < x) || l.isOffShelves) {
                    c.push(v);
                    s.soldOutGoodsMap[v] = l;
                    return s;
                }
                s.list.push(v);
                Object.assign(l, {
                    index: d++
                });
                var O = 0;
                if (s.tabsMap[S]) {
                    var A = s.tabsMap[S].list;
                    A[(O = A.length - 1)].length < p ? s.tabsMap[S].list[O].push(v) : ((O = A.length), (s.tabsMap[S].list[O] = [v]), i && (s.tabsMap[S].fragDexList[O] = g++));
                    s.tabsMap[S].visibleCount++;
                } else {
                    s.tabs.push(S);
                    var T = k || M;
                    s.tabsMap[S] = {
                        categoryName: T,
                        formatColumnName: T,
                        formatName: T,
                        tabKey: S,
                        list: [[v]],
                        visibleCount: 1,
                        showTopLine: s.tabs.length - 1 > 0
                    };
                    if (i) {
                        s.tabsMap[S].fragDexList = [g++];
                    }
                }
                var G = e(
                    e({}, l),
                    {},
                    {
                        tabKey: S,
                        tabsIndex: O
                    }
                );
                s.goodsMap[v] = G;
                N.forEach((e) => {
                    s.skuMap[e].tabsIndex = O;
                });
                return s;
            },
            {
                tabs: [],
                tabsMap: {},
                skuMap: {},
                goodsMap: {},
                goodsMapSingle: {},
                list: [],
                soldOutGoodsMap: {}
            }
        );
    return {
        soldOutGoodsMap: b,
        tabs: f,
        tabsMap: M,
        goodsMap: v,
        list: h,
        skuMap: S,
        maxActivitySubsidyAmount: k,
        soldOutGoodsList: c,
        foreignGoodsId: y
    };
};
exports.g = r;
var e = require('../../@babel/runtime/w');
var s = require('../../c');
var t = require('./gh.js');
require('../../n/bh/a');
var i = require('./kx.js');
var a =
    ((exports.L = 32),
    (exports.R = 10),
    (exports.G = {
        ON_SALE: 1,
        OFF_SHELVE: 5
    }));
function o(e, s) {
    var { spikeStartTime: t, spikeEndTime: i, goodsActivityType: a } = e;
    if (1 === a) {
        var o = t - s;
        return {
            noStartGoodsSpike: s < t,
            goodsSpikeGoing: s > t && s < i,
            lessThan3MinutesSpike: o <= 180000 && o > 0,
            hadEndGoodsSpike: s > i
        };
    }
    return {};
}
function r(e) {
    var { goodsCover: t, picUrlList: i, subActivityType: a } = e;
    return t || (i || [])[0] || (0, s.ed)(9 === a);
}
function n(e) {
    var s = e.toString();
    if (s.length < 6) {
        return s;
    }
    if (s.indexOf('.') >= 0) {
        var [t] = s.split('.');
        return t;
    }
    var i = parseInt(s);
    return isNaN(i) ? s : i > 1000 ? Math.floor(i / 1000) + '千' : i > 10000 ? Math.floor(i / 1000) + '万' : i > 1000000 ? Math.floor(i / 1000) + '百万' : void 0;
}
function u(a) {
    var { goodsInfo: u, serverTime: p, subActivityType: c = 0 } = a;
    var {
        categoryName: d,
        goodsId: m,
        supplyGoodsConfig: l,
        skuList: g = [],
        displayCategoryName: y = '',
        marketPrice: b = 0,
        minOnSaleNormalPrice: f,
        maxOnSaleGroupPrice: M
    } = u;
    var v = (0, i.t)(y || d);
    var k = (0, s.eJ)(g, {
        goodsId: m,
        tabKey: v
    });
    var {
        categoryList: h,
        categoryListMap: S,
        skuMap: N = {},
        isOnePrice: x,
        minPrice: I,
        maxPrice: P,
        skuNum: L,
        totalQuantity: O,
        skuIdList: A,
        minCommissionPrice: T,
        maxCommissionPrice: G,
        allSkuImgUrlArray: C,
        costPriceYuanInterval: E,
        specNameStr: q,
        specParentNameStr: Y
    } = k;
    var j = s.N.price(I || f, 100);
    var D = s.N.price(P || M, 100);
    var { isAssist: K, assistInfo: R } = (function (i, a) {
        var { boostDiscountVO: o } = i;
        var { minPrice: r = 0 } = a;
        var n = (0, s.k)(o || {}, 'aidBuyDetailVO') || {};
        var u = (0, s.k)(n, 'targetAssistant') || (0, s.k)(o, 'helpNum') || 0;
        var p = (0, s.k)(n, 'batchDiscountAmount');
        var c = (0, s.k)(o || {}, 'ownerGroupQrCode') || '';
        var d = (0, s.k)(o, 'helpPrice') || 0;
        var m = (0, s.k)(n, 'helpType');
        var l = p ? s.N.price(p, 100) : s.N.price(r - d, 100);
        return {
            isAssist: void 0 !== n.status && n.status !== t.A.NONE,
            assistInfo: e(
                e({}, n),
                {},
                {
                    helpType: void 0 === m ? (o || {}).helpType : m,
                    helpPriceYuan: s.N.price(Math.max(r - Math.round(100 * l), 1), 100),
                    discountYuan: l,
                    targetAssistant: u,
                    ownerGroupQrCode: c
                }
            )
        };
    })(u, k);
    var _ = K ? R.helpPriceYuan : x ? j : j + '-' + D;
    var w = K ? j : b ? s.N.price(b || 0, 100) : '';
    var B = '';
    var F = '';
    var Q = 0;
    var U = '';
    var V = '';
    if (E[1] - 0 > 0) {
        var H = E[0] === E[1] ? E[0] : E[0] + '-' + E[1];
        B = '供货价' + H + '元';
        F = '成本价' + H + '元';
        Q = '供货价';
        U = '成本价';
        V = H;
    } else if (G > 0) {
        var z = s.N.price(T, 100);
        var J = s.N.price(G, 100);
        var W = n(z);
        var X = n(J);
        T === G
            ? ((B = '帮卖赚' + z + '元'), (F = '佣金' + z + '元'), (V = z), (Q = '帮卖赚'), (U = '佣金'))
            : ((B = '帮卖赚' + z + '-' + J + '元'), (F = '佣金' + z + '-' + J + '元'), (V = W !== X ? W + '-' + X : W), (Q = '帮卖赚'), (U = '佣金'));
    }
    var Z = L <= 1 ? A[0] : '';
    return {
        skuMap: N,
        goodsInfo: Object.assign(
            {},
            u,
            e(
                e(
                    {
                        count: 0,
                        fmtPrice: _,
                        originMinPriceYuan: j,
                        originMaxPriceYuan: D,
                        fmtMarketPrice: w,
                        selectedSkuId: Z,
                        selectSkuName: (Z && N[Z] && N[Z].selectSkuName) || '',
                        imgUrl: r(
                            e(
                                e({}, u),
                                {},
                                {
                                    subActivityType: c
                                }
                            )
                        ),
                        commissionRate: ((l || {}).commissionRate || 0) / 1000,
                        visible: true,
                        quantity: O,
                        skuNum: L,
                        skuIdList: A,
                        categoryList: h,
                        categoryListMap: S
                    },
                    o(u, p)
                ),
                {},
                {
                    fmtCommissionPrice: B,
                    fmt2BCommissionPrice: F,
                    fmtCommissionPriceType: Q,
                    fmt2BCommissionPriceType: U,
                    fmtCommisionAmount: V,
                    allSkuImgUrlArray: C,
                    isAssist: K,
                    assistInfo: R,
                    tabKey: v,
                    specNameStr: q,
                    specParentNameStr: Y
                }
            )
        )
    };
}
