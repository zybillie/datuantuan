Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.l = exports.h = exports.g = exports.f = exports.d = exports.c = exports.b = exports.a = void 0;
var i = require('../../@babel/runtime/y');
var o = require('../../@babel/runtime/w');
var r = require('../../c');
var e = require('./a8.js');
var t = require('./kn.js');
var n = require('./f6.js');
var a = require('./f5.js');
var u = ['expressType', 'activityInfo', 'goodsList', 'shippingInfo', 'mallPromotionList', 'platformPromotion', 'activityPriceDetail'];
var s = [
    'goodsId',
    'goodsName',
    'limitBuy',
    'startBuy',
    'minBuy',
    'ignoreVipDiscount',
    'ignoreFullReduction',
    'purchasedNum',
    'hasTierPrice',
    'giftConfigured',
    'skuId',
    'marketPrice',
    'price',
    'groupPrice',
    'thumbUrl',
    'specifications',
    'goodsNumber',
    'mayGivingGoods',
    'invalidCode',
    'invalidReason',
    'quantity'
];
var c = (i) => {
    if (!i) {
        return {};
    }
    var o = (0, r.am)();
    return {
        endTimeDay: Math.floor((i - o) / 86400000) || 0,
        endTime: i
    };
};
var d = function (i, o, r) {
    if (void 0 === i) {
        i = false;
    }
    if (void 0 === o) {
        o = 0;
    }
    if (void 0 === r) {
        r = 0;
    }
    return i || (o && r < o) || r <= 0;
};
var p =
    ((exports.l = (0, r._)(function (i, e) {
        var n;
        if (void 0 === i) {
            i = 0;
        }
        if (void 0 === e) {
            e = true;
        }
        return (0, r.n)(
            (0, r.o)(
                function () {
                    return (0, r.D)(function () {
                        if (i) {
                            return (0, r.f)(
                                (0, r.b)(
                                    o(
                                        o({}, t.g),
                                        {},
                                        {
                                            url: t.g.url.replace('{address_id}', i + ''),
                                            convertToCamel: true,
                                            noErrorToast: e
                                        }
                                    )
                                ),
                                function (i) {
                                    n = i;
                                }
                            );
                        }
                    });
                },
                function (i) {
                    (0, r.aJ)({
                        msg: 'load address fail',
                        e: i
                    });
                }
            ),
            function () {
                if (null == n ? void 0 : n.addressId) {
                    var { province: i, city: r, district: e, address: t } = n;
                    return o(
                        o({}, n),
                        {},
                        {
                            addressStr: i + (i === r ? '' : r) + e + t
                        }
                    );
                }
                return null;
            }
        );
    })),
    function (i) {
        if (void 0 === i) {
            i = [];
        }
        var o = {};
        return i.filter((i) => i.goodsNum > 0).reduce((i, r) => (o[r.skuId] ? i : ((o[r.skuId] = 1), i.concat([r]))), []);
    });
