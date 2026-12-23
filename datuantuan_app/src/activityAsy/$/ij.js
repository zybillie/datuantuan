Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.l = function (t) {
    if (void 0 === t) {
        t = {};
    }
    return (0, r.b)(
        e(
            e(
                {
                    url: '/api/ktt_gameplay/lucky_wheel/cus/rotate'
                },
                t
            ),
            {},
            {
                $c: true,
                $e: true
            }
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e;
    });
};
var e = require('../../@babel/runtime/w');
var r = require('../../c');
