Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.T = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
class i extends t.B {
    constructor(e) {
        var { data: t } = e;
        super({
            requestConfig: {
                url: '/api/ktt_group/activity_topic/query_topic_list',
                method: 'POST',
                $c: true,
                $s: true,
                data: t
            },
            pageSizeKey: 'pageSize',
            pageNumberKey: 'pageNumber',
            pageSize: 20,
            key: 'activityTopicNo',
            name: 'TopicListModel'
        });
    }
    formatList(i) {
        return (i.activityTopicVolist || []).map((i) =>
            e(
                e({}, i),
                {},
                {
                    fmtUpdatedAt: (0, t.ao)(i.updatedAt || 0)
                }
            )
        );
    }
}
exports.T = i;
