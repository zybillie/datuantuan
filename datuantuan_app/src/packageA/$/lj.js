Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.L = void 0;
exports.c = function (e) {
    var n;
    var {
        deltaCount: s = 0,
        selectedSkuId: c,
        curCount: r = 0,
        selectedList: i,
        selectSkuMap: a,
        skuInfo: d,
        goodsInfo: m,
        success: f,
        fromSkuSelector: l = false,
        originDeltaCount: k = 0,
        customLimitBuyNum: I = 50
    } = e;
    var { count: p = 0 } = a[c] || {};
    var { startBuy: y = 0 } = m;
    if (
        u({
            selectedList: i,
            count: (n = r ? parseInt(r, 10) : p + parseInt(s, 10)),
            skuInfo: d,
            customLimitBuyNum: I
        })
    ) {
        (0, t.h)({
            title: '每个团最多可购买' + I + '种商品，您可分批下单',
            icon: 'none'
        });
    } else {
        (function (t) {
            var { count: u, goodsInfo: o, skuId: e, selectSkuMap: n } = t;
            var { limitBuy: s = 0, count: c = 0, purchasedNum: r = 0 } = o;
            return !!s && u + c + r - ((n[e] && n[e].count) || 0) > s;
        })({
            count: n,
            goodsInfo: m,
            selectSkuMap: a,
            skuId: c
        })
            ? (0, t.h)({
                  title: '已达到商品限购件数',
                  icon: 'none'
              })
            : (function (t) {
                  var { count: u, skuInfo: o } = t;
                  var { quantity: e } = o || {};
                  return u > e;
              })({
                  count: n,
                  skuInfo: d
              })
            ? (0, t.h)({
                  title: '当前商品下单数量过多,请适当减少',
                  icon: 'none'
              })
            : (l || r) &&
              (function (t) {
                  var { count: u, goodsInfo: o, curCount: e } = t;
                  var { startBuy: n = 0, count: s = 0 } = o;
                  return n && (e ? u : u + s) < n;
              })({
                  count: n,
                  goodsInfo: m,
                  curCount: r
              }) &&
              (0, t.h)({
                  title: '该商品' + y + '件起购',
                  icon: 'none'
              });
    }
    var S = o({
        count: n,
        goodsInfo: m,
        selectedList: i,
        skuInfo: d,
        selectSkuMap: a,
        fromSkuSelector: l,
        deltaCount: k,
        customLimitBuyNum: I
    });
    if (S === n && f) {
        f();
    }
    return S;
};
exports.g = o;
var t = require('../../c');
function u(t) {
    var { selectedList: u, count: o, skuInfo: e, customLimitBuyNum: n } = t;
    var s = n || 50;
    return u.length >= s && o && -1 === u.indexOf(e.skuId);
}
function o(t) {
    var { count: o, goodsInfo: e, selectedList: n, skuInfo: s, selectSkuMap: c, fromSkuSelector: r = false, deltaCount: i = 0, customLimitBuyNum: a = 50 } = t;
    var { limitBuy: d = 0, count: m, purchasedNum: f = 0, startBuy: l = 0 } = e;
    if (
        u({
            skuInfo: s,
            selectedList: n,
            count: o,
            customLimitBuyNum: a
        })
    ) {
        return 0;
    }
    var { noStartGoodsSpike: k, hadEndGoodsSpike: I, goodsActivityType: p } = e;
    if (1 === p && (k || I)) {
        return 0;
    }
    var { quantity: y, skuId: S } = s || {};
    var h = Math.min(Math.max(+o, r || !i || i > 0 ? Math.max(l, 0) : 0), Math.min(d ? d - f - (m || 0) + ((c[S] && c[S].count) || 0) : y, y));
    if (!r && l && h < l) {
        h = 0;
    }
    return Math.max(h, 0);
}
require('../../n/bh/a');
exports.L = 50;
