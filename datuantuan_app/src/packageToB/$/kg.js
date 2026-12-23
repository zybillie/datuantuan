Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.f = void 0;
var e = require('../../c');
exports.f = (0, e._)(function (t) {
    return (0, e.b)({
        url: '/api/ktt_shop/shop_query/query_help_sell_status',
        $s: true,
        $c: true,
        data: {
            activityNo: t,
            needsGoodsStatistics: true,
            needsQueryHadHelpSellGoods: true
        }
    }).catch(e.e);
});
