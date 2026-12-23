Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.P = exports.L = void 0;
exports.f = function (s) {
    return (s || []).reduce(
        (s, r) => {
            if (104 === (b = r).sub_type && 'live_ktt_buy_style' === b.template_id) {
                var i = JSON.parse(r.body.button.action.param);
                var n = e(
                    e(
                        {
                            content: (r.body.content || []).replace('拼多多用户', '快团团用户')
                        },
                        i
                    ),
                    {},
                    {
                        type: 'order',
                        timestamp: r.timestamp
                    }
                );
                s.orderMsgList.push(n);
            } else if (102 === (c = r).sub_type && 'live_share_result_style' === c.template_id) {
                var { content: o, title: p } = r.body;
                s.shareMsgList.push({
                    type: 'share',
                    nickname: (0, t.eK)(p, 6),
                    content: o,
                    timestamp: r.timestamp
                });
            } else if (
                (function (e) {
                    return 105 === e.sub_type && 'live_notice_follow_style' === e.template_id;
                })(r)
            ) {
                var { content: a, title: u } = r.body;
                s.subscribeMsgList.push({
                    type: 'subscribe',
                    nickname: (0, t.eK)(u, 8),
                    content: a,
                    actionType: 'subscribe',
                    timestamp: r.timestamp
                });
            }
            var c;
            var b;
            return s;
        },
        {
            orderMsgList: [],
            shareMsgList: [],
            subscribeMsgList: []
        }
    );
};
exports.g = function (e, t) {
    return (t || []).reduce((t, s) => (e >= s && (t = s), t), 0) || t[0];
};
var e = require('../../@babel/runtime/w');
var t = require('../../c');
exports.L = [5, 15, 30, 45, 60, 75, 90, 120, 150, 180];
exports.P = '601148';
