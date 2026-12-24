Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.m = exports.a = void 0;
var t = require('../../@babel/runtime/w');
var e = require('../../c');
var o = require('./li.js');
var i = require('./i4.js');
var r = {
    data: {
        shopName: '',
        isMallOrder: false
    }
};
var a = {
    getMallInfo: (0, e._)(function () {
        var that = this;
        var { activityNo: r, displayType: a } = that;
        if ((0, e.jQ)(a)) {
            return (0, e.G)(
                (0, e.o)(function () {
                    return (0, e.f)(
                        (0, i.q)({
                            data: {
                                activityNo: r
                            }
                        }),
                        function (i) {
                            var { shopName: a } = i || {};
                            that.setData({
                                shopName: a,
                                isMallOrder: true
                            });
                            return (0, e.f)(
                                e.j6.call(that, {
                                    collectionActivityNo: r
                                }),
                                function (i) {
                                    e.j7.call(
                                        that,
                                        t(
                                            t({}, i),
                                            {},
                                            {
                                                shopName: a,
                                                collectionActivityNo: r
                                            }
                                        )
                                    );
                                }
                            );
                        }
                    );
                }, e.q)
            );
        }
    }),
    cZ: (0, e._)(function (r, a) {
        var that = this;
        var { activityNo: n, displayType: s } = that;
        if ((0, e.jQ)(s)) {
            return (0, e.G)(
                (0, e.o)(function () {
                    return (0, e.f)(
                        (0, i.q)({
                            data: {
                                activityNo: n
                            }
                        }),
                        function (i) {
                            var { shopName: s, shopUserNo: l } = i || {};
                            that.setData({
                                shopName: s,
                                isMallOrder: true
                            });
                            return (0, e.f)(
                                o.q.call(that, {
                                    collectionActivityNo: n,
                                    shopUserNo: l,
                                    parentOrderSn: r
                                }),
                                function (e) {
                                    o.p.call(
                                        that,
                                        t(
                                            t({}, e),
                                            {},
                                            {
                                                shopName: s,
                                                collectionActivityNo: n,
                                                shopUserNo: l,
                                                goodsId: a
                                            }
                                        )
                                    );
                                }
                            );
                        }
                    );
                }, e.q)
            );
        }
    })
};
exports.a = t(t({}, r), a);
exports.m = (0, e.b$)(
    t(
        t({}, r),
        {},
        {
            m: a
        }
    )
);
