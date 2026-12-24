Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = void 0;
var e = require('../../c');
var t = require('./j5.js');
exports.g = (0, e._)(function () {
    return (0, e.f)(
        (0, e.b)({
            url: '/api/ktt_gateway/business/activity/user_config',
            $e: true,
            $c: true
        })
            .then((e) => {
                var { maxExtraRate: t, maxRecRate: r } = e.result || {};
                return {
                    maxExtraRate: t / 1000,
                    maxRecRate: r / 1000
                };
            })
            .catch(e.e),
        function (e) {
            return e || t.M;
        }
    );
});
