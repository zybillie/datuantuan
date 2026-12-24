Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.f = void 0;
var e = require('../../@babel/runtime/w');
var r = require('../../c');
exports.f = (0, r._)(function (t) {
    if (void 0 === t) {
        t = {};
    }
    return (0, r.b)(
        e(
            {
                url: '/api/ktt_shop/shop_query/query_shop_status',
                $s: true,
                $c: true
            },
            t
        )
    ).catch(r.e);
});
