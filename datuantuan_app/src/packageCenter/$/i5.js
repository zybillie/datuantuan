Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.q = function (t) {
    if (void 0 === t) {
        t = {};
    }
    return (0, r.b)(
        e(
            e(
                {
                    url: '/api/ktt_vip/common/query/weak_auth/query_entry_info'
                },
                t
            ),
            {},
            {
                $e: true,
                $c: true
            }
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result;
    });
};
var e = require('../../@babel/runtime/w');
var r = require('../../c');
