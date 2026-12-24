Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.f = function (r) {
    if (!r) {
        return +new Date();
    }
    try {
        return (0, e.bW)(r).getTime();
    } catch (t) {
        console.log('CatchClause', t);
        console.log('CatchClause', t);
        (0, e.aJ)({
            e: t,
            msg: 'invalid ' + r
        });
        return +new Date();
    }
};
var e = require('../../c');
