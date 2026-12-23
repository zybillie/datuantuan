Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.f = function (u) {
    if (void 0 === u) {
        u = [];
    }
    return (
        u
            .filter((r) => r.expressStatus === e.E.VALID)
            .map((e) => {
                var { expressType: u = r.bE.express } = e;
                return (0, t.s)(s.m[u], e);
            }) || []
    );
};
var e = require('./e2.js');
var r = require('../../c');
var s = require('./fj.js');
var t = require('./a3.js');
