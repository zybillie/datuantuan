Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.s = function (r) {
    if (void 0 === r) {
        r = {};
    }
    return (0, t.b)(
        e(
            e(
                {
                    url: '/api/ktt_group/activity/subscribe/not_started_activity'
                },
                r
            ),
            {},
            {
                $e: true,
                $c: true,
                $s: true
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
var t = require('../../c');
