Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.C = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
class i extends t.B {
    constructor(t, i) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gateway/activity/feeds/personal_home_page/v3',
                    auth: false,
                    $e: true,
                    $c: true,
                    $s: true
                },
                t
            ),
            useListId: true,
            pageSize: 10,
            key: 'activityNo',
            name: 'CaptainHomePageModel'
        });
        this.searchKeyword = 'titleLike';
        this.useSearch = true;
        if (i) {
            this.options = i;
        }
    }
    formatList(i) {
        var { requestId: r, list: s } = i;
        if (this.pageNumber === this.initialPageNumber && !(null == s ? void 0 : s.length)) {
            var { url: a, data: o = {} } = this.requestConfig;
            (0, t.K)({
                type: 'search_empty',
                tags: {
                    url: a,
                    tab: o.tab,
                    isSearch: !!o[this.searchKeyword]
                }
            });
        }
        return (
            (null == s
                ? void 0
                : s.map((i) => {
                      var s = (0, t.gL)(i, this.options);
                      return e(
                          e({}, s),
                          {},
                          {
                              isOwner: !!s.isOwner || !!i.isAdmin,
                              requestId: r,
                              displayType: i.displayType,
                              isCoronaGroup: i.isCoronaGroup
                          }
                      );
                  })) || []
        );
    }
}
exports.C = i;
