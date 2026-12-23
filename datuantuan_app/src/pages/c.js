Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.C = exports.B = exports.A = exports.$ = void 0;
exports.D = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            t(
                {
                    url: '/api/ktt_group/platform_subsidy/v2/packet/pop_ups/create'
                },
                e
            ),
            {},
            {
                $e: true,
                $c: true
            }
        )
    );
};
exports.F = exports.E = void 0;
exports.G = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            t(
                {
                    url: '/api/ktt_group/activity_query/query_aggregate_promo_info'
                },
                e
            ),
            {},
            {
                $e: true,
                $c: true
            }
        )
    );
};
exports.J = exports.I = exports.H = void 0;
exports.K = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            t(
                {
                    url: '/api/ktt_group/group_query/spike/query_subscribe_num'
                },
                e
            ),
            {},
            {
                $e: true,
                $s: true,
                $c: true,
                logFilter: s.ky
            }
        )
    );
};
exports.W = exports.V = exports.U = exports.T = exports.S = exports.R = exports.Q = exports.P = exports.O = exports.N = exports.M = exports.L = void 0;
exports.X = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            t(
                {
                    url: '/api/ktt_comment/business/query_comment_list'
                },
                e
            ),
            {},
            {
                $e: true,
                $c: true
            }
        )
    );
};
exports.Y = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            t(
                {
                    url: '/api/ktt_comment/customer/weak_auth/query_comment_list'
                },
                e
            ),
            {},
            {
                $e: true,
                $c: true,
                auth: false,
                logFilter: s.kz
            }
        )
    );
};
exports.Z = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            t(
                {
                    url: '/api/ktt_comment/business/delete'
                },
                e
            ),
            {},
            {
                $e: true,
                $c: true
            }
        )
    );
};
exports._ = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            t(
                {
                    url: '/api/ktt_comment/customer/thumb_up'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    );
};
exports.a1 = exports.a0 = exports.a = void 0;
exports.a2 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            t(
                {
                    url: '/api/ktt_group/activity_operate/activity_comment_setting_edit'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    ).then(function (t) {
        if (void 0 === t) {
            t = {};
        }
        return t;
    });
};
exports.f = exports.e = exports.d = exports.c = exports.b = exports.a8 = exports.a7 = exports.a6 = exports.a5 = exports.a4 = exports.a3 = void 0;
exports.g = y;
exports.i = exports.h = void 0;
exports.j = function (t, e, o, a, r, i, n) {
    var p = '';
    if (t) {
        p = t;
    } else {
        a ? (p = s.kb) : r ? (p = s.kB) : e ? (p = s.kC) : o ? (p = o) : i && (p = i);
    }
    return p;
};
exports.m = exports.l = exports.k = void 0;
exports.n = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            t(
                {
                    url: '/api/ktt_group/platform_subsidy/v2/group_coupon/query'
                },
                e
            ),
            {},
            {
                $e: true,
                $c: true
            }
        )
    );
};
exports.o = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            t(
                {
                    url: '/api/ktt_group/platform_subsidy/v2/coupon/list'
                },
                e
            ),
            {},
            {
                $e: true,
                $c: true,
                logFilter: s.eM
            }
        )
    );
};
exports.p = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            t(
                {
                    url: '/api/ktt_group/platform_subsidy/v2/group_coupon/send'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    );
};
exports.t = exports.s = exports.r = exports.q = void 0;
exports.u = function (t) {
    return (t || []).reduce((t, e) => {
        if (!t) {
            var { boostDiscountVO: o } = e || {};
            var r = (0, s.k)(o || {}, 'aidBuyDetailVO') || {};
            t = r.status && r.status !== a.A.NONE;
        }
        return t;
    }, false);
};
exports.y = exports.x = exports.w = exports.v = void 0;
exports.z = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            {
                url: '/api/ktt_gateway/moments/show_transfer_moments_remind',
                $c: true,
                $s: true,
                $e: true
            },
            e
        )
    );
};
var t = require('../@babel/runtime/w');
var e = require('../@babel/runtime/a');
var o = require('./$/ht');
var s = require('../c');
var a = require('./$/gh');
require('../n/bh/a');
var r;
var i = require('./$/k6');
var n = require('./$/e3');
var p = require('./$/k7');
var c = require('./$/ap');
var l = require('@ktt/redux-kit');
var u =
    ((exports.a4 = {
        page_sn: 96299,
        page_name: 'ktt_friend_pay_landing'
    }),
    (exports.a6 = {
        page_sn: '89594',
        page_name: 'ktt_lucky_wheel_logistics'
    }),
    (exports.a8 = {
        page_sn: '119364',
        page_name: 'ktt_video_swiper'
    }),
    (exports.a5 = {
        page_sn: 122791,
        page_name: 'ktt_local_living_activity'
    }),
    (exports.A = {
        page_sn: '138660',
        page_name: 'ktt_acg_activity_schedule'
    }),
    (exports.h = {
        CARD: 'card',
        POSTER: 'poster',
        FAVOR: 'favor',
        COPY_URL: 'copy_url'
    }));
