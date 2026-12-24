Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.p = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../@babel/runtime/a');
var a = require('../../c');
var o = require('./hg.js');
var s = require('./cz.js');
var r = {
    data: {
        PAY_TYPES: o.P,
        paymentInfoStr: '',
        customPaymentList: [],
        selectedPaymentInfo: {
            payMethod: o.P.WECHAT
        }
    }
};
var n = {
    bN(e) {
        var { paymentInfo: t } = (0, a.g)(e);
        this.setData({
            selectedPaymentInfo: t
        });
    },
    bO(e) {
        var { checked: t } = (0, a.g)(e);
        this.setData({
            'selectedPaymentInfo.protocolChecked': t
        });
    },
    getPaymentReqParam() {
        var { payMethodInfo: e } = this.selectedPaymentInfo || {};
        return e || (0, s.getPayMethodInfo)();
    },
    setPaymentInfoStr(e) {
        this.setData(
            Object.assign(
                {
                    paymentInfoStr: e || ''
                },
                e
                    ? {}
                    : {
                          selectedPaymentInfo: {
                              payMethod: o.P.WECHAT
                          }
                      }
            )
        );
    },
    validatePayment() {
        var { payMethod: e, protocolChecked: t } = this.selectedPaymentInfo || {};
        return !(
            e === o.P.MALL_BALANCE &&
            !t &&
            (this.$showToast({
                title: '请勾选同意协议，再使用余额支付'
            }),
            1)
        );
    },
    getPayType() {
        var { payMethod: e } = this.selectedPaymentInfo || {};
        return e === o.P.MALL_BALANCE ? 1 : 0;
    },
    getPayTrackingInfo() {
        var { skuGoodsList: e, selectedPaymentInfo: a } = this;
        var { payMethod: s } = a || {};
        return {
            pay_type: t(t({}, o.P.WECHAT, 1), o.P.FRIEND_PAY, 2)[s] || null,
            goods_list: (e || []).map((e) => e.goodsId)
        };
    },
    bP(e) {
        this.setData({
            customPaymentList: e || []
        });
    }
};
exports.a = e(e({}, r), n);
exports.p = (0, a.b$)(
    e(
        e({}, r),
        {},
        {
            m: n
        }
    )
);
