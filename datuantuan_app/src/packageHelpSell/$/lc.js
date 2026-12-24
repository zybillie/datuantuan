Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.a = exports.P = exports.H = void 0;
var e = require('../../@babel/runtime/w');
var s = require('./gm.js');
var t = require('../../c');
class r extends t.B {
    constructor(s, t) {
        if (void 0 === s) {
            s = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_rec/help_sell/rec_feeds/help_sell_feeds',
                    $c: true,
                    $s: true
                },
                s
            ),
            pageNumberKey: 'pageNumber',
            pageSizeKey: 'pageSize',
            pageSize: 20,
            key: 'activityNo',
            name: 'HelpSellModel',
            useListId: true
        });
        this.useSearch = true;
        this.options = {};
        if (t) {
            this.options = t;
        }
    }
    formatList(e) {
        var { feedsList: s = [] } = e || {};
        if (this.pageNumber === this.initialPageNumber && !s.length) {
            var { url: r, data: i = {} } = this.requestConfig;
            (0, t.K)({
                type: 'search_empty',
                tags: {
                    url: r,
                    tab: i.sortType,
                    isSearch: !!i.keyword
                }
            });
        }
        return (s || []).map((e) => (0, t.dO)(e, this.options));
    }
}
exports.a = r;
exports.P = class extends r {
    constructor(e, s) {
        if (void 0 === e) {
            e = {};
        }
        super(e, s);
        this.requestConfig.url = '/api/ktt_rec/help_sell/rec_feeds/list_supply_homepage_help_sell';
        this.name = 'PartCommissionManageModel';
    }
};
class i extends t.B {
    constructor(s, t) {
        if (void 0 === s) {
            s = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_rec/help_sell/rec_feeds/personal_homepage_help_sell_feeds',
                    $c: true,
                    $s: true
                },
                s
            ),
            pageNumberKey: 'pageNumber',
            pageSizeKey: 'pageSize',
            pageSize: 10,
            key: 'feedSn',
            name: 'HelpSellV2Model',
            useListId: true
        });
        this.useSearch = true;
        this.options = {};
        if (t) {
            this.options = t;
        }
    }
    formatList(r) {
        var { feedList: i = [] } = r || {};
        if (this.pageNumber === this.initialPageNumber && !i.length) {
            var { url: p, data: o = {} } = this.requestConfig;
            (0, t.K)({
                type: 'search_empty',
                tags: {
                    url: p,
                    tab: o.sortType,
                    isSearch: !!o.keyword
                }
            });
        }
        return (i || [])
            .filter((e) => -1 !== [s.F.ACTIVITY, s.F.COMBINATION].indexOf(e.feedTypeCode))
            .map((r) => {
                var { feedTypeCode: i, feedSubTypeCode: p, feedSn: o, activityInfo: a, combination: l, isSupplySupport: u } = r;
                return i === s.F.COMBINATION
                    ? e(
                          {
                              feedTypeCode: i,
                              feedSubTypeCode: p,
                              feedSn: o
                          },
                          l
                      )
                    : (0, t.dO)(
                          e(
                              {
                                  feedTypeCode: i,
                                  feedSubTypeCode: p,
                                  feedSn: o,
                                  isSupplySupport: u
                              },
                              a
                          ),
                          this.options
                      );
            });
    }
}
exports.H = i;