exports.I = {
    SELF: 0,
    ALL: 1
};
exports.w = {
    1: {
        shopCartBarEmptyText: '暂未选择项目',
        subActivityTypeText: '报名'
    }
};
exports.S = {
    NOT_SITE_HELP: 0,
    IS_SELLING: 1,
    HAS_ORDER: 2
};
exports.P =
    (e(
        e(
            e(
                e(
                    e(
                        e(
                            e(
                                e(e(e((r = {}), o.E.None, '【无承诺】'), o.E.Hours24, '【下单24小时内发货】'), o.E.Hours48, '【下单48小时内发货】'),
                                o.E.Hours72,
                                '【下单72小时内发货】'
                            ),
                            o.E.Day7,
                            '【下单7天内发货】'
                        ),
                        o.E.Day5,
                        '【下单5天内发货】'
                    ),
                    o.E.Day10,
                    '【下单10天内发货】'
                ),
                o.E.Day15,
                '【下单15天内发货】'
            ),
            o.E.Day18,
            '【下单18天内发货】'
        ),
        o.E.Day20,
        '【下单20天内发货】'
    ),
    e(
        e(
            e(
                e(
                    e(
                        e(e(e(e(r, o.E.Day25, '【下单25天内发货】'), o.E.Day30, '【下单30天内发货】'), o.E.Day35, '【下单35天内发货】'), o.E.Day40, '【下单40天内发货】'),
                        o.E.Day45,
                        '【下单45天内发货】'
                    ),
                    o.E.Day50,
                    '【下单50天内发货】'
                ),
                o.E.Day60,
                '【下单60天内发货】'
            ),
            o.E.Day70,
            '【下单70天内发货】'
        ),
        o.E.Day90,
        '【下单90天内发货】'
    ));
