Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.s = exports.m = void 0;
var t = require('../../@babel/runtime/w');
var e = require('../../c');
var r = require('./j8.js');
var u = require('./j9.js');
var i = require('./ka.js');
var o = require('./kb.js');
var a = {};
var n = {};
var s = {
    queryActivityShopCart: (0, e._)(function (r, u) {
        var { isMall: o } = void 0 === u ? {} : u;
        return (0, e.b)(
            t(
                t({}, i.q),
                {},
                {
                    data: {
                        activityNo: r
                    }
                }
            )
        ).then((t) => {
            var { result: e = {} } = t;
            var { shopCartItemList: r = [] } = e;
            var u = {};
            if (r.length > 0) {
                var { skuList: i } = r[0];
                o
                    ? i.forEach((t) => {
                          var { goodsId: e, skuId: r, amount: i } = t;
                          u[e] ||
                              (u[e] = {
                                  count: 0,
                                  selectedSkuMap: {}
                              });
                          u[e].count += i;
                          u[e].selectedSkuMap[r] = i;
                      })
                    : i.forEach((t) => {
                          var { skuId: e, amount: r } = t;
                          u[e] = {
                              count: r
                          };
                      });
            }
            return u;
        });
    }),
    clearActivityShopCart(u) {
        this._cb();
        if (u) {
            return (0, e.b)(
                t(
                    t({}, r.d),
                    {},
                    {
                        data: {
                            activityNoList: [u]
                        }
                    }
                )
            );
        }
    },
    updateSkuAmount: (0, e._)(function (t, r, u, i) {
        var that = this;
        var a = n[u] || {};
        var { resolve: s } = a;
        var { timeout: c, reqPromise: d } = a;
        return (0, e.d)(
            function () {
                if (c) {
                    return (0, e.D)(function () {
                        if (d) {
                            return (0, e.a8)(d);
                        }
                        clearTimeout(c);
                        if (s) {
                            s();
                        }
                    });
                }
            },
            function () {
                return new Promise((a) => {
                    c = setTimeout(
                        (0, e._)(function () {
                            d = i > 0 ? that._b_(t, r, u, i).catch(e.e) : that.ca([u]).catch(e.e);
                            n[u].reqPromise = d;
                            return (0, e.f)(d, function () {
                                n[u] = {};
                                a();
                            });
                        }),
                        0 === i ? 0 : 300
                    );
                    n[u] = {
                        timeout: c,
                        resolve: a
                    };
                });
            }
        );
    }),
    _b_(r, u, i, a) {
        this._cb();
        return (0, e.b)(
            t(
                t({}, o.u),
                {},
                {
                    data: {
                        activityNo: r,
                        goodsId: u,
                        skuId: i,
                        amount: a
                    }
                }
            )
        );
    },
    ca(r) {
        this._cb();
        return (0, e.b)(
            t(
                t({}, u.d),
                {},
                {
                    data: {
                        skuIdList: r
                    }
                }
            )
        );
    },
    _cb() {
        e.J.triggerOnce(153);
    }
};
exports.m = t(
    {
        data: t({}, a)
    },
    s
);
exports.s = (0, e.b$)({
    d: a,
    m: s
});
