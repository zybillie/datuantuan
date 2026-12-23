Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.a = function (n) {
    for (var { items: r = [], minAmountLimitYuan: e = 0.5, maxAmountLimitYuan: t = 100000 } = n, i = 0; i < r.length; i++) {
        if (!r[i].minAmount) {
            return '第' + (i + 1) + '项门槛金额尚未填写';
        }
        if (!r[i].discountAmount) {
            return '第' + (i + 1) + '项折扣金额尚未填写';
        }
        if (r[i].minAmount < e) {
            return '第' + (i + 1) + '项门槛金额不能低于' + e + '元';
        }
        if (r[i].minAmount > t) {
            return '第' + (i + 1) + '项门槛金额不能高于' + t + '元';
        }
        if (r[i].discountAmount >= r[i].minAmount) {
            return '第' + (i + 1) + '项门槛金额必须大于折扣金额';
        }
        if (i > 0) {
            var u = r[i];
            var o = r[i - 1];
            if (u.minAmount <= o.minAmount) {
                return '门槛金额必须递增(第' + (i + 1) + '项)';
            }
            if (u.discountAmount <= o.discountAmount) {
                return '高门槛的折扣金额必须大于低门槛的折扣金额(第' + (i + 1) + '项)';
            }
        }
    }
    return '';
};
exports.f = function (r) {
    var { items: e = [], delimiter: t = '/', priceType: i = 100 } = r;
    return e
        .map((r) => {
            var { minAmount: e = 0, discountAmount: t = 0 } = r;
            return '满' + n.N.price(e, i) + '减' + n.N.price(t, i);
        })
        .join(t);
};
exports.v = function (n) {
    for (var { items: r = [], minGoodsMinNumber: e = 1, maxGoodsMinNumber: t = 100, minPercent: i = 0.1, maxPercent: u = 9.9 } = n, o = 0; o < r.length; o++) {
        if (!r[o].goodsMinNumber) {
            return '第' + (o + 1) + '项商品数目尚未填写';
        }
        if (!r[o].percent) {
            return '第' + (o + 1) + '项折扣尚未填写';
        }
        if (r[o].goodsMinNumber < e) {
            return '第' + (o + 1) + '项商品数目不能低于' + e + '件';
        }
        if (r[o].goodsMinNumber > t) {
            return '第' + (o + 1) + '项商品数目不能高于' + t + '件';
        }
        if (r[o].percent < i) {
            return '第' + (o + 1) + '项折扣不能低于' + i + '折';
        }
        if (r[o].percent > u) {
            return '第' + (o + 1) + '项折扣不能高于' + u + '折';
        }
        if (o > 0) {
            var m = r[o];
            var f = r[o - 1];
            if (m.goodsMinNumber <= f.goodsMinNumber) {
                return '商品门槛数目必须递增(第' + (o + 1) + '项)';
            }
            if (m.percent >= f.percent) {
                return '高门槛的折扣必须小于低门槛的折扣(第' + (o + 1) + '项)';
            }
        }
    }
    return '';
};
var n = require('../../c');
