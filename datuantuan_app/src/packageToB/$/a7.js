Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.f = exports.c = exports.b = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var o = require('./ib.js');
require('../../n/bh/a');
var r = (o) => {
    if (o && o.activityNo && o.activityTitle) {
        var { goodsMaxPrice: r, goodsMinPrice: n } = o;
        var i = t.N.price(r, 100);
        var m = t.N.price(n, 100);
        return e(
            e({}, o),
            {},
            {
                activityNo: o.activityNo || '',
                activityTitle: o.activityTitle || '',
                activityStatus: o.activityStatus,
                hdImgUrl: (0, t.k)(o, 'goodsPicList[0].picUrl') || (0, t.ed)(),
                goodsPriceYuanRange: i === m ? m : m + '-' + i
            }
        );
    }
    return {};
};
var n = function (n, i) {
    if (void 0 === i) {
        i = false;
    }
    var { commentTime: m, buyNum: a = 0, auditState: s, commentsInfo: c, groupInfo: u } = n;
    return e(
        e({}, n),
        {},
        {
            auditState: s || o.F.WILL_AUDIT,
            commentTime: m ? t.N.formatTime(m, 'YYYY/MM/dd') : '',
            buyNumStr: a > 10 ? Math.max(a - 1 - ((a - 1) % 10), 100) + '+' : '',
            commentsId: (null == c ? void 0 : c.commentsId) || '',
            groupInfo: r(u),
            commentsInfo: i
                ? e(
                      e({}, c),
                      {},
                      {
                          elementsInfo: ((c || {}).elementsInfo || []).slice(0, 3)
                      }
                  )
                : c
        }
    );
};
exports.c = function (o) {
    for (var n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), m = 1; m < n; m++) {
        i[m - 1] = arguments[m];
    }
    return (o || []).map((o) =>
        (function (o, n) {
            if (void 0 === n) {
                n = false;
            }
            var { commentTime: i, commentsInfo: m, groupInfo: a, subOrderList: s } = o;
            var c = '';
            (s || []).map((e) => {
                var { goodsName: t } = e;
                c = c + t + '';
            });
            return e(
                e({}, o),
                {},
                {
                    commentTime: i ? t.N.formatTime(i, 'MM/dd hh:mm') : '',
                    commentsId: (null == m ? void 0 : m.commentsId) || '',
                    groupInfo: r(a),
                    commentsInfo: n
                        ? e(
                              e({}, m),
                              {},
                              {
                                  elementsInfo: ((m || {}).elementsInfo || []).slice(0, 3)
                              }
                          )
                        : m,
                    newCommentsInfo: e(
                        e({}, m),
                        {},
                        {
                            elementsInfo: ((m || {}).elementsInfo || []).slice(0, 3)
                        }
                    ),
                    allGoodsName: c
                }
            );
        })(o, ...i)
    );
};
exports.b = function (e) {
    for (var t = arguments.length, o = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) {
        o[r - 1] = arguments[r];
    }
    return (e || []).map((e) => n(e, ...o));
};
exports.f = n;
exports.a = r;
