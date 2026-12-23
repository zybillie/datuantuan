Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.q = exports.f = void 0;
var t = require('../../c');
var i = require('./i5.js');
var n = require('./ig.js');
var e = require('./ih.js');
var o = (t) => {
    var { vipEntryInfo: i = {}, pointMallEntryInfo: o = {} } = t;
    var { hasVipRule: r, isVip: p, discount: s, vipLevel: u, maxDiscount: l, vipRuleStatus: a } = i || {};
    var { pointMallStatus: v, point: c, pointDesc: f } = o || {};
    return {
        vipEntryInfo: {
            visible: r && a === e.V.OPEN,
            hasVipRule: r,
            isVip: p,
            discount: (parseInt(s || 0) / 10).toFixed(1),
            vipLevel: u,
            maxDiscount: (parseInt(l || 0) / 10).toFixed(1),
            vipRuleStatus: a
        },
        pointMallEntryInfo: {
            visible: v === n.P.OPEN,
            status: v,
            point: c || 0,
            pointDesc: f || '0'
        }
    };
};
exports.q = (0, t._)(function (n, e, r) {
    if (void 0 === r) {
        r = '';
    }
    return n || !e
        ? null
        : (0, t.f)(
              (0, i.q)({
                  data: {
                      owner_user_no: e,
                      activity_no: r
                  }
              }).catch(() => {}),
              function (t) {
                  return t
                      ? o({
                            vipEntryInfo: t.vipEntryInfo,
                            pointMallEntryInfo: t.pointMallEntryInfo
                        })
                      : null;
              }
          );
});
exports.f = o;
