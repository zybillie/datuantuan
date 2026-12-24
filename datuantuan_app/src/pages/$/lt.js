Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.w = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var o = require('../../c');
var r = {
    data: {
        showWholesalerProtocolModal: false
    }
};
var t = {
    dy() {
        var e;
        this.setData({
            showWholesalerProtocolModal: true
        });
        null === (e = this.$currentPage) || void 0 === e || e.$eventChannel.cancel(332);
        return new Promise((e) => {
            var o;
            null === (o = this.$currentPage) ||
                void 0 === o ||
                o.$eventChannel.once(332, (o) => {
                    this.setData({
                        showWholesalerProtocolModal: false
                    });
                    e(o);
                });
        });
    }
};
exports.w = e(e({}, r), t);
exports.a = (0, o.b$)(
    e(
        e({}, r),
        {},
        {
            m: t
        }
    )
);
