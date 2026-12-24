Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.a = void 0;
exports.b = function (r) {
    var { imageUrl: t, shareText: a, orderSn: i, userNo: o } = r;
    if (t && this.$currentPage) {
        this.$currentPage.$prepareShare(
            {
                card: {
                    title: a || (0, e.kY)(),
                    imageUrl: t,
                    path: e.L.web,
                    params: {
                        src: 'wdrpplbr.html',
                        ktt_alias: 'ktt_point_goods_landing',
                        order_sn: i,
                        user_no: o
                    }
                }
            },
            33
        );
    }
};
exports.g = function (a) {
    var { collectionActivityNo: i } = a;
    return {
        title: t.D,
        imageUrl: r.D,
        path: e.L.index,
        params: {
            collection_activity_no: i
        }
    };
};
exports.p = function (r) {
    var { imageUrl: t, shareText: a, shopName: i, collectionActivityNo: o, shopUserNo: n, goodsId: c } = r;
    if (t && this.$currentPage) {
        this.$currentPage.$prepareShare(
            {
                card: {
                    title: a || (0, e.kY)(i),
                    imageUrl: t,
                    path: e.L.captainShop,
                    params: {
                        collection_activity_no: o,
                        user_no: n,
                        goods_id: c
                    }
                }
            },
            e.gn.mall
        );
    }
};
exports.q = void 0;
var e = require('../../c');
var r = require('./fm.js');
var t = require('./h5.js');
exports.a = (0, e._)(function (r) {
    var { collectionActivityNo: t, goodsId: a } = r;
    return (0, e.f)(
        this.$generalShareTicket(
            {
                data: {
                    shareScene: 33,
                    collectionActivityNo: t,
                    goodsId: a
                }
            },
            true,
            false
        ).catch(e.e),
        function (e) {
            var { result: { imageUrl: r, shareText: t } = {} } = e || {};
            return {
                imageUrl: r,
                shareText: t
            };
        }
    );
});
exports.q = (0, e._)(function (r) {
    var { collectionActivityNo: t, parentOrderSn: a } = r;
    return (0, e.f)(
        this.$generalShareTicket(
            {
                data: {
                    shareScene: 90,
                    collectionActivityNo: t,
                    parentOrderSn: a
                }
            },
            true,
            false
        ).catch(e.e),
        function (e) {
            var { result: { imageUrl: r, shareText: t } = {} } = e || {};
            return {
                imageUrl: r,
                shareText: t
            };
        }
    );
});
