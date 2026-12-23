Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.m = exports.a = exports.H = exports.C = void 0;
exports.q = l;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var r = require('./jo.js');
var i = require('./jp.js');
var a = require('./gl.js');
var o = require('./gn.js');
var n =
    ((exports.H = {
        DIS_HELP_SELL: 0,
        HELP_SELL_ABLED: 1,
        ALREADY_HELP_SELLED: 2,
        HELP_SELL_BANNED: 3
    }),
    (exports.C = {
        NO_SHOP: 1,
        NO_HELP_SELL: 2,
        NO_EXPRESS: 3
    }),
    {
        canHelpSell: false,
        organizer: {},
        showSupplyLimitModal: false
    });
function l(r) {
    if (void 0 === r) {
        r = {};
    }
    return (0, t.b)(
        e(
            e(
                {
                    url: '/api/ktt_shop/shop_query/weak_auth/query_shop_for_customer'
                },
                r
            ),
            {},
            {
                $c: true,
                $s: true,
                pathParam: true,
                $e: true
            }
        )
    )
        .then(function (e) {
            if (void 0 === e) {
                e = {};
            }
            return e.result;
        })
        .catch(
            (0, t._)(function (e) {
                var { errorCode: r, errorMsg: i } = e;
                return (0, t.d)(
                    function () {
                        if (41005 === r && i) {
                            return (0, t.f)(
                                (0, t.eQ)({
                                    content: i,
                                    showCancel: false,
                                    confirmText: '知道了'
                                }),
                                function (e) {
                                    if (e.confirm) {
                                        (0, t.bk)({
                                            url: t.L.index
                                        });
                                    }
                                }
                            );
                        }
                        (0, t.h)({
                            title: i || '网络异常，请重试~'
                        });
                    },
                    function () {
                        return Promise.reject(e);
                    }
                );
            })
        );
}
var u = {
    updateHelpSellStatus: (0, t._)(function (t, r, i) {
        if (void 0 === i) {
            i = {};
        }
        var that = this;
        return that
            .$baseRequest(
                e(
                    e(
                        {
                            url: '/api/ktt_shop/shop_operate/modify_help_sell_status',
                            $s: true,
                            $c: true,
                            $e: true
                        },
                        i
                    ),
                    {},
                    {
                        data: {
                            activityNo: t,
                            enableHelpSell: r
                        }
                    }
                )
            )
            .catch((e) => {
                throw (that.handleCreateHelpSellError(e), e);
            });
    }),
    createHelpSellGood: (0, t._)(function (e, t) {
        var that = this;
        return that
            .$baseRequest({
                url: '/api/ktt_group/activity_goods/create_help_sell_goods',
                $s: true,
                $c: true,
                $e: true,
                data: {
                    activityNo: e,
                    goodsId: t
                }
            })
            .catch((e) => {
                throw (that.handleCreateHelpSellError(e), e);
            });
    }),
    getMallOwnerInfo: (0, t._)(function (r) {
        var that = this;
        return (0, t.f)(
            (0, t.b)(
                e(
                    e({}, i.p),
                    {},
                    {
                        noErrorToast: true,
                        data: {
                            userNo: r
                        }
                    }
                )
            ),
            function (e) {
                var t = e.result || {};
                that.setData({
                    organizer: {
                        userNo: r,
                        userName: null == t ? void 0 : t.nickName,
                        avatar: null == t ? void 0 : t.avatar
                    }
                });
            }
        );
    }),
    inviteHelpSellers: (0, t._)(function (e, r) {
        if (void 0 === r) {
            r = false;
        }
        var i;
        var that = this;
        var { ticket_info: o, share_scene: n } = (null === (i = that.$currentPage) || void 0 === i ? void 0 : i.$query) || {};
        var l = Number(n);
        if ([88, 89].indexOf(l) > -1 && o) {
            var u = [that._inviteHelpSellers(), that.getMallOwnerInfo(e)];
            var s = that.getMallSubscribed();
            if (r) {
                u.push(s);
            }
            return (0, t.a8)(Promise.all(u));
        }
    }),
    _inviteHelpSellers: (0, t._)(function () {
        var i;
        var n;
        var l;
        var that = this;
        var { ticket_info: s, collection_activity_no: c } = (null === (i = that.$currentPage) || void 0 === i ? void 0 : i.$query) || {};
        return (0, t.f)(
            (0, t.b)(
                e(
                    e({}, r.h),
                    {},
                    {
                        timeout: 20000,
                        noSignRetry: true,
                        data: {
                            ticket: s,
                            collectionActivityNo: c
                        }
                    }
                )
            ).catch((e) => {
                if (390001 === (null == e ? void 0 : e.errorCode)) {
                    that.setData({
                        showSupplyLimitModal: true
                    });
                }
            }),
            function (e) {
                var { isAccepted: r, isNotDesignateUser: i } = e || {};
                return (0, t.D)(function () {
                    if (r !== a.A.FIRST_ACCEPT) {
                        return (0, t.D)(function () {
                            if (r !== a.A.NEED_AUDIT) {
                                return (0, t.D)(function () {
                                    if (i === o.I) {
                                        return (0, t.a8)(
                                            (0, t.aj)({
                                                title: '您暂无该团帮卖权限，去看看其他团吧'
                                            })
                                        );
                                    }
                                });
                            }
                            that.setData({
                                helpSellTicket: s,
                                auditHelpSell: true
                            });
                        });
                    }
                    if (that.$currentPage && 'initData' in that.$currentPage && 'function' == typeof that.$currentPage.initData) {
                        null === (l = (n = that.$currentPage).initData) || void 0 === l || l.call(n, false);
                    }
                    that.setData({
                        canHelpSell: true
                    });
                });
            }
        );
    }),
    bB() {
        this.setData({
            canHelpSell: false,
            showSupplyLimitModal: false
        });
    },
    bC() {
        this.setData({
            auditHelpSell: false
        });
    },
    changeFollowStatus() {
        this.setData({
            isSubscribed: true
        });
    },
    getMallSubscribed: (0, t._)(function () {
        var e;
        var that = this;
        var { collection_activity_no: i } = (null === (e = that.$currentPage) || void 0 === e ? void 0 : e.$query) || {};
        return (0, t.f)(
            l({
                data: {
                    activityNo: i
                }
            }).catch(t.e),
            function (e) {
                if (e) {
                    var { isSubscribed: t } = e;
                    that.setData({
                        isSubscribed: t
                    });
                }
            }
        );
    })
};
exports.a = e(
    {
        mixins: [t.ho],
        data: e({}, n)
    },
    u
);
exports.m = (0, t.b$)({
    b: [t.gu],
    d: e({}, n),
    m: e({}, u)
});