var l = function (i) {
    var { mallPromotionList: e = [], platformPromotion: t, activityPriceDetail: n } = void 0 === i ? {} : i;
    var {
        mallCouponFullReductionPrice: u = 0,
        mallCouponMemberPrice: s = 0,
        mallMultiDiscountPrice: d = 0,
        totalPromotionPrice: p = 0,
        payPrice: l = 0,
        orderPrice: m = 0,
        afterDiscountPrice: f = 0
    } = n || {};
    var v = [];
    if (u > 0) {
        var P = e.filter((i) => i.discountType === a.D.FULL_REDUCTION);
        v.push({
            icon: (0, r.u)('wx/8d4c'),
            displayName: 1 === P.length ? P[0].displayName : '满减优惠',
            discountYuan: r.N.price(u, 100)
        });
    }
    if (d > 0) {
        var y = e.find((i) => i.discountType === a.D.MULTI_DISCOUNT);
        v.push({
            icon: (0, r.u)('wx/4d7b'),
            displayName: y && y.displayName,
            discountYuan: r.N.price(d, 100)
        });
    }
    (() => {
        var i = e.find((i) => i.promotionType === a.D.MALL_COUPON);
        if (i && i.discount > 0) {
            v.push(
                o(
                    {
                        icon: (0, r.u)('wx/ed0c'),
                        displayName: i.displayName,
                        discountYuan: r.N.price(i.discount, 100)
                    },
                    c(i.endTime)
                )
            );
        }
    })();
    if (s > 0) {
        var g = e.find((i) => i.discountType === a.D.VIP);
        v.push({
            icon: (0, r.u)('wx/8594'),
            displayName: g && g.displayName,
            discountYuan: r.N.price(s, 100)
        });
    }
    if (t && t.discount > 0) {
        v.push(
            o(
                {
                    icon: (0, r.u)('wx/3c0c'),
                    displayName: '红包优惠',
                    discountYuan: r.N.price(t.discount, 100)
                },
                c(t.endTime)
            )
        );
    }
    return {
        totalPromotionPrice: p || 0,
        totalPromotionPriceYuan: r.N.price(p, 100),
        payPrice: l || 0,
        payPriceYuan: r.N.price(l, 100),
        orderPrice: m || 0,
        orderPriceYuan: r.N.price(m, 100),
        afterDiscountPrice: f || 0,
        afterDiscountPriceYuan: r.N.price(f, 100),
        displayPromotionList: v,
        mallPromotionList: e,
        platformPromotion: t
    };
};
exports.f = (i) => {
    return o(
        o({}, i),
        {},
        {
            distanceStr: ((r = null == i ? void 0 : i.distance), !r || r > 100000 ? '' : r < 1000 ? '距你' + r + 'm' : '距你' + (r / 1000).toFixed(1) + 'km')
        }
    );
    var r;
};
exports.b = (e) => {
    var { expressType: t, activityInfo: a, goodsList: c, shippingInfo: p, mallPromotionList: m, platformPromotion: f, activityPriceDetail: v } = e;
    var P = i(e, u);
    var { activityNo: y = '' } = a || {};
    var g = false;
    var N = '';
    var h = false;
    var I = false;
    var x = {};
    var k = (c || []).map((e) => {
        var {
            goodsId: t,
            goodsName: a = '',
            limitBuy: u,
            startBuy: c,
            minBuy: p,
            ignoreVipDiscount: l,
            ignoreFullReduction: m,
            purchasedNum: f,
            hasTierPrice: v = false,
            giftConfigured: P = false,
            skuId: k,
            marketPrice: T,
            price: D = 0,
            groupPrice: L,
            thumbUrl: U,
            specifications: b,
            goodsNumber: C,
            mayGivingGoods: G,
            invalidCode: B,
            invalidReason: M = '',
            quantity: _ = 0
        } = e;
        var S = i(e, s);
        if (!g && v) {
            g = true;
        }
        var q = B === n.G.SOLD_OUT || d(false, c, _);
        var Y = B === n.G.LIMIT_BUY_USE_UP || !!(u && f && u > 0 && f > 0 && u <= f);
        var O = B === n.G.SPIKE_INACTIVE;
        x[t] ||
            (x[t] = o(
                o(
                    {
                        goodsId: t,
                        goodsName: a,
                        giftConfigured: P,
                        ignoreVipDiscount: !!l,
                        ignoreFullReduction: !!m,
                        isLimitBuyUseUp: Y,
                        isSpikeGoodsInactive: O,
                        hasTierPrice: v,
                        limitBuy: u,
                        minBuy: p,
                        startBuy: c,
                        purchasedNum: f,
                        marketPrice: T
                    },
                    S
                ),
                {},
                {
                    skuMap: {}
                }
            ));
        if (Y && !h) {
            h = true;
        }
        I || 0 !== D || (I = true);
        x[t].skuMap[k] = {
            skuId: k,
            selectSkuName: b || '',
            thumbnailUrl: U || (0, r.ed)(),
            quantity: _,
            isSoldOut: q,
            skuPrice: D,
            fmtSkuPrice: r.N.price(D, 100),
            groupPrice: L,
            fmtGroupPrice: r.N.price(L, 100),
            givingGoods: G
                ? o(
                      o({}, G),
                      {},
                      {
                          fmtMarketPrice: r.N.price(G.marketPrice, 100)
                      }
                  )
                : null,
            invalidReason: M,
            invalidCode: B
        };
        N || q || Y || (N = U || (0, r.ed)());
        return {
            activityNo: y,
            goodsId: t,
            skuId: k,
            goodsNum: Math.max(C || 0, 1)
        };
    });
    var T = o(
        o(o({}, a), P),
        {},
        {
            thumbnailUrl: N
        }
    );
    var D = l({
        mallPromotionList: m,
        platformPromotion: f,
        activityPriceDetail: v
    });
    return {
        activityNo: y,
        skuGoodsList: k,
        activityInfo: T,
        goodsMap: x,
        amountInfo: D,
        hasLadderPriceGoods: g,
        hasNewLimitBuyUseUpGoods: h,
        isZeroSignUpActivity: I
    };
};
exports.c = l;
exports.a = function (i) {
    if (void 0 === i) {
        i = [];
    }
    var o = {};
    var r = [];
    i.forEach((i) => {
        var { activityNo: e, skus: t } = i;
        if (e && !o[e]) {
            var n = p(t);
            if (n.length) {
                o[e] = 1;
                r.push({
                    activityNo: e,
                    skus: n
                });
            }
        }
    });
    return r;
};
exports.d = p;
exports.g = function (i, o, r, t) {
    if (void 0 === r) {
        r = '';
    }
    var n = (0, e.f)(r, 6);
    var a = t ? t + '、' : '';
    return i ? (i < o ? a + '跟团商品' + n + '仅剩' + i + '件' : t) : a + '商品' + n + '售罄';
};
exports.h = d;