exports.L = {
    url: '/api/ktt_group/activity_goods/remind_goods_replenish',
    $c: true
};
exports.M = {
    url: '/api/ktt_gameplay/order/group/in_activity/query',
    $c: true,
    $e: true,
    noRequestLog: true
};
exports.N = {
    url: '/api/ktt_gameplay/giveaway/calc_giveaway_goods',
    $c: true,
    $s: true,
    $e: true
};
exports.F = {
    url: '/api/ktt_group/activity/group/start',
    $c: true,
    $s: true
};
exports.O = {
    url: '/api/ktt/papeete/help_sell/ranklist',
    method: 'GET',
    $c: true,
    $e: true
};
exports.y = {
    url: '/api/ktt_group/activity_operate/hide',
    $s: true,
    $c: true
};
exports.B = {
    url: '/api/ktt_group/activity_operate/stop',
    $s: true,
    $c: true
};
exports.l = {
    url: '/api/ktt_gateway/kttshare/get/share/image/batch',
    $e: true,
    $c: true,
    $s: true
};
exports.a3 = {
    url: '/api/ktt_gateway/kttshare/get/timeline/share/activity/base',
    $c: true,
    auth: false
};
exports.m = {
    url: '/api/ktt_group/mall_coupon/coupon/send',
    $c: true
};
exports.k = {
    url: '/api/ktt_gateway/rec_help_sell/accept_rec_help_sell',
    method: 'POST',
    $c: true,
    $e: true
};
exports.q = {
    url: '/api/ktt_group/red_packet/input_method/query_red_packet_info',
    $c: true,
    $s: true
};
var { store: d = {} } = getApp();
var {
    main: { systemInfo: _ }
} = d.getState && d.getState();
var g = {
    jz() {
        var { menuLeft: t } = (0, s.H)();
        var { windowWidth: e = 375 } = _;
        var o = (0, s.ab)(e - t);
        this.setData({
            menuRightRpx: o
        });
    },
    jA() {
        var { isBookmarked: t } = this;
        var e = this.jB();
        if (e) {
            this.$impr({
                page_el_sn: t ? e.collectedSn : e.canCollectSn
            });
        }
    },
    jB() {
        var t = (0, s.k)(this, '$currentPage.pageProperties.page_name');
        return 'ktt_activity' === t
            ? {
                  collectedSn: 5628570,
                  canCollectSn: 5628009
              }
            : 'ktt_chaindetail' === t
            ? {
                  collectedSn: 5629155,
                  canCollectSn: 5629152
              }
            : void 0;
    },
    handleHeaderShowChange(t) {
        var { show: e } = (0, s.g)(t);
        this.setData({
            headerShown: e
        });
    },
    jC: (0, s._)(function () {
        var that = this;
        var { collectionActivityNo: e, isBookmarked: o } = that;
        var a = that.jB();
        that.$click({
            page_el_sn: o ? a.collectedSn : a.canCollectSn
        });
        (0, s.K)({
            type: 'collect_activity',
            tags: {
                collectActivity: o ? 'collect' : 'cancel'
            }
        });
        var r = {
            code: 'ACTIVITY_COLLECT',
            markNo: e
        };
        var i = o ? '/api/ktt_gateway/user/common/bookmark/cancel' : '/api/ktt_gateway/user/common/bookmark/add';
        var n = that.query ? that.query.shareUserNo : '';
        if (!o && n) {
            r.shareUserNo = n;
        }
        return (0, s.f)(
            that
                .$baseRequest({
                    url: i,
                    convertToCamel: true,
                    convertRequestToSnake: true,
                    noErrorToast: true,
                    data: r
                })
                .catch(s.e),
            function (a) {
                a && a.success
                    ? (that.$showToast({
                          title: o ? '已取消收藏' : '收藏成功！可在个人中心查看'
                      }),
                      that.setData({
                          isBookmarked: !o
                      }),
                      s.J.trigger(300, {
                          activityNo: e,
                          isBookmarked: !o
                      }))
                    : that.$showToast({
                          title: (a || {}).errorMsg || '操作失败，请稍后重试'
                      });
            }
        );
    })
};
var v =
    ((exports.b = (0, s.b$)({
        d: {
            headerShown: false
        },
        m: g
    })),
    {
        LIMIT: 0,
        SUCCESS: 1,
        HAS_ONGOING: 2
    });
