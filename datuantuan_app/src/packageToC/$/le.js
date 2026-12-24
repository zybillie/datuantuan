Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.B = void 0;
var r = require('../../c');
var e = require('./e4.js');
var t = require('./i6.js');
var a = require('./i9.js');
var i = require('./lg.js');
exports.B = class {
    constructor(r) {
        this.appId = '';
        this.orderSn = '';
        this.createType = '';
        this.prepayRes = null;
        this.prepayErrorCodeMap = {};
        this.customPrepayErrHandle = false;
        this.init(r);
    }
    init(r) {
        var { orderSn: e, createType: t, prepayErrorCodeMap: a, customPrepayErrHandle: i } = r;
        this.orderSn = e;
        this.createType = t;
        this.prepayErrorCodeMap = a || {};
        this.customPrepayErrHandle = !!i;
    }
    prepayRequest() {
        return (0, r.b)({
            url: this.createType === e.O.MULTI ? t.c.url : a.p.url,
            noErrorToast: true,
            params: {
                pay_app_id: this.appId,
                order_sn: this.orderSn,
                parent_order_sn: this.orderSn,
                version: 3
            }
        });
    }
    prePay() {
        var that = this;
        return (0, r.A)(function () {
            that.prepayRes = null;
            return (0, r.f)(
                (0, r.o)(
                    function () {
                        return (0, r.f)(that.prepayRequest(), function (r) {
                            r.timeStamp = r.timeStamp + '';
                            return Promise.resolve(r);
                        });
                    },
                    function (t) {
                        var a = (0, i.g)(t, that.prepayErrorCodeMap);
                        (0, r.az)({
                            name: 'prepay_fail',
                            error: t,
                            errorCode: 17728301
                        });
                        (0, r.j)();
                        if (!that.customPrepayErrHandle) {
                            (0, r.h)({
                                title: a
                            });
                        }
                        t.prePayErrMsg = a;
                        return Promise.reject(t);
                    }
                )
            );
        });
    }
    pay() {
        return (0, r.f)();
    }
    start() {
        var that = this;
        return (0, r.A)(function () {
            (0, r.i)({
                title: '处理中',
                mask: true
            });
            return (0, r.f)(
                (0, r.o)(
                    function () {
                        return (0, r.f)(that.prePay(), function (t) {
                            that.prepayRes = t;
                            return (0, r.f)(that.pay(), function (e) {
                                (0, r.j)();
                                return Promise.resolve(e);
                            });
                        });
                    },
                    function (e) {
                        (0, r.az)({
                            name: 'pay_fail_finally',
                            error: e,
                            errorCode: 17728301
                        });
                        return Promise.reject(e);
                    }
                )
            );
        });
    }
};
