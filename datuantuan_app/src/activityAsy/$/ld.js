Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.a = function (t) {
    var a = getCurrentPages() || [];
    var n = a.findIndex((e) => e.route === t.url.substring(1));
    if (n >= 0) {
        (0, r.dy)(
            e(
                e({}, t),
                {},
                {
                    delta: a.length - (n + 1)
                }
            )
        );
    } else {
        (0, r.dz)(t);
    }
};
exports.b = function (e) {
    var { url: t, params: a, scene: n } = e;
    return r.kG.navigateToMiniProgram({
        appId: r.aC.xcAppId,
        url: t,
        params: a,
        extraData: {
            _x_ext_src: n || 'ktt'
        }
    });
};
exports.n = function (e) {
    var t = getCurrentPages() || [];
    var { params: a = {}, url: n, requireParams: u = [] } = e || {};
    var o = {
        isInRouteStack: false,
        delta: 0
    };
    try {
        var s = 'string' == typeof n ? ('/' === n.charAt(0) ? n.substring(1) : n) : '';
        o = t.reduce((e, r, n) => {
            if (!e.isInRouteStack) {
                var { route: o, $query: i = {} } = r || {};
                if (o === s) {
                    e.isInRouteStack = (u || []).every((e) => decodeURIComponent(a[e]) === decodeURIComponent(i[e] || ''));
                    e.delta = t.length - (n + 1);
                }
            }
            return e;
        }, o);
    } catch (e) {
        console.log('CatchClause', e);
        console.log('CatchClause', e);
    }
    o.isInRouteStack
        ? (0, r.dy)({
              delta: o.delta
          })
        : (0, r.O)(e);
};
var e = require('../../@babel/runtime/w');
var r = require('../../c');
