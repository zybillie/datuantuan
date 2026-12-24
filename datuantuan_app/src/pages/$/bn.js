Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.b = exports.a = void 0;
var s = require('../../@babel/runtime/w');
var t = require('../../c');
var e = require('./f4.js');
var d = require('./k3.js');
require('../../n/bh/a');
var o = {
    data: {
        supportBuyForRelatives: false,
        relativesNumberSum: 0,
        relativesSkuGoodsList: [],
        relativesAddressInfo: {
            addressId: 0,
            addressSnapshotId: 0,
            name: '',
            mobile: '',
            addressStr: '',
            invalidType: e.A.VALID,
            invalidTip: ''
        }
    }
};
var a = {
    dU() {
        var { supportBuyForRelatives: s, expressType: e, relativesAddressInfo: d } = this;
        return s && e === t.bE.logistics && d.addressId;
    },
    dV: () => ({
        relativesAddressInfo: {
            addressId: 0,
            addressSnapshotId: 0,
            name: '',
            mobile: '',
            addressStr: '',
            invalidType: e.A.VALID,
            invalidTip: ''
        },
        relativesSkuGoodsList: [],
        relativesNumberSum: 0
    }),
    changeRelativesAddress(e) {
        var o;
        var { reSubmit: a = false } = void 0 === e ? {} : e;
        t.J.cancel(126);
        null === (o = this.$currentPage) ||
            void 0 === o ||
            o.$addNextShowCallback(() => {
                var that = this;
                t.J.listen(
                    126,
                    (0, t._)(function (o) {
                        t.J.cancel(126);
                        var { addressId: r } = that;
                        var i = Date.now();
                        return (function () {
                            if (o) {
                                return o === r
                                    ? void that.__showToast({
                                          title: '不可选择重复的地址'
                                      })
                                    : (0, t.f)((0, d.l)(o, false), function (d) {
                                          return (0, t.D)(function () {
                                              if (null == d ? void 0 : d.addressId) {
                                                  return (0, t.f)(that.getCostTemplate(d.addressSnapshotId), function (o) {
                                                      var r = {
                                                          relativesAddressInfo: s(s({}, d), o)
                                                      };
                                                      return (0, t.d)(
                                                          function () {
                                                              if (!that.relativesSkuGoodsList.length) {
                                                                  return (0, t.f)(that.dY(), function (s) {
                                                                      Object.assign(r, s);
                                                                  });
                                                              }
                                                          },
                                                          function () {
                                                              that.setData(r);
                                                              return (0, t.f)(that.updateOrderAmount(), function () {
                                                                  that.cR('relativesAddressChange', Date.now() - i);
                                                                  if (a) {
                                                                      that.submit();
                                                                  }
                                                              });
                                                          }
                                                      );
                                                  });
                                              }
                                          });
                                      });
                            }
                            that.removeRelativesAddress();
                        })();
                    })
                );
            });
        this.forwardAddressPage(this.relativesAddressInfo.addressId, a);
    },
    removeRelativesAddress: (0, t._)(function () {
        var that = this;
        var { addressId: e } = that.relativesAddressInfo || {};
        if (e) {
            return (0, t.f)(that.$setDataAsync(that.dV()), function () {
                return (0, t.a8)(that.updateOrderAmount());
            });
        }
    }),
    dW() {
        return !this.dU() || this.relativesAddressInfo.invalidType !== e.A.NO_SHIPPING;
    },
    dX() {
        return !this.dU() || this.relativesAddressInfo.invalidType !== e.A.INVALID_VAL;
    },
    dY: (0, t._)(function () {
        var that = this;
        var { skuGoodsList: d, goodsMap: o } = that;
        var a = [];
        var r = 0;
        var i = 0;
        var u = false;
        var n = that.b1;
        return (0, t.f)(
            n
                ? that.b1({
                      quantityThreshold: that.$gray.quantityThreshold,
                      collectionActivityNo: that.activityNo,
                      goodsList: d.map((s) => ({
                          goodsId: s.goodsId,
                          skuId: s.skuId,
                          targetCount: 2 * s.goodsNum,
                          quantity: (0, t.k)(o, s.goodsId + '.skuMap.' + s.skuId + '.quantity') || 0
                      }))
                  })
                : {},
            function (n) {
                var l = d.map((e) => {
                    var { goodsId: d, skuId: l, goodsNum: v } = e;
                    var m = (0, t.k)(o, d + '.skuMap.' + l + '.quantity') || 0;
                    var p = (0, t.k)(o, d + '.skuMap.' + l + '.isSoldOut') || false;
                    var h = (0, t.k)(o, d + '.isLimitBuyUseUp') || false;
                    var c = n[l] || m;
                    var g = v;
                    var f = v;
                    return p || h
                        ? (a.push({
                              skuId: l,
                              goodsId: d,
                              goodsNum: f
                          }),
                          e)
                        : (c <= v ? ((g = Math.max(c - 1, 1)), (f = 1)) : c < 2 * v && (f = c - v),
                          (g === v && f === v) || (u = true),
                          (i += g),
                          (r += f),
                          a.push(
                              s(
                                  s({}, e),
                                  {},
                                  {
                                      goodsNum: f
                                  }
                              )
                          ),
                          s(
                              s({}, e),
                              {},
                              {
                                  goodsNum: g
                              }
                          ));
                });
                if (u) {
                    that.__showToast({
                        title: '商品库存不足，已调整所选数量'
                    });
                }
                return {
                    skuGoodsList: l,
                    relativesSkuGoodsList: a,
                    numberSum: i,
                    relativesNumberSum: r
                };
            },
            !n
        );
    }),
    dZ(s) {
        var t = {
            supportBuyForRelatives: s || false
        };
        if (this.dU() && !s) {
            Object.assign(t, this.dV());
        }
        this.setData(t);
    },
    d0: (0, t._)(function () {
        var that = this;
        var { relativesSkuGoodsList: d, skuGoodsList: o, goodsMap: a } = that;
        var r = [];
        var i = 0;
        var u = [];
        var n = 0;
        var l = false;
        var v = that.b1;
        return (0, t.f)(
            v
                ? that.b1({
                      quantityThreshold: that.$gray.quantityThreshold,
                      collectionActivityNo: that.activityNo,
                      goodsList: d.reduce((s, e, d) => {
                          var { goodsId: r, skuId: i } = e;
                          var u = o[d];
                          var n = (0, t.k)(a, r + '.skuMap.' + i);
                          var l = (0, t.k)(a, r + '.isLimitBuyUseUp') || false;
                          return n
                              ? n.isSoldOut || l
                                  ? s
                                  : s.concat([
                                        {
                                            goodsId: r,
                                            skuId: i,
                                            targetCount: u.goodsNum + e.goodsNum,
                                            quantity: n.quantity
                                        }
                                    ])
                              : s;
                      }, [])
                  })
                : {},
            function (v) {
                d.forEach((e, d) => {
                    var { goodsId: m, skuId: p } = e;
                    var h = o[d];
                    var c = (0, t.k)(a, m + '.skuMap.' + p);
                    var g = (0, t.k)(a, m + '.isLimitBuyUseUp') || false;
                    if (c) {
                        if (c.isSoldOut || g) {
                            r.push(h);
                            return void u.push(e);
                        }
                        var f = v[p] || c.quantity;
                        var I = h.goodsNum;
                        var k = e.goodsNum;
                        f <= h.goodsNum ? ((I = Math.max(f - 1, 1)), (k = 1)) : f < h.goodsNum + e.goodsNum && (k = f - h.goodsNum);
                        (I === h.goodsNum && k === e.goodsNum) || (l = true);
                        r.push(
                            s(
                                s({}, h),
                                {},
                                {
                                    goodsNum: I
                                }
                            )
                        );
                        u.push(
                            s(
                                s({}, e),
                                {},
                                {
                                    goodsNum: k
                                }
                            )
                        );
                        i += I;
                        n += k;
                    }
                });
                if (l) {
                    that.__showToast({
                        title: '商品库存不足，已调整所选数量'
                    });
                }
                that.setData({
                    skuGoodsList: r,
                    relativesSkuGoodsList: u,
                    numberSum: i,
                    relativesNumberSum: n
                });
            },
            !v
        );
    })
};
exports.a = s(s({}, o), a);
exports.b = (0, t.b$)(
    s(
        s({}, o),
        {},
        {
            m: a
        }
    )
);