var m = {};
var h = {
    status: a.A.NONE,
    showPopup: false,
    goodsInfo: null,
    targetAssistant: 0,
    assistMissionSn: ''
};
function y(e, o) {
    var { goodsName: a, goodsId: r, maxOnSaleNormalPrice: n, minOnSaleNormalPrice: p } = e || {};
    return {
        goodsName: a,
        fmtPrice: s.N.price(p || 0, 100),
        imgUrl: (0, i.g)(
            t(
                t({}, e),
                {},
                {
                    subActivityType: o
                }
            )
        ),
        goodsId: r,
        isOnePrice: p === n
    };
}
exports.a = (0, s.b$)({
    d: {
        ASSIST_STATUS: a.A,
        assistInfo: t({}, h)
    },
    m: {
        getAssistInfo() {
            var { collection_activity_no: e } = this.$query;
            if (e) {
                this.addTaskDependency(
                    this.$baseRequest({
                        url: '/api/ktt_gameplay/aid_buy/optimal/in_activity',
                        $c: true,
                        $e: true,
                        logFilter: s.kA,
                        data: {
                            activity_no: e
                        }
                    })
                        .then((e) => {
                            var { result: o } = e;
                            if (o && (0, s.k)(o, 'aidBuyDetail.status')) {
                                var {
                                    aidBuyDetail: r,
                                    aidBuyDetail: {
                                        initiatorUserInfo: { avatar: i },
                                        batchDiscountAmount: n,
                                        status: p
                                    },
                                    goodsInfo: c,
                                    goodsInfo: { goodsName: l, picUrlList: u, minOnSaleNormalPrice: d, ownerGroupQrCode: _ }
                                } = o;
                                var g = p === a.A.CAN_REDEEM;
                                if (g) {
                                    this.addTask('facePopup');
                                }
                                this.setData({
                                    assistInfo: t(
                                        t({}, r),
                                        {},
                                        {
                                            showPopup: g,
                                            avatar: i,
                                            ownerGroupQrCode: _,
                                            helpPriceYuan: s.N.price(Math.max(d - n, 1), 100),
                                            discountYuan: s.N.price(n, 100),
                                            goodsInfo: t(
                                                t({}, c),
                                                {},
                                                {
                                                    imgUrl: u[0] || (0, s.ed)(),
                                                    goodsName: l,
                                                    originMinPriceYuan: s.N.price(d, 100)
                                                }
                                            )
                                        }
                                    )
                                });
                            } else {
                                this.setData({
                                    assistInfo: t({}, h)
                                });
                            }
                        })
                        .catch((t) => {
                            this.$error({
                                e: t,
                                msg: 'optimalIn_activity fail'
                            });
                        })
                );
            }
        },
        jD: (0, s._)(function (e) {
            var that = this;
            var { point: r, goodsId: i, assistInfo: n } = (0, s.g)(e);
            var {
                assistInfo: { goodsInfo: p }
            } = that;
            if (!m.RedeemReward) {
                var c = '';
                var { assistMissionSn: l } = n;
                m.redeemRewardLock = true;
                (0, s.i)();
                return (0, s.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gameplay/aid_buy/redeem/reward',
                            $c: true,
                            data: {
                                assist_mission_sn: l
                            }
                        })
                        .then((e) => {
                            var { result: s } = e;
                            if (s) {
                                var { redeemStatus: l, couponInfo: u } = s;
                                var d = {};
                                1 === l
                                    ? Object.assign(d, {
                                          status: a.A.CAN_USE_COUPON,
                                          couponInfo: u
                                      })
                                    : 3 === l
                                    ? Object.assign(d, {
                                          status: a.A.NONE
                                      })
                                    : (c = '活动太火爆了，请稍后再试');
                                c ||
                                    (p.goodsId === i &&
                                        that.setData({
                                            assistInfo: t(t({}, that.assistInfo), d)
                                        }),
                                    that.activityComponent &&
                                        that.activityComponent.updateGoods(
                                            {
                                                goodsId: i
                                            },
                                            {
                                                assistInfo: t(t({}, n), d),
                                                isAssist: d.status !== a.A.NONE
                                            }
                                        ),
                                    1 === l &&
                                        that.jG({
                                            point: r,
                                            goodsId: i
                                        }));
                            } else {
                                c = '活动太火爆了，请稍后再试';
                            }
                        })
                        .catch((t) => {
                            that.$error({
                                e: t,
                                msg: 'redeemReward fail'
                            });
                        }),
                    function () {
                        m.redeemRewardLock = false;
                        c
                            ? (that.$showToast({
                                  title: c
                              }),
                              that.handleGoodsReload())
                            : (0, s.j)();
                    }
                );
            }
        }),
        jE(e) {
            var { assistInfo: o } = (0, s.g)(e);
            this.setData({
                assistInfo: t({}, o)
            });
            this.jH();
        },
        jF() {
            this.setData({
                'assistInfo.showPopup': false
            });
        },
        jG(t) {
            var { point: e, goodsId: o } = void 0 === t ? {} : t;
            if (this.activityComponent) {
                this.activityComponent.handleAssistAdd({
                    detail: {
                        goodsId: o,
                        point: e
                    }
                });
            }
            this.setData({
                'assistInfo.showPopup': false
            });
        },
        jH: (0, s._)(function () {
            var that = this;
            var {
                assistInfo: o,
                assistInfo: {
                    status: r,
                    goodsInfo: i,
                    goodsInfo: { goodsId: n }
                },
                collectionActivityNo: p
            } = that;
            return (0, s.D)(function () {
                if (r === a.A.NOT_START) {
                    (0, s.i)();
                    return (0, s.a8)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gameplay/aid_buy/assist/mission/open',
                                $c: true,
                                data: {
                                    activity_no: p,
                                    goods_id: n
                                }
                            })
                            .then((a) => {
                                var { result: { openStatus: r, aidBuyDetail: n } = {} } = a;
                                var p = (0, s.dB)(t(t({}, o), n));
                                [v.SUCCESS, v.HAS_ONGOING].indexOf(r) > -1
                                    ? (that.activityComponent &&
                                          that.activityComponent.updateGoods(i, {
                                              assistInfo: p
                                          }),
                                      that.setData({
                                          assistInfo: p
                                      }),
                                      that.jI({
                                          assistInfo: p
                                      }),
                                      (0, s.j)(),
                                      r === v.HAS_ONGOING &&
                                          that.$showToast({
                                              title: '已经在助力活动中，快去邀请好友吧~'
                                          }))
                                    : that.$showToast({
                                          title: '活动太火爆了，请稍后再试~'
                                      });
                            })
                            .catch((t) => {
                                that.$error({
                                    e: t,
                                    msg: 'assist_mission_open fail'
                                });
                            })
                    );
                }
                that.jI({
                    assistInfo: that.assistInfo
                });
            });
        }),
        jI: (0, s._)(function (t) {
            var {
                assistInfo: {
                    assistMissionSn: e,
                    goodsInfo: { goodsId: o }
                }
            } = t;
            var that = this;
            var { collectionActivityNo: r } = that;
            that.setData({
                'assistInfo.showPopup': true
            });
            return (0, s.D)(function () {
                if (that.assistMissionSn !== e) {
                    that.$prepareShare(
                        {
                            card: {
                                imageUrl: s.et,
                                title: '帮我点一下，我正在领取超低价购买的资格哦~',
                                path: s.L.activity,
                                params: {
                                    collection_activity_no: r,
                                    assist_mission_sn: e
                                },
                                trackShareStatus: 'failure'
                            },
                            config: {
                                isServerRender: true
                            },
                            poster: {
                                shareScene: 25,
                                goodsId: o,
                                dataOnly: 0,
                                collectionActivityNo: r,
                                transparentParams: {
                                    collection_activity_no: r,
                                    assist_mission_sn: e
                                }
                            }
                        },
                        s.gn.assistStart
                    );
                    return (0, s.a8)(
                        that
                            .$generalShareTicket({
                                data: {
                                    shareScene: 25,
                                    collectionActivityNo: r,
                                    goodsId: o
                                }
                            })
                            .then((t) => {
                                var { result: i } = t;
                                if (i) {
                                    that.$prepareShare(
                                        {
                                            card: {
                                                title: i && i.shareText,
                                                imageUrl: i && i.imageUrl,
                                                path: s.L.activity,
                                                params: {
                                                    collection_activity_no: r,
                                                    assist_mission_sn: e
                                                },
                                                trackShareStatus: 'success'
                                            },
                                            config: {
                                                isServerRender: true
                                            },
                                            poster: {
                                                shareScene: 25,
                                                goodsId: o,
                                                dataOnly: 0,
                                                collectionActivityNo: r,
                                                transparentParams: {
                                                    collection_activity_no: r,
                                                    assist_mission_sn: e
                                                }
                                            }
                                        },
                                        s.gn.assistStart
                                    );
                                    that.assistMissionSn = e;
                                }
                            })
                            .catch((t) => {
                                that.$error({
                                    e: t,
                                    msg: 'generalShareTicket ASSIST_SHARE fail'
                                });
                            })
                    );
                }
            });
        }),
        jJ() {
            var {
                assistInfo: t,
                assistInfo: {
                    status: e,
                    goodsInfo: { goodsId: o }
                }
            } = this;
            return e === a.A.CAN_USE_COUPON
                ? this.jG({
                      goodsId: o
                  })
                : e === a.A.CAN_REDEEM
                ? this.jD({
                      detail: {
                          assistInfo: t,
                          goodsId: o
                      }
                  })
                : e === a.A.NONE
                ? this.jF()
                : ((0, s.y)({
                      page_el_sn: 3767101
                  }),
                  this.jF(),
                  void this.$showShare(s.gn.assistStart));
        },
        jK() {
            this.setData({
                'assistInfo.status': a.A.NONE
            });
        }
    }
});
exports.t = (0, s.b$)({
    d: {},
    m: {
        jL: (t) => (t || []).map((t) => y(t))
    }
});
var { store: x = {} } = getApp();
var {
    main: { systemInfo: S }
} = x.getState && x.getState();
var f =
    ((exports.i = (0, s.b$)({
        d: {},
        m: {
            jM(t, e) {
                if (void 0 === t) {
                    t = [];
                }
                var o = 0;
                var a = [];
                var r = (t || [])
                    .filter((t) => t && 'object' == typeof t)
                    .map(
                        (t) => (
                            t.type === n.M.POSTER
                                ? (o += S.windowWidth || 0)
                                : t.type === n.M.THUMBNAIL
                                ? (o += (0, s.I)(224 * Math.ceil(((0, s.k)(t, 'content.length') || 0) / 3)))
                                : t.type === n.M.DESCRIBE
                                ? (t.content || '').split('\n').forEach((t) => {
                                      o += (0, s.I)(56 * Math.ceil(t.length / 22 || 1));
                                  })
                                : t.type === n.M.VIDEO
                                ? (o += (0, s.I)(470))
                                : t.type === n.M.PROMISE_CARD && (t.previewContent = (0, p.g)(t.content)),
                            Object.keys(t || {}).reduce((e, o) => ([''].includes(t[o]) || (e[o] = t[o]), e), {})
                        )
                    );
                if (e === s.S.COMMUNITY_PUBLIC) {
                    a = r.filter((t) => t.type === n.M.FANS_CARD);
                    r = r.filter((t) => t.type !== n.M.FANS_CARD);
                    o += Math.ceil(a.length / 3) * (0, s.I)(200);
                }
                return {
                    h: o,
                    fmtImageTextVos: r,
                    captainQrcodeList: a
                };
            }
        }
    })),
    (exports.s = (0, s.b$)({
        d: {},
        m: {
            settleShareQuery(e) {
                var { from: o = u.FAVOR, isShare: a, collectionActivityNo: r } = e;
                var i = {
                    collection_activity_no: r,
                    from: o,
                    is_share_authorize: !!a
                };
                this.$infoByBatch({
                    msg: o + ' copy url',
                    data: t({}, i)
                });
                return {
                    query: (0, s.j_)(i)
                };
            },
            jN(t) {
                var { SDKVersion: e } = (0, s.b4)();
                if ((0, s.aK)(e, '2.14.3') >= 0) {
                    var { isShare: o, collectionActivityNo: a } = t;
                    uni.onCopyUrl(() => {
                        var t = {
                            from: u.COPY_URL,
                            isShare: o,
                            collectionActivityNo: a
                        };
                        this.$info({
                            msg: 'onCopyUrl__',
                            data: {}
                        });
                        return this.settleShareQuery(t);
                    });
                }
            }
        }
    })),
    (exports.C = {
        CAN: 1,
        CANT: 0
    }),
    (exports.c = {
        TIME: 1,
        LIKE: 2
    }));
