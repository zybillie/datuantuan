Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.F = void 0;
var e = require('../../@babel/runtime/w');
var r = require('../../c');
var t = require('./lh.js');
var i = require('./jd.js');
var a = require('./jf.js');
var p = require('./e4.js');
class s extends t.W {
    init(e) {
        super.init(e);
        var { fpId: t, createType: i } = e;
        this.fpId = t;
        this.createType = i;
        this.appId = r.aC.newPayAppId;
    }
    forwardInviteFriendPay(e) {
        if (void 0 === e) {
            e = r.O;
        }
        var that = this;
        return (0, r.A)(function () {
            return (0, r.f)(
                (0, r.b)({
                    url: '/api/ktt_order/customer/friends_pay/query_ticket',
                    $c: true,
                    $s: true,
                    data: {
                        parentOrderSn: that.orderSn
                    }
                }).catch((e) => {
                    (0, r.aJ)({
                        msg: 'friend pay query ticket fail',
                        e: e
                    });
                }),
                function (t) {
                    return t && t.result && t.result.ticket
                        ? (e({
                              url: r.L.friendPayLanding,
                              params: {
                                  friend_pay_ticket: t.result.ticket
                              }
                          }),
                          Promise.resolve())
                        : Promise.reject();
                }
            );
        });
    }
    prepayRequest() {
        return (0, r.b)(
            e(
                e({}, this.createType === p.O.MULTI ? i.c : a.f),
                {},
                {
                    noErrorToast: true,
                    data: {
                        fp_id: this.fpId,
                        pap_pay: 0,
                        pay_app_id: this.appId,
                        version: 3
                    }
                }
            )
        );
    }
}
exports.F = s;
