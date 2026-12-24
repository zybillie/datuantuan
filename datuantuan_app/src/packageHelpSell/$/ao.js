Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.s = void 0;
var t = require('../../@babel/runtime/w');
var e = require('../../c');
var r = require('./il.js');
class i extends e.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(t({}, r.q), e),
            name: 'StarActivityRecModel',
            key: 'activityNo',
            useListId: true
        });
        this.useSearch = true;
    }
    formatList(t) {
        var r = t.starLeaderActivityFeedList || [];
        var i = t.weChatQrcode || '';
        this.qrCodeUrl = i;
        return r.map(e.gv);
    }
}
exports.s = (0, e.b$)({
    d: {
        activityList: [],
        bUserNo: '',
        qrCodeUrl: '',
        hasMore: false,
        loading: true,
        resourceId: null,
        filterNew: false
    },
    initProperties: {
        starModel: void 0,
        day: 0,
        targetDay: 7
    },
    m: {
        getModel() {
            return this._overWriteGetFeedHomePageModel();
        },
        _overWriteGetFeedHomePageModel() {
            this.starModel || (this.starModel = new i());
            return this.starModel;
        },
        initData() {
            this.beforeInitStarActivity();
            this.reloadActivityList();
        },
        beforeInitStarActivity() {
            this.setData({
                bUserNo: this.$getCurrentProxyUserNo() || (0, e.ae)()
            });
        },
        reloadActivityList: (0, e._)(function () {
            var that = this;
            that.getModel().reset();
            that.$showLoading({
                title: '加载中...'
            });
            return (0, e.f)(that.loadStarActivities(), function () {
                that.$hideLoading();
            });
        }),
        loadStarActivities() {
            var that = this;
            var r = this.getModel();
            this.setData({
                loading: true,
                loadMoreError: false
            });
            var { filterNew: i, resourceId: a } = this;
            return r
                .getNextPage({
                    data: {
                        resourceId: a,
                        filterNew: i
                    }
                })
                .then((t) => {
                    var { list: e = [], isFirstPage: i, abort: a, hasMore: o } = t;
                    a ||
                        this.setData({
                            loading: false,
                            activityList: (i ? [] : this.activityList).concat(e),
                            hasMore: o,
                            qrCodeUrl: r.qrCodeUrl || this.qrCodeUrl || ''
                        });
                })
                .catch(
                    (0, e._)(function (r) {
                        that.setData({
                            loading: false,
                            hasMore: false,
                            loadMoreError: true
                        });
                        var { errorMsg: i, errorCode: a } = r;
                        return (0, e.f)(
                            (0, e.aj)({
                                title: i
                            }),
                            function () {
                                if (26070504 === a) {
                                    (0, e.bk)({
                                        url: e.L.index
                                    });
                                }
                            }
                        );
                    })
                );
        }
    }
});
