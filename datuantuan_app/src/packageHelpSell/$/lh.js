Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.W = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var r = require('./le.js');
class s extends r.B {
    init(e) {
        super.init(e);
        var { useNewPay: r = true, appId: s = '' } = e;
        this.appId = s || (r ? t.aC.newPayAppId : t.aC.payAppId);
    }
    pay() {
        var that = this;
        return (0, t.A)(function () {
            (0, t.j)();
            return (0, t.f)(
                new Promise((s, a) => {
                    var n = null;
                    uni.requestPayment(
                        e(
                            e({}, that.prepayRes),
                            {},
                            {
                                success(e) {
                                    n = 'success';
                                    s(e);
                                },
                                fail(e) {
                                    n = 'fail';
                                    (0, t.aJ)({
                                        name: 'requestPayment fail',
                                        msg: JSON.stringify(e)
                                    });
                                    if ('requestPayment:fail cancel' !== e.errMsg) {
                                        (0, t.h)({
                                            title: '支付失败，请稍后重试',
                                            icon: 'none'
                                        });
                                    }
                                    a(e);
                                },
                                complete(e) {
                                    (0, t.cP)(200).then((r) => {
                                        n ||
                                            ((0, t.aJ)({
                                                name: 'requestPayment complete',
                                                msg: JSON.stringify(e)
                                            }),
                                            (0, t.h)({
                                                title: '支付失败，请稍后重试',
                                                icon: 'none'
                                            }),
                                            a(e));
                                    });
                                }
                            }
                        )
                    );
                })
            );
        });
    }
}
exports.W = s;