var I = (exports.d = {
    ALL: 1,
    PART: 2
});
var k = (exports.e = {
    NORMAL: 2,
    SPECIAL: 3
});
exports.a0 = e(e({}, I.ALL, '所有人'), I.PART, '跟团人');
exports.$ = e(e({}, f.TIME, '时间'), f.LIKE, '点赞数');
exports.a1 = e(e({}, k.NORMAL, '通用'), k.SPECIAL, '个性化');
exports.E = {
    BE_SHIELD_ERROR_CODE: 5,
    C_CAPTAIN_FORBIDEND: 41005,
    B_CAPTAIN_FORBIDEND: 41009
};
var $ = (exports.J = {
    DETAIL: 1,
    GOODS: 2,
    POST_ORDER: 3,
    ORDER_LIST: 4,
    REC_FEEDS: 5
});
var E =
    ((exports.H = [
        {
            label: '详情',
            value: $.DETAIL,
            visible: true
        },
        {
            label: '商品',
            value: $.GOODS,
            visible: true
        },
        {
            label: '晒单',
            value: $.POST_ORDER,
            visible: false
        },
        {
            label: '跟团记录',
            value: $.ORDER_LIST,
            visible: true
        },
        {
            label: '好团推荐',
            value: $.REC_FEEDS,
            visible: false
        }
    ]),
    (t) => (e) => {
        var o;
        return null === (o = e.activity) || void 0 === o ? void 0 : o.bottomWidgetState[t];
    });
