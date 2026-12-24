Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.c = exports.a = void 0;
var o = require('../../@babel/runtime/w');
var t = require('../../c');
var e = {
    showCouponControlModal: false
};
var r = {
    aP: (0, t._)(function (o, e) {
        var r = false;
        var that = this;
        var a = parseFloat(o + '');
        var u = parseFloat(e + '');
        return (0, t.d)(
            function () {
                if (a > 0 && u > 0 && u / a < 0.05) {
                    return (0, t.f)(that.checkFrequencyShow('couponControlModal'), function () {
                        if (that.freqShowStore.couponControlModal) {
                            that.setData({
                                showCouponControlModal: true
                            });
                            r = true;
                            return false;
                        }
                    });
                }
            },
            function (o) {
                return !r || o;
            }
        );
    }),
    aQ(o) {
        var { noNotice: e } = (0, t.g)(o);
        this.setData({
            showCouponControlModal: false
        });
        if (e) {
            this.hideFrequencyShow('couponControlModal');
        }
    }
};
exports.c = (0, t.b$)({
    d: e,
    m: r
});
exports.a = o(
    {
        data: e
    },
    r
);
