Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.b = exports.R = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../@babel/runtime/a');
var i = require('../../c');
var a = require('./c6.js');
var r = (exports.R = {
    paySuccess: 'paySuccess',
    orderDetail: 'orderDetail'
});
var o = t(t({}, r.paySuccess, 1), r.orderDetail, 2);
var s = (e) => {
    var { min: t, max: a, separator: r = '-' } = e;
    return t === a ? i.N.price(t, 100) : '' + i.N.price(t, 100) + r + i.N.price(a, 100);
};
exports.b = (0, i.b$)({
    initProperties: {
        hotFeedsPage: 1,
        cityId: null,
        hotSellListHelper: null
    },
    d: {
        SUB_ACTIVITY_TYPE: i.S,
        hotFeedsOrganizer: {
            avatar: '',
            avatarFrame: '',
            userName: '',
            userNo: ''
        },
        activityFeedList: [],
        isLoadingHotFeeds: false,
        hasMoreHotFeeds: true,
        inAllFollowerGray: false,
        REC_SCENE: o
    },
    m: {
        reloadHotFeeds: (0, i._)(function () {
            var that = this;
            that.hotFeedsPage = 1;
            return (0, i.f)(that.loadHotFeeds(), function () {
                return {
                    hasHotSellActs: that.activityFeedList.length > 0,
                    hotFeedsOrganizer: that.hotFeedsOrganizer
                };
            });
        }),
        loadHotFeeds: (0, i._)(function () {
            var that = this;
            var { collectionActivityNo: r = '', ownerUserNo: c = '', recSceneKey: n } = that;
            if (r || c) {
                var l = 1 === that.hotFeedsPage;
                that.s({
                    isLoadingHotFeeds: true
                });
                return (0, i.f)(
                    (0, a.q)({
                        data: {
                            currentActivityNo: r,
                            pageNumber: that.hotFeedsPage++,
                            pageSize: 10,
                            ownerUserNo: c,
                            scene: o[n]
                        }
                    }).catch(i.e),
                    function (a) {
                        var { organizer: r = {}, activityFeedList: o = [], hasMore: c = false, inAllFollowerGray: n = false } = (null == a ? void 0 : a.result) || {};
                        var { avatar: d = '', avatarFrame: u = '', userName: v = '', userNo: p = '' } = r || {};
                        var _ = {};
                        if (l) {
                            _.hotFeedsOrganizer = {
                                avatar: d,
                                avatarFrame: u,
                                userName: v,
                                userNo: p
                            };
                            _.inAllFollowerGray = !!n;
                        }
                        var y = (o || []).map((e) => {
                            var {
                                activityNo: t,
                                displayType: a,
                                activityStatus: r,
                                visitCount: o = 0,
                                participateCount: c = 0,
                                activityTitle: n,
                                goodsMinPrice: l = 0,
                                goodsMaxPrice: d = 0,
                                redPacketGroup: u,
                                promoInfo: v,
                                mallCouponEventVo: p,
                                goodsPicList: _ = [],
                                subActivityType: y
                            } = e;
                            return {
                                activityNo: t,
                                displayType: a,
                                activityStatus: r,
                                visitCount: o,
                                participateCount: c,
                                activityTitle: n,
                                goodsPriceRange: s({
                                    min: l,
                                    max: d
                                }),
                                redPacketGroup: u,
                                discountInfoList: (0, i.jr)({
                                    promoInfo: v,
                                    mallCouponEventVo: p
                                }),
                                goodsPicList: _.slice(0, 3),
                                subActivityType: y
                            };
                        });
                        that.s(
                            e(
                                {
                                    isLoadingHotFeeds: false,
                                    activityFeedList: (l ? [] : that.activityFeedList).concat(y),
                                    hasMoreHotFeeds: c
                                },
                                _
                            )
                        );
                    }
                );
            }
        }),
        e_: () =>
            new Promise((e, t) => {
                var a = false;
                var r = setTimeout(() => {
                    a || ((a = true), t());
                }, 3000);
                i.w
                    .getLocation({})
                    .then((t) => {
                        a || ((a = true), clearTimeout(r), e(t));
                    })
                    .catch((e) => {
                        a || ((a = true), clearTimeout(r), t(e));
                    });
            }),
        fa(e) {
            if (void 0 === e) {
                e = false;
            }
            (!e && this.hotSellListHelper) ||
                (this.hotSellListHelper = new i.ap({
                    uniqueKey: 'activityNo'
                }));
            return this.hotSellListHelper;
        },
        navToGroupDetail(e) {
            var t;
            var { index: a } = (0, i.g)(e);
            var { activityNo: r, displayType: o } = this.activityFeedList[a] || {};
            if (null === (t = this.TRACKING_INFO) || void 0 === t ? void 0 : t.HOT_FEED_ITEM_CLICK) {
                this.$click({
                    page_el_sn: this.TRACKING_INFO.HOT_FEED_ITEM_CLICK,
                    extParams: {
                        activity_no: r
                    }
                });
            }
            var s = (0, i.k)(this, '$currentPage.pageProperties.page_name') || '';
            if ('ktt_orderdetail' === s) {
                this.i({
                    _x_rec_universal_src: '9'
                });
            }
            if ('ktt_publish_share_order' === s) {
                this.i({
                    _x_rec_universal_src: '110'
                });
            }
            if (r) {
                (0, i.bK)(r, {
                    displayType: o
                });
            }
        },
        fb(e) {
            var t;
            var { activityNo: a } = (0, i.g)(e);
            if (null === (t = this.TRACKING_INFO) || void 0 === t ? void 0 : t.HOT_FEED_ITEM_IMPR) {
                this.$impr({
                    page_el_sn: this.TRACKING_INFO.HOT_FEED_ITEM_IMPR,
                    extParams: {
                        activity_no: a
                    }
                });
            }
        }
    }
});