var b = (exports.v = (0, l.createSelector)(E('liveInfo'), (t) => 1 === (null == t ? void 0 : t.status)));
var A =
    ((exports.T = (0, l.createSelector)(E('goodsMaxPrice'), (t) => t)),
    (exports.U = (0, l.createSelector)(E('goodsMinPrice'), (t) => t)),
    (exports.V = (0, l.createSelector)(E('goodsPicList'), (t) => t)),
    (exports.R = (0, l.createSelector)(b, E('showVideoWidget'), (t, e) => !t && e)),
    (exports.Q = (0, l.createSelector)(b, E('showVideoWidget'), E('videoWindowShowed'), (t, e, o) => void 0 !== e && !t && !e && !o)),
    (exports.r = (0, c.c)({
        name: 'activity',
        initialState: {
            bottomWidgetState: {
                videoWindowShowed: false
            }
        },
        reducers: {
            setBottomWidgetState(e, o) {
                e.bottomWidgetState = t(t({}, e.bottomWidgetState), o.payload);
            }
        }
    })));
var N =
    ((exports.x = A.makeActions),
    {
        data: {
            kttFontScale: 1
        },
        methods: {
            initFontScale() {
                var t = Number((0, s.aF)(() => uni.getStorageSync('ktt-font-scale'), 0));
                if (t && t >= 1) {
                    this.setData({
                        kttFontScale: t
                    });
                }
            },
            bj(t) {
                this.setData({
                    kttFontScale: t
                });
                uni.setStorageSync('ktt-font-scale', t);
            },
            enlargeFontScale() {
                this.bj(1.5);
            },
            resetFontScale() {
                this.bj(1);
            }
        }
    });
