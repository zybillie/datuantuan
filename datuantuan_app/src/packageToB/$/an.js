Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.a = void 0;
var e = require('../../c');
exports.a = {
    data: {
        couponSelected: false,
        acceptSuccessShareInfo: null,
        acceptSuccessDialog: {
            visible: false
        }
    },
    toggleCouponSelect() {
        this.setData({
            couponSelected: !this.couponSelected
        });
    },
    showAcceptConfirmModal() {
        this.setData({
            couponSelected: true
        });
        return this.$showModal({
            id: 'acceptConfirmModal'
        });
    },
    openAcceptSuccessDialog: (0, e._)(function (t) {
        var { parentOrderSn: c, collectionActivityNo: a } = t;
        var that = this;
        return (0, e.f)(
            that.prepareAcceptSuccessShare({
                parentOrderSn: c,
                collectionActivityNo: a
            }),
            function () {
                that.setData({
                    acceptSuccessDialog: {
                        visible: true
                    }
                });
            }
        );
    }),
    closeAcceptSuccessDialog() {
        this.setData({
            acceptSuccessDialog: {
                visible: false
            }
        });
    },
    prepareAcceptSuccessShare: (0, e._)(function (t) {
        var { parentOrderSn: c, collectionActivityNo: a } = t;
        var that = this;
        return (0, e.f)(
            that
                .$generalShareTicket({
                    noSignRetry: true,
                    data: {
                        shareScene: 41,
                        collectionActivityNo: a,
                        parentOrderSn: c
                    }
                })
                .catch(e.e),
            function (t) {
                var { result: a = {} } = t || {};
                var { imageUrl: r, shareText: s } = a || {};
                that.setData({
                    acceptSuccessShareInfo: {
                        title: s,
                        imageUrl: r,
                        path: e.L.postOrder,
                        params: {
                            show_type: e.a3.SINGLE,
                            order_sn: c
                        }
                    }
                });
            }
        );
    })
};
