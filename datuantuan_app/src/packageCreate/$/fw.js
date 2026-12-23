Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = function (t, i) {
    if (void 0 === i) {
        i = r.E;
    }
    var p = e(e(e(e({}, s.bE.express, 1), s.bE.local, 2), s.bE.mention, 3), s.bE.noLogistics, 0);
    t.forEach((e) => {
        if (e.isDefault) {
            p[e.expressType] = -1;
        }
    });
    return (
        t
            .filter((e) => 1 === e.expressStatus)
            .sort((e, r) => p[e.expressType] - p[r.expressType])
            .map((e) => (0, s.k)(i, '[' + e.expressType + '].expressValue'))
            .join('/') || '未设置'
    );
};
var e = require('../../@babel/runtime/a');
var r = require('./ft.js');
var s = require('../../c');
require('../../n/bh/a');
