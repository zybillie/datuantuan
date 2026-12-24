Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.m = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var a = require('./e8.js');
var i = require('./fg.js');
var r = {
    shareParams: {
        shareScene: 89,
        collectionActivityNo: ''
    },
    sharePanelShown: false,
    chooseShareVisible: false
};
var o = {
    initCardShare: (0, t._)(function (a, r) {
        return (0, t.f)(
            this.$baseRequest(
                e(
                    e({}, t.jc),
                    {},
                    {
                        data: {
                            shareScene: 89,
                            shareType: i.S.CARD,
                            collection_activity_no: a,
                            goods_id: r
                        }
                    }
                )
            ).catch(t.e),
            function (e) {
                return (null == e ? void 0 : e.result) || {};
            }
        );
    }),
    bx: (0, t._)(function (a, r) {
        return (0, t.f)(
            this.$baseRequest(
                e(
                    e({}, t.jc),
                    {},
                    {
                        data: {
                            shareScene: 89,
                            shareType: i.S.POSTER,
                            collection_activity_no: a,
                            goods_id: r
                        }
                    }
                )
            ).catch(t.e),
            function (e) {
                return (null == e ? void 0 : e.result) || {};
            }
        );
    }),
    initCommonCardShare: (0, t._)(function (a, r) {
        return (0, t.f)(
            this.$baseRequest(
                e(
                    e({}, t.jc),
                    {},
                    {
                        data: {
                            shareScene: 35,
                            shareType: i.S.CARD,
                            collection_activity_no: a,
                            goods_id: r
                        }
                    }
                )
            ).catch(t.e),
            function (e) {
                return (null == e ? void 0 : e.result) || {};
            }
        );
    }),
    by: (0, t._)(function (a, r) {
        return (0, t.f)(
            this.$baseRequest(
                e(
                    e({}, t.jc),
                    {},
                    {
                        data: {
                            shareScene: 35,
                            shareType: i.S.POSTER,
                            collection_activity_no: a,
                            goods_id: r
                        }
                    }
                )
            ).catch(t.e),
            function (e) {
                return (null == e ? void 0 : e.result) || {};
            }
        );
    }),
    bz: (0, t._)(function (e, i, r) {
        var that = this;
        return (0, t.f)(that.initCardShare(e, i), function (n) {
            var { imageUrl: c, ticket: s, shareText: l } = n;
            that.$prepareShare({
                card: {
                    imageUrl: c || a.D.imageUrl,
                    title: l || '',
                    path: t.L.captainShop,
                    params: {
                        collection_activity_no: e,
                        ticket_info: s,
                        goods_id: i,
                        user_no: r,
                        mall_help_sell: 1,
                        share_scene: 89
                    }
                },
                poster: {
                    shareScene: 89,
                    collection_activity_no: e,
                    goods_id: i,
                    params: {
                        collection_activity_no: e,
                        goods_id: i,
                        user_no: r,
                        mall_help_sell: 1
                    }
                }
            });
        });
    }),
    bA: (0, t._)(function (e, i, r) {
        var that = this;
        return (0, t.f)(that.initCommonCardShare(e, i), function (n) {
            var { imageUrl: c, ticket: s, shareText: l } = n;
            that.$prepareShare(
                {
                    card: {
                        imageUrl: c || a.D.imageUrl,
                        title: l || '',
                        path: t.L.captainShop,
                        params: {
                            collection_activity_no: e,
                            ticket_info: s,
                            goods_id: i,
                            user_no: r
                        }
                    },
                    poster: {
                        shareScene: 35,
                        collection_activity_no: e,
                        goods_id: i,
                        params: {
                            collection_activity_no: e,
                            goods_id: i,
                            user_no: r
                        }
                    }
                },
                t.gn.mallGoodShare
            );
        });
    }),
    handleShareBtnClick() {
        this.setData({
            sharePanelShown: true
        });
    },
    hideSharePanel() {
        this.setData({
            sharePanelShown: false,
            chooseShareVisible: false
        });
    }
};
exports.a = e(
    {
        data: e({}, r)
    },
    o
);
exports.m = (0, t.b$)({
    d: e({}, r),
    m: e({}, o)
});
