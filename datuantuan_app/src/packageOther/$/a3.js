Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.s = function (r, a) {
    var u = {};
    var c = {};
    var i = {};
    Object.entries(r).forEach((e) => {
        var [r, t] = e;
        switch (typeof t) {
            case 'number':
                u[r] = t;
                break;
            case 'string':
                c[r] = t;
                break;
            default:
                i[r] = t;
        }
    });
    return (function (r, a) {
        var { intModel: u, stringModel: c, otherModel: i } = r;
        return e(e(e({}, t(u, a)), n(c, a)), o(i, a));
    })(
        {
            intModel: u,
            stringModel: c,
            otherModel: i
        },
        a
    );
};
var e = require('../../@babel/runtime/w');
function r(e) {
    return 'object' == typeof e && null !== e ? e : {};
}
function t(e, t) {
    var n = r(t);
    var o = {};
    Object.keys(e).forEach((r) => {
        var t = parseInt(n[r], 10);
        o[r] = isNaN(t) ? e[r] || 0 : t;
    });
    return o;
}
function n(e, t) {
    var n = r(t);
    var o = {};
    Object.keys(e).forEach((r) => {
        o[r] = String(0 === n[r] ? 0 : n[r] || e[r] || '');
    });
    return o;
}
function o(t, n) {
    var o = r(n);
    return Object.keys(t).reduce((r, n) => {
        var a = o[n] || t[n];
        Array.isArray(a) ? (r[n] = a.slice()) : (r[n] = 'object' == typeof a && null !== a ? e({}, a) : a);
        return r;
    }, {});
}
