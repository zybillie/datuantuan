Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.w = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
exports.w = (0, t.b$)({
    b: [t.x],
    d: {
        lastWeekHistory: {},
        weekReportData: {},
        showWeekReportModal: false
    },
    m: e(
        {},
        {
            cj(a) {
                if (void 0 === a) {
                    a = {};
                }
                var { lastWeekHistory: r } = this;
                this.setCloudStorage({
                    scene: 96,
                    data: e(e({}, r), a)
                }).catch(t.e);
            },
            ck: (0, t._)(function () {
                var that = this;
                return (0, t.f)(that.getCloudStorage(96).catch(t.e), function (t) {
                    t = t || {};
                    that.setData({
                        lastWeekHistory: t
                    });
                });
            }),
            cl: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/user/custom/crowd/query_help_dynamic_cg',
                            $c: true,
                            $e: true
                        })
                        .catch(t.e),
                    function (t) {
                        if (null == t ? void 0 : t.result) {
                            that.setData({
                                weekReportData: t.result
                            });
                        }
                    }
                );
            }),
            cm() {
                this.setData({
                    showWeekReportModal: false
                });
            }
        }
    )
});
