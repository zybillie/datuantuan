Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.c = void 0;
var e = require('../../c');
require('../../n/bh/a');
var r = {};
exports.c = (0, e.b$)({
    d: {},
    m: {
        _aq(t) {
            var a;
            var { userNo: i, dataKeyList: n, storgeKey: s, maxCacheNum: o = 20 } = t;
            if (i) {
                try {
                    var c = {
                        cn: i,
                        on: null === (a = this.$currentPage) || void 0 === a ? void 0 : a.$getCurrentUserNo()
                    };
                    var u = {};
                    n.forEach((e) => {
                        var r = this;
                        if (e.startsWith('this_')) {
                            var t = e.slice(5);
                            u[t] = this[t];
                        } else {
                            u[e] = r[e];
                        }
                    });
                    c.d = u;
                    var d = (0, e.k)(this.$currentPage, 'pageProperties.page_sn');
                    var g = r[d] || e.w.getStorageSync(s) || [];
                    var h = g.findIndex((e) => e.cn === i);
                    h > -1 ? (g[h] = c) : (null == g ? void 0 : g.length) < o ? g.push(c) : (g.unshift(c), g.pop());
                    r[d] = g;
                    this.$nextTick(() => {
                        e.w.setStorage({
                            key: s,
                            data: g
                        });
                    });
                } catch (i) {
                    console.log('CatchClause', i);
                    console.log('CatchClause', i);
                    this.$infoByBatch({
                        msg: 'preload captian info set error',
                        data: i
                    });
                }
            }
        },
        _ar(t) {
            var a;
            var { userNo: i = '', storgeKey: n } = t;
            try {
                var s;
                if (i) {
                    var o = (0, e.k)(this.$currentPage, 'pageProperties.page_sn');
                    var c = [];
                    r[o] ? (c = r[o]) : ((c = e.w.getStorageSync(n) || []), (r[o] = c));
                    if (null == c ? void 0 : c.length) {
                        var u = c.find((e) => e.cn === i);
                        var d = null === (a = this.$currentPage) || void 0 === a ? void 0 : a.$getCurrentUserNo();
                        if (u) {
                            var { d: g, on: h } = u;
                            if (d === h) {
                                s = g;
                            }
                        }
                    }
                }
                return s;
            } catch (i) {
                console.log('CatchClause', i);
                console.log('CatchClause', i);
                this.$infoByBatch({
                    msg: 'preload captian info get error',
                    data: i
                });
                return null;
            }
        }
    }
});
