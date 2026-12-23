Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var a = require('./je.js');
var i = '跟团购买';
var r = '立即支付';
var l = {
    pageDisplayInfo: {
        disableRemark: true,
        title: '',
        payBtn: ''
    },
    needPaySecurityNotice: false,
    needAgreeWholesaler: false
};
var o = {
    c0(e) {
        return this.displayInfoInited || !e
            ? {}
            : {
                  'pageDisplayInfo.disableRemark': e.disable_remark || false,
                  'pageDisplayInfo.title': e.order_checkout_title || i,
                  'pageDisplayInfo.payBtn': e.pay_btn_text || r
              };
    },
    c1: (0, t._)(function () {
        var that = this;
        var { activityNo: a } = that;
        return (0, t.f)(
            that
                .n({
                    collectionActivityNo: a,
                    keyList: ['custom_display_text']
                })
                .catch(t.e),
            function (t) {
                var { customDisplayText: a } = t || {};
                that.setData({
                    'pageDisplayInfo.disableRemark': (null == a ? void 0 : a.disable_remark) || false,
                    'pageDisplayInfo.title': (null == a ? void 0 : a.order_checkout_title) || that.pageDisplayInfo.title || i,
                    'pageDisplayInfo.payBtn': (null == a ? void 0 : a.pay_btn_text) || that.pageDisplayInfo.payBtn || r
                });
                that.displayInfoInited = true;
            }
        );
    }),
    initPaySecurityNotice: (0, t._)(function () {
        var that = this;
        var { activityNo: r } = that;
        return (0, t.f)(
            that
                .$baseRequest(
                    e(
                        e({}, a.c),
                        {},
                        {
                            data: {
                                activityNo: r
                            }
                        }
                    )
                )
                .catch(t.e),
            function (e) {
                if (null == e ? void 0 : e.result) {
                    var t = true === e.result.needAgreeWholesaler;
                    var a = !t && false === e.result.hasOrderBefore;
                    that.setData({
                        needPaySecurityNotice: a,
                        needAgreeWholesaler: t
                    });
                }
            }
        );
    })
};
exports.g = e(
    {
        data: l
    },
    o
);
exports.a = (0, t.b$)({
    d: l,
    m: o
});
