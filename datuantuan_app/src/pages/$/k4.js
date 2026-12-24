Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.b = void 0;
var e = require('../../c');
exports.b = function (t) {
    if (void 0 === t) {
        t = false;
    }
    if ((getCurrentPages() || []).length > 1) {
        (0, e.dy)({
            delta: 1,
            success() {
                e.J.trigger('payResult', {
                    result: !!t
                });
            }
        });
    }
};
