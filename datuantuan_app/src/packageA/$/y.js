Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.q = exports.a = void 0;
var t = require('../../@babel/runtime/w');
var e = require('../../c');
var r = {
    bZ: function (t, r, u, n) {
        var that = this;
        return (0, e.f)(
            (0, e.o)(
                function () {
                    return (0, e.f)(
                        that.$baseRequest({
                            url: '/api/ktt_order_core/customer/ordering/check_quantity',
                            $c: true,
                            $s: true,
                            $e: true,
                            data: {
                                activityNo: t,
                                goodsId: r,
                                skuId: u,
                                goodsNumber: n
                            }
                        }),
                        function (t) {
                            return (null == t ? void 0 : t.result) || {};
                        }
                    );
                },
                function () {
                    return {};
                }
            )
        );
    },
    getAvaliableQuantity: (0, e._)(function (t) {
        var { desensitizedQuantity: r, currentCount: u, quantityThreshold: n, collectionActivityNo: o, goodsId: i, selectedSkuId: a } = t;
        var that = this;
        var d = r;
        return (0, e.d)(
            function () {
                if ([d, u].every((t) => t >= n)) {
                    return (0, e.f)(that.bZ(o, i, a, u), function (t) {
                        var { available: e = true, availableNumber: r } = t;
                        d = e ? u : r;
                    });
                }
            },
            function () {
                return d;
            }
        );
    }),
    b0: function (t, r) {
        var u;
        var that = this;
        return (0, e.f)(
            (0, e.o)(
                function () {
                    return (0, e.f)(
                        that.$baseRequest({
                            url: '/api/ktt_order_core/customer/ordering/batch_check_quantity',
                            $c: true,
                            $s: true,
                            $e: true,
                            data: {
                                activityNo: t,
                                goodsList: r
                            }
                        }),
                        function (t) {
                            return (null === (u = null == t ? void 0 : t.result) || void 0 === u ? void 0 : u.goodsList) || [];
                        }
                    );
                },
                function () {
                    return [];
                }
            )
        );
    },
    b1: (0, e._)(function (t) {
        var { quantityThreshold: r, collectionActivityNo: u, goodsList: n } = t;
        var that = this;
        var i = {};
        var a = {};
        n.forEach((t) => {
            i[t.skuId] = t.quantity;
            a[t.skuId] = t.targetCount;
        });
        var s = n.filter((t) => [t.quantity, t.targetCount].every((t) => t >= r));
        return (0, e.d)(
            function () {
                if (s.length > 0) {
                    return (0, e.f)(
                        that.b0(
                            u,
                            s.map((t) => ({
                                goodsId: t.goodsId,
                                skuId: t.skuId,
                                goodsNumber: t.targetCount
                            }))
                        ),
                        function (t) {
                            s.forEach((e) => {
                                var { available: r = true, availableNumber: u } =
                                    t.find((t) => {
                                        var { skuId: r } = t;
                                        return r === e.skuId;
                                    }) || {};
                                i[e.skuId] = r ? a[e.skuId] : u;
                            });
                        }
                    );
                }
            },
            function () {
                return i;
            }
        );
    })
};
exports.a = t({}, r);
exports.q = (0, e.b$)({
    m: r
});
