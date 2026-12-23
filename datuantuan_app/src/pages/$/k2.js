Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.t = void 0;
var r = require('../../@babel/runtime/w');
var t = require('../../@babel/runtime/y');
var e = ['skuPriceForOrderList', 'skuLimitForOrderList'];
var i = ['newQuantity', 'quantity'];
exports.t = function (u) {
    if (void 0 === u) {
        u = [];
    }
    return u.length <= 0
        ? []
        : u.map((u) => {
              var { skuPriceForOrderList: a = [], skuLimitForOrderList: s } = u;
              var n = t(u, e);
              var o = a.map((e) => {
                  var { newQuantity: u, quantity: a } = e;
                  var s = t(e, i);
                  var n = Math.max(u || 0, 0);
                  return r(
                      r({}, s),
                      {},
                      {
                          quantity: n,
                          isSoldOut: n <= 0
                      }
                  );
              });
              var d = {};
              (o || []).forEach((r) => {
                  d[r.skuId] = r;
              });
              return r(
                  r({}, n),
                  {},
                  {
                      skuMap: d
                  }
              );
          });
};
