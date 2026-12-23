Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.a = function (n) {
    return decodeURIComponent((0, e.kE)(n));
};
exports.i = function (n) {
    var r = (0, e.bg)().getConfigSync('activityPermCtrl', {});
    var { platform: t = '', benchmarkLevel: o = -1 } = (0, e.b4)() || {};
    var c = t.toLowerCase();
    var i = r[c] || {};
    var { enable: a, min_goods_cnt: l = 500, min_benchmark_level: u, max_benchmark_level: m } = i;
    return {
        useRecycle: !!(a && n >= l && ('devtools' === c || (o >= u && o <= m))),
        minRecycleCnt: l
    };
};
exports.t = function (n) {
    return (0, e.kD)(encodeURIComponent(n));
};
var e = require('../../c');
require('../../n/bh/a');
