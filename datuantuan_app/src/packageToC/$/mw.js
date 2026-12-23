Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = function (e) {
    var { skuIdList: t, skuMap: r, isB: s } = e;
    return t.filter((e) => {
        var { isOnSale: t, quantity: i, desensitizedQuantity: u } = r[e] || {};
        return t && (s ? i : u);
    });
};
