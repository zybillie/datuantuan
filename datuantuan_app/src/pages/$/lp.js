Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.r = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var r = require('../../c');
var a = {
    data: {
        realNameCardInfo: null,
        needIdCard: false
    }
};
var t = {
    dP(e) {
        var { realNameCardInfo: a } = (0, r.g)(e);
        this.setData({
            realNameCardInfo: a
        });
    },
    dQ() {
        var { realNameCardInfo: e, needIdCard: r } = this;
        return !(
            r &&
            !(null == e ? void 0 : e.cardSnapshotId) &&
            (this.$showToast({
                title: '请填写实名信息'
            }),
            1)
        );
    }
};
exports.r = e(e({}, a), t);
exports.a = (0, r.b$)(
    e(
        e({}, a),
        {},
        {
            m: t
        }
    )
);
