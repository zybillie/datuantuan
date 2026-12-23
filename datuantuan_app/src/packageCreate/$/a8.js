Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.f = function (e, t) {
    return e ? (!t || e.length <= t ? e : e.substring(0, t) + '…') : '';
};
exports.t = function (t) {
    return (function (t, r) {
        var { simplified: n = '', traditional: i = '' } = (0, e.bg)().getConfigSync('chineseS2t', {});
        var u = i;
        var o = n;
        return t
            .split('')
            .map((e) => {
                var t = u.indexOf(e);
                return -1 !== t ? o[t] : e;
            })
            .join('');
    })(t);
};
var e = require('../../c');
