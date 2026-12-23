Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = function (r) {
    if (void 0 === r) {
        r = {};
    }
    return (0, t.b)(
        e(
            {
                url: '/api/ktt/statistics/activity/follow/follower/total',
                method: 'GET',
                $e: true,
                $c: true
            },
            r
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return t.N.toCamel(e || {});
    });
};
var e = require('../../@babel/runtime/w');
var t = require('../../c');
