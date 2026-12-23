Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = function (E) {
    var { supplyTypeList: O, activityType: R } = E;
    return O.indexOf(I.j4.DISTRIBUTION_FREE_PRICING) > -1
        ? e.C.FREE_PRICING
        : O.indexOf(I.j4.DISTRIBUTION_COMMISSION_RATE, I.j4.SHARE_COMMISSION_RATE) > -1 || [I.cm.DISTRIBUTION, I.cm.DISTRIBUTION_HELPER, I.cm.SHRAE_HELP_SELL].indexOf(R) > -1
        ? e.C.COMMISSION_RATE
        : e.C.UNSET;
};
var I = require('../../c');
var e = require('./fl.js');
