Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.h = void 0;
var e = require('../../@babel/runtime/w');
var r = require('../../c');
exports.h = (0, r.b$)({
    d: {
        helpSellRewardInfo: {}
    },
    m: e(
        {},
        {
            bq: (0, r._)(function (t) {
                var { userNo: a, activityNo: u } = void 0 === t ? {} : t;
                var that = this;
                if (a) {
                    return (0, r.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/helpsell/award/query_award_act_progress_overview',
                                $c: true,
                                $e: true,
                                data: {
                                    owner_user_no: a,
                                    activity_no: u || ''
                                }
                            })
                            .catch(r.e),
                        function (t) {
                            if (t && t.result) {
                                var { curGmv: u, ladderAmount: i, gapAmount: s } = t.result;
                                that.setData({
                                    helpSellRewardInfo: e(
                                        e({}, t.result),
                                        {},
                                        {
                                            curGmvYuan: r.N.price(u, 100),
                                            ladderAmountYuan: r.N.price(i, 100),
                                            gapAmount: r.N.price(s, 100),
                                            userNo: a
                                        }
                                    )
                                });
                            }
                        }
                    );
                }
            })
        }
    )
});
