Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.t = exports.a = void 0;
var i = require('../../@babel/runtime/w');
var t = require('../../c');
var a = {
    data: {
        waitToPayEndTime: 0,
        waitToPaySaleTipMap: {},
        showWaitToPayPop: false,
        multiActivityWaitToPayPop: {
            show: false,
            orderActivityList: []
        }
    },
    hasShowWaitToPayDialog: false
};
var o = {
    isWaitToPayAvailable() {
        return !this.hasShowWaitToPayDialog;
    },
    updateWaitToPayEndTime() {
        if (this.isWaitToPayAvailable()) {
            this.setData({
                waitToPayEndTime: Date.now() + 300000
            });
        }
    },
    rePayToPay() {
        var i;
        this.paying = true;
        null === (i = this.onPay) || void 0 === i || i.call(this);
        this.closeWaitToPayPop();
    },
    reCheckoutToPay() {
        this.submit();
        this.closeWaitToPayPop();
    },
    goDetailToPay() {
        var i;
        var a;
        var o;
        var { parentOrderSnList: e, isMultiActivity: s } = this.orderInfo || {};
        if (null == e ? void 0 : e.length) {
            s
                ? (0, t.dz)({
                      url: t.L.complexOrderList,
                      params: {
                          page_type: 'c',
                          page_tab: 'to_pay'
                      }
                  })
                : ((null === (i = this.dt) || void 0 === i ? void 0 : i.call(this)) ? t.dz : t.O)({
                      url: t.L.toPayOrderDetail,
                      params: {
                          order_sn: null === (a = this.orderInfo) || void 0 === a ? void 0 : a.parentOrderSn
                      }
                  });
            this.closeWaitToPayPop();
            null === (o = this.afterForwardNextPage) || void 0 === o || o.call(this);
        }
    },
    closeOrderToPay() {
        this.onPayCancel();
        this.closeWaitToPayPop();
    },
    openWaitToPayPop() {
        var i;
        var t;
        var a;
        var o;
        var e;
        if (
            (null === (i = this.orderInfo) || void 0 === i ? void 0 : i.isMultiActivity) &&
            (null === (a = null === (t = this.orderInfo) || void 0 === t ? void 0 : t.activityOrderList) || void 0 === a ? void 0 : a.length)
        ) {
            var s = null === (e = (null === (o = this.orderInfo) || void 0 === o ? void 0 : o.activityOrderList) || []) || void 0 === e ? void 0 : e.slice(0, 5);
            this.setData({
                multiActivityWaitToPayPop: {
                    show: true,
                    orderActivityList: s
                }
            });
            this.querySaleTip(s.map((i) => i.activityNo));
        } else {
            this.setData({
                showWaitToPayPop: true
            });
            this.querySaleTip([this.activityNo]);
        }
        this.hasShowWaitToPayDialog = true;
    },
    closeWaitToPayPop() {
        this.setData({
            waitToPayEndTime: 0,
            showWaitToPayPop: false,
            multiActivityWaitToPayPop: {
                show: false,
                orderActivityList: []
            }
        });
    },
    querySaleTip: (0, t._)(function (i) {
        var that = this;
        if (null == i ? void 0 : i.length) {
            return (0, t.f)(
                Promise.all(
                    i.map(
                        (0, t._)(function (i) {
                            return (0, t.f)(
                                (0, t.fa)({
                                    data: {
                                        collectionActivityNo: i
                                    }
                                }).catch(t.e),
                                function (t) {
                                    var { defaultAvatarList: a = [], salesTip: o = '' } = (null == t ? void 0 : t.result) || {};
                                    return [
                                        i,
                                        {
                                            avatarList: a.slice(0, 3),
                                            salesTip: o
                                        }
                                    ];
                                }
                            );
                        })
                    )
                ),
                function (i) {
                    that.setData({
                        waitToPaySaleTipMap: i.reduce((i, t) => {
                            var [a, o] = t;
                            i[a] = o;
                            return i;
                        }, {})
                    });
                }
            );
        }
    })
};
exports.a = i(i({}, a), o);
exports.t = (0, t.b$)(
    i(
        i({}, a),
        {},
        {
            m: o
        }
    )
);