exports.f = (0, s.b$)(
    t(
        t({}, N),
        {},
        {
            pageLifetimes: {
                show() {
                    this.initFontScale();
                }
            }
        }
    )
);
exports.a7 = t(
    {
        data: N.data
    },
    N.methods
);
exports.W = (0, s.b$)({
    d: {},
    m: {
        j2() {
            var t;
            var e;
            var o;
            this.$click({
                page_el_sn: 8673849
            });
            var { hasLogin: a, isForward: r, organizer: i, roomId: n } = this;
            a
                ? r &&
                  (n
                      ? 'tuan_live_user' ===
                        (null === (o = null === (e = null === (t = this.$currentPage) || void 0 === t ? void 0 : t.$referPage) || void 0 === e ? void 0 : e.pageProperties) ||
                        void 0 === o
                            ? void 0
                            : o.page_name)
                          ? (0, s.dy)()
                          : (0, s.O)({
                                url: s.L.liveRoom,
                                params: {
                                    roomId: n
                                }
                            })
                      : ((0, s.kx)() || (0, s.ae)()) === i.userNo
                      ? (0, s.bk)({
                            url: s.L.personal
                        })
                      : (this.$emit('handleSubscribeStatus'),
                        (0, s.O)({
                            url: s.L.captain,
                            params: {
                                user_no: i.userNo
                            }
                        })))
                : this.$emit('login', {
                      detail: {
                          scene: 'gotoCaptain'
                      }
                  });
        }
    }
});
