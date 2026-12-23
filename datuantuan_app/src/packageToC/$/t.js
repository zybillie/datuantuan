Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.b = void 0;
var o = require('../../@babel/runtime/w');
var t = require('../../c');
var e = require('./ik.js');
var n = {
    getActivityOrderDicount: (0, t.bV)(
        (0, t._)(function () {
            var that = this;
            return (0, t.G)(
                (0, t.o)(
                    function () {
                        var { collectionActivityNo: i } = that;
                        var r = that.querySkus().map((o) => {
                            var { goodsId: t, skuId: e, goodsNum: n } = o;
                            return {
                                goods_id: t,
                                sku_id: e,
                                goods_number: n
                            };
                        });
                        return (0, t.f)(
                            (0, e.q)({
                                data: {
                                    activity_no: i,
                                    goods_sku_cart_list: r
                                }
                            }),
                            function (e) {
                                var {
                                    bannerText: i,
                                    couponInfoV2: r = [],
                                    couponPrice: u = 0,
                                    payPrice: s = 0,
                                    orderPrice: c = 0,
                                    canBuy: p = true,
                                    mustBuyGoodsIdList: a = [],
                                    groupDiscountDisplayInfo: d = {}
                                } = e || {};
                                var m = {
                                    couponPrice: t.N.price(u || 0, 100),
                                    payPrice: t.N.price(s || 0, 100),
                                    orderPrice: t.N.price(c || 0, 100),
                                    couponTextTips: '',
                                    hasPlatformCoupon: false,
                                    canBuy: p,
                                    orderAmount: c,
                                    mustBuyGoodsIdList: a,
                                    groupDiscountDisplayInfo: d
                                };
                                var { couponPendantInfo: l, discountDisplayItemList: f } = d || {};
                                var y = [];
                                var P = (0, t.am)();
                                var g = 86400000;
                                if (null == l ? void 0 : l.couponAmount) {
                                    var { couponAmount: I, effectiveTimeEnd: T } = l;
                                    var h = t.N.price(I || 0, 100).split('.');
                                    var v = h[0];
                                    var D = h[1] || '';
                                    Object.assign(m, {
                                        couponPendantInfo: {
                                            showPendant: true,
                                            amountInteger: v,
                                            amountDecimal: D,
                                            smallSize: v.length + D.length >= 5,
                                            effectiveTimeEnd: T,
                                            timeDay: Math.floor((T - P) / g) || 0
                                        }
                                    });
                                }
                                if (f && f.length > 0)
                                    f.forEach((t) => {
                                        var { effectiveTimeEnd: e } = t;
                                        y.push(
                                            o(
                                                o({}, t),
                                                {},
                                                {
                                                    timeDay: e ? Math.floor((e - P) / g) : 0
                                                }
                                            )
                                        );
                                    });
                                else if ((r || []).length) {
                                    var b = r[0].couponAmountDesc || 0;
                                    m.couponTextTips = '快团团红包跟团立减' + b + '元';
                                    m.hasPlatformCoupon = true;
                                } else {
                                    m.couponTextTips = '';
                                }
                                var x = null;
                                if (i) {
                                    m.couponTextTips = i;
                                    x = {
                                        displayTextInfo: i,
                                        canBuy: p,
                                        displayIcon: p
                                            ? 'https://promotion.pddpic.com/promo/ktt/wx/6f85.png.slim.png'
                                            : 'https://promotion.pddpic.com/promo/ktt/wx/181e.png.slim.png'
                                    };
                                }
                                Object.assign(m, {
                                    bottomTipsSwiperList: y,
                                    bottomTipsBanner: x
                                });
                                that.setData(m);
                            }
                        );
                    },
                    function () {
                        that.setData({
                            couponTextTips: '',
                            hasPlatformCoupon: false,
                            couponPrice: 0,
                            payPrice: 0,
                            orderPrice: 0,
                            canBuy: true,
                            orderAmount: 0,
                            mustBuyGoodsIdList: [],
                            groupDiscountDisplayInfo: []
                        });
                    }
                )
            );
        }),
        200
    ),
    bM() {
        this.setData({
            'couponPendantInfo.showPendant': false
        });
    }
};
exports.b = (0, t.b$)({
    d: {
        couponTextTips: '',
        hasPlatformCoupon: false,
        couponPrice: 0,
        payPrice: 0,
        orderPrice: 0,
        canBuy: true,
        orderAmount: 0,
        mustBuyGoodsIdList: [],
        groupDiscountDisplayInfo: {},
        couponPendantInfo: {}
    },
    m: o({}, n)
});
