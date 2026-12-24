Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.b = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
require('../../n/bh/a');
var a = {
    bathPromoteEarnMoneyTemplateList: []
};
var r = {
    checkSubscribe() {
        var that = this;
        t.cA.getInstance().then(
            (0, t._)(function (a) {
                if (void 0 === a) {
                    a = {};
                }
                var r = (0, t.k)(a, 'templateVoMap.bathPromoteEarnMoney') || [];
                if (r.length > 0) {
                    var n = r || [];
                    that.setData({
                        bathPromoteEarnMoneyTemplateList: n
                    });
                }
                return (0, t.f)();
            })
        );
    },
    subscribeMessage: (0, t._)(function () {
        var that = this;
        var { bathPromoteEarnMoneyTemplateList: a } = that;
        if (!(a.length <= 0)) {
            return (0, t.f)((0, t.F)(a), function (r) {
                var { canUseRequestSubscribeFunc: n, mainSwitch: o, allAccept: s } = r;
                if (n && o) {
                    (0, t.cz)({
                        templateList: a,
                        scene: 'bathPromoteEarnMoney',
                        directLog: true,
                        onAcceptSuccess: () => {
                            s ||
                                that.$showToast({
                                    title: '订阅成功',
                                    icon: 'none'
                                });
                        }
                    });
                }
            });
        }
    })
};
exports.a = e(
    {
        data: e({}, a)
    },
    r
);
exports.b = (0, t.b$)({
    d: e({}, a),
    m: r
});
