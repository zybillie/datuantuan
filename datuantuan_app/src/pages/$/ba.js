Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.a = function (t) {
    if (!t) {
        return t;
    }
    var e = (Date.now() - t) / r.k$ || 0;
    if (e < r.kZ) {
        var n = e < 0 ? 1 : e;
        return (Math.floor(n) || 1) + '分钟前';
    }
    return e < r.k_ ? Math.floor(e / r.kZ) + '小时前' : Math.floor(e / r.k_) + '天前';
};
exports.f = function (r, t, n) {
    if (void 0 === n) {
        n = false;
    }
    var o = Date.now();
    t = t || o;
    var a = e((r = r || o));
    var u = (e(t) - a) / 86400000;
    return 0 === u ? '今天' : 1 === u ? '昨天' : !n || u <= 30 ? u + '天前' : '近期';
};
exports.g = function (r) {
    var t = r % 60;
    var e = Math.floor(r / 60) % 60;
    var o = Math.floor(r / 3600) % 24;
    var a = Math.floor(r / 86400);
    return {
        seconds: n(t),
        minutes: n(e),
        hours: n(o),
        days: a
    };
};
var r = require('../../c');
function t(r, t) {
    for (var e = (t = t || 2) - (r = (r || '').toString()).length, n = 0; n < e; n++) {
        r = '0' + r;
    }
    return r;
}
function e(e) {
    var n = (function (e) {
        e = parseInt(e, 10) || 0;
        var n = (0, r.cX)(new Date(e));
        return t(n.year) + '/' + t(n.month + 1) + '/' + t(n.date);
    })(e);
    return (0, r.bW)(n).getTime();
}
function n(r) {
    return r < 10 ? '0' + r : r;
}
