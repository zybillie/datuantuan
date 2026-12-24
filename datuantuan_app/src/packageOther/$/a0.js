Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = function (r) {
    var { current: t = '', urls: u = [], watermark: a = {} } = r;
    var o = (0, e.$)(t);
    var s = (u || []).map(e.$);
    if ('object' == typeof a && a.text) {
        a.fontsize = 34;
        var c = (0, e.he)(a);
        o = (0, e.hd)(o, c);
        s = s.map((r) => (0, e.hd)(r, c));
    }
    return {
        currentUrl: o,
        urlList: s
    };
};
var e = require('../../c');
