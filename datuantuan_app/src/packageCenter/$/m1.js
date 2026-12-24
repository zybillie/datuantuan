Object.defineProperty(exports, '__esModule', {
    value: true
});
exports._ = function (e, t) {
    try {
        var n = e();
    } catch (e) {
        console.log('CatchClause', e);
        console.log('CatchClause', e);
        return t(true, e);
    }
    return n && n.then ? n.then(t.bind(null, false), t.bind(null, true)) : t(false, n);
};
