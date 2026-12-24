Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.h = exports.a = void 0;
var e = require('../../@babel/runtime/a');
var t = require('../../@babel/runtime/w');
var a = require('../../c');
var i = require('./bj.js');
var r = {
    hasMore: false,
    isLoading: true,
    loadMoreError: false,
    listData: [],
    keepHelpSelledItem: false
};
var s = {
    cp(i) {
        var { activityNo: r, index: s } = (0, a.g)(i);
        this.$baseRequest(
            t(
                t({}, a.hS),
                {},
                {
                    data: {
                        activityNo: r
                    }
                }
            )
        )
            .then((t) => {
                var { helpSellStatus: i = a.cn.NO_CAN_SELL, helpSellActivityNo: o } = t.result || {};
                var l = (0, a.k)(this, '$currentPage.pageProperties.page_name');
                var d = this.listData[s];
                if (i === a.cn.HAS_SELL) {
                    var { listData: h = [] } = this;
                    if (this.keepHelpSelledItem) {
                        var n = h[s].helpSellCopyActivity || {};
                        n.status = i;
                        n.helpSellActivityNo = o;
                        this.setData(e({}, 'listData[' + s + '].helpSellCopyActivity', n));
                    } else {
                        var c = h.filter((e) => e.activityNo !== r);
                        this.setData({
                            listData: c
                        });
                    }
                } else {
                    if (d && d.activityNo === r && i === a.cn.CAN_SELL && 'ktt_help_sell_activity' === l && Date.now() - this.$currentPage.$preOnHideTime > 12000) {
                        this.addCombinationFeedsList(s);
                    }
                }
            })
            .catch(a.e);
    },
    addCombinationFeedsList(a, i) {
        if (void 0 === i) {
            i = 1;
        }
        var r = this.listData[a];
        if (r) {
            this.$baseRequest({
                url: '/api/ktt_rec/help_sell/rec_feeds/list_similar_activity_feeds',
                $c: true,
                $e: true,
                data: {
                    activity_no: r.activityNo,
                    scene: 2,
                    previous_request_id: r.requestId,
                    list_id: r.listId,
                    trigger_method: i
                }
            }).then((i) => {
                var { result: r } = i;
                if (r) {
                    var {
                        activityCombinationFeedDto: { list: s },
                        requestId: o
                    } = r;
                    this.setData(
                        e(
                            {},
                            'listData[' + a + '].combinationFeedsList',
                            s.map((e) =>
                                t(
                                    t({}, e),
                                    {},
                                    {
                                        requestId: o
                                    }
                                )
                            )
                        )
                    );
                }
            });
        }
    },
    _overWriteGetFeedHomePageModel() {},
    _overWriteAfterGetNextPage: (e) => e,
    loadMoreListData(e) {
        this.setData({
            isLoading: true,
            loadMoreError: false,
            hasMore: true
        });
        return this._overWriteGetFeedHomePageModel()
            .getNextPage({
                data: {
                    from_help_sell_entrance_activity_no: (null == e ? void 0 : e.from_help_sell_entrance_activity_no) || ''
                }
            })
            .then((e) => this._overWriteAfterGetNextPage(e))
            .then((e) => {
                var { listData: t = [] } = this;
                var { abort: a, list: i, pageNumber: r, hasMore: s } = e;
                a ||
                    this.setData({
                        listData: 1 === r ? i : t.concat(i || []),
                        hasMore: s,
                        isLoading: false
                    });
                return e;
            })
            .catch((e) => {
                throw (
                    (this.setData({
                        loadMoreError: true,
                        hasMore: false,
                        isLoading: false
                    }),
                    e)
                );
            });
    }
};
exports.a = t(
    {
        mixins: [i.h],
        data: r
    },
    s
);
exports.h = (0, a.b$)({
    d: r,
    m: s
});
