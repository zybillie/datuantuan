Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.v = exports.a = void 0;
var o = require('../../@babel/runtime/w');
var r = require('../../c');
var e = {
    showVirtualGoodsBlock: false
};
var i = {
    cD: (0, r._)(function (o) {
        if (void 0 === o) {
            o = {};
        }
        var that = this;
        return (0, r.D)(function () {
            if (that.showVirtualGoodsBlock && o.onConfirm) {
                if (o.imprTracking) {
                    that.$impr({
                        page_el_sn: o.imprTracking
                    });
                }
                return (0, r.f)(
                    that.$showModal({
                        content: '由于相关规范，IOS功能暂不可用',
                        confirmText: o.confirmText,
                        showCancel: false,
                        id: 'virtualGoodsBlock'
                    }),
                    function (r) {
                        if (r.confirm) {
                            o.onConfirm();
                        }
                    }
                );
            }
        });
    })
};
exports.v = o(
    {
        data: e
    },
    i
);
exports.a = (0, r.b$)({
    d: e,
    m: i
});
