Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.f = void 0;
var i = require('../../@babel/runtime/a');
var o = require('../../@babel/runtime/w');
var e = require('../../c');
var r = require('./gc.js');
var t = require('./gd.js');
exports.f = (s) => {
    var {
        goodsId: c = 0,
        goodsName: n = '',
        description: a,
        formatGoodsDesc: u,
        quantity: g,
        thumbUrl: m,
        hdThumbUrl: l,
        imageUrls: d = [],
        goodsDetailImageUrls: p,
        skuList: P = [],
        costPriceLow: y = 0,
        costPriceHigh: L,
        originPriceLow: f,
        originPriceHigh: S,
        minEarnPrice: h,
        discountRuleList: w = [],
        tags: N = [],
        customTags: b = [],
        goodsTagList: _ = [],
        icons: I = [],
        isCollect: k = false,
        discountPercent: v = 0,
        scGoodsRestrictionInfo: T = null,
        goodsPropertyInfo: q = [],
        minSkuPrice: R = 0,
        maxSkuPrice: Y = 0,
        resourcePoolInfo: C = {},
        suggestPriceLow: E,
        profitRateLow: x = 0,
        resourceGoodsSubGroupVo: H = {},
        hasNotClosingTag: U = false,
        categoryInfo: D = {},
        goodsPropertyList: G = []
    } = s;
    var M = {};
    var {
        restrictSkuPriceLow: j,
        hasConfigCommission: Q,
        commissionRate: A,
        ignoreFullReduction: F = false,
        marketPrice: O,
        buyQuantityLimit: B,
        ignoreQuantityDiscount: V = false,
        officialSubsidyAmount: z
    } = T || {};
    M._scPriceLimit = !!j;
    M._suggestPriceLow = E;
    M._suggestPriceLowYuan = e.N.price(M._suggestPriceLow, 100);
    M.scCommissionLimitStatus = 0;
    if (Q && A) {
        M.supplyGoodsConfig = {
            commissionRate: A
        };
        M.scCommissionLimitStatus = 1;
        M._scMinSalary = Math.floor((A * M._suggestPriceLow) / 100000);
        M._scMinSalaryYuan = e.N.price(M._scMinSalary, 100);
    }
    M._scProfit = e.N.price(M._suggestPriceLow - y - (M._scMinSalary || 0), 100);
    M._profitRateLow = x > 0 ? x / 10 + '%' : '0%';
    var J = (P || []).map((i) => {
        var { originPrice: r, quantityType: t = 0, costPriceLow: s, costPriceHigh: c, scSkuRestrictionInfo: n } = i;
        i.price = r;
        i.quantityType = t;
        i.costPriceLowYuan = e.N.price(s, 100);
        i.costPriceHighYuan = e.N.price(c, 100);
        i.scPriceLimitStatus = 0;
        if (n && n.skuPrice && n.hasConfigSkuPrice) {
            i.price = n.skuPrice;
            i.scPriceLimitStatus = 1;
        }
        return o(
            o({}, i),
            {},
            {
                isOnSale: i.isOnSale ? 1 : 0
            }
        );
    });
    var K = (w || []).map((i) => {
        var { discountParam: e = 0, bottomLimit: r, topLimit: t = 0 } = i;
        return o(
            o({}, i),
            {},
            {
                discountTitle: (e / 10).toFixed(1) + '折',
                discountDetail: t === r || t > 10000 ? r + '件起批' : r + '-' + t + '件起批'
            }
        );
    });
    var W = (q || []).map((i) =>
        o(
            o({}, i),
            {},
            {
                valueString: (i.values || []).join('/')
            }
        )
    );
    var X = a;
    if (W.length > 0) {
        X = [a, '商品详情：', W.map((i) => i.name + '：' + i.valueString).join('\n')].filter((i) => !!i).join('\n');
    }
    var Z = R === Y ? e.N.price(R, 100) : e.N.price(R, 100) + '-' + e.N.price(Y, 100);
    if (B && B > 0) {
        M.multiLimitBuyIndex = [3, B - 1];
        M._goodsConfig = {
            multiLimitBuyIndex: i(i(i(i({}, r.E.isRequired, false), r.E.type, t.E.array), r.E.canEdit, false), r.E.disableMessage, '不支持修改')
        };
    }
    var $ = H.resourceGoodsSubGroupName || '';
    var ii = I || [];
    if (U) {
        ii = [...ii, 'https://promotion.pddpic.com/promo/ktt/wx/6a4b.png.slim.png'];
    }
    return o(
        {
            goodsId: c,
            goodsName: n,
            description: u || X,
            categoryName: $,
            isSysDefault: !$,
            totalQuantity: g,
            thumbUrl: m,
            hdThumbUrl: l,
            imageUrls: d,
            goodsDetailImageUrls: p,
            skuList: J,
            costPriceLow: y,
            costPriceLowYuan: e.N.price(y, 100),
            costPriceHigh: L,
            costPriceHighYuan: e.N.price(L, 100),
            originPriceLow: f,
            originPriceLowYuan: e.N.price(f, 100),
            originPriceHigh: S,
            originPriceHighYuan: e.N.price(S, 100),
            minEarnPrice: h,
            minEarnPriceYuan: e.N.price(h, 100),
            marketPrice: O,
            discountRuleList: K,
            tags: N,
            customTags: b,
            icons: ii,
            quantityType: J.find((i) => 1 === i.quantityType) ? 1 : 0,
            isCollect: k,
            discountPercent: v,
            ignoreFullReduction: F,
            goodsPropertyInfo: W,
            ignoreQuantityDiscount: V,
            officialSubsidyAmount: z,
            officialSubsidyAmountYuan: e.N.price(z, 100),
            _goodsTagList: _,
            _skuYuan: Z,
            _resourcePoolInfo: C,
            categoryInfo: D,
            goodsPropertyList: G
        },
        M
    );
};
