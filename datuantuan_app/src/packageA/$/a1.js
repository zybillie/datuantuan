function r(r, e, t) {
    for (var u = r, n = r.length - 1; n >= 0; n--) {
        var o = r.charCodeAt(n);
        u = r.slice(0, n);
        if (3 + (e -= o >= 0 && o <= 128 ? 1 : 3) <= t) {
            return u + '…';
        }
    }
}
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.a = function (e, t) {
    for (var u = 0, n = 0, o = 0, a = e.length; o < a; o++) {
        var c = e.charCodeAt(o);
        n = u;
        if ((u += c >= 0 && c <= 128 ? 1 : 3) > t) {
            return r(e.slice(0, o), n, t);
        }
    }
    return e;
};
exports.g = function (r, e) {
    var t = '';
    var u = 0;
    for (e *= 2; u < r.length && e > 0; ) {
        var n = r.charCodeAt(u);
        var o = r.charAt(u);
        var a = o.match(/[\uD800-\uDBFF]|[\uDC00-\uDFFF]/);
        n >= 0 && n <= 128 ? ((t += o), u++, e--) : a ? (e >= 3 && ((t += r.substr(u, 2)), (u += 2)), (e -= 3)) : (e >= 2 && ((t += o), u++), (e -= 2));
    }
    return t;
};
