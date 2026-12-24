Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = void 0;
var e = require('./ai.js');
var r = require('./e2.js');
var s = require('../../c');
exports.g = (t) =>
    !!(t || []).filter((t) => {
        var { expressStatus: p, expressType: i, shippingCostType: u } = t;
        return p === r.E.VALID && i === s.bE.express && u === e.S.WEIGHT_CHARGE;
    }).length;
