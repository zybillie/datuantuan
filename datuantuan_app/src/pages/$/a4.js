Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = exports.c = void 0;
var e = require('../../c');
exports.c = (r) => {
    var { displayType: t } = r || {};
    return Number(t) === e.bG.normal;
};
exports.g = (e) => {
    var { parentOrderSn: r, activityNo: t, costAmount: o, displayType: s, ownerUserNo: n } = e || {};
    return {
        parent_order_sn: r,
        collection_activity_no: t,
        cost_amount: o,
        display_type: s,
        owner_user_no: n
    };
};
