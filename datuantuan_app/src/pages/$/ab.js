Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.s = exports.m = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../@babel/runtime/a');
var i = require('../../c');
var r = t(t(t(t({}, i.gU.INFORM_ALL, 0), i.gU.INFORM_HELPSELLER, 1), i.gU.INFORM_NORMAL_MEMBER, 2), i.gU.NO_INFORM, 3);
var o = {
    DETAIL: 0,
    CREATE: 1,
    LIST: 2
};
var n = t(t(t({}, o.CREATE, 'create'), o.DETAIL, 'chainDetail'), o.LIST, 'liveTool');
var a = {
    ENTRY_TYPE: o,
    ENTRY_TYPE_TEXT_MAP: n
};
var s = {
    _handleCreateLiveShow: (0, i._)(function (e) {
        if (void 0 === e) {
            e = {};
        }
        var that = this;
        var { activityNoList: a, title: s, image: u, informType: c, entryType: l } = e;
        var f = r[c] || 0;
        if ([o.CREATE, o.DETAIL].includes(l)) {
            f = 0;
        }
        (0, i.K)({
            type: 'start_live',
            tags: {
                startLive: n[l],
                pushType: f
            }
        });
        return (0, i.o)(
            function () {
                return (0, i.f)(
                    that.$baseRequest({
                        url: '/api/ktt_group/live_show/create_live_show_config',
                        $c: true,
                        $e: true,
                        data: {
                            cover: u,
                            title: s,
                            list_style: 1,
                            push_type: f,
                            activity_no_list: a,
                            entry_type: l
                        }
                    }),
                    function (e) {
                        return (null == e ? void 0 : e.result) || {};
                    }
                );
            },
            function (e) {
                return (0, i.d)(
                    function () {
                        if (410001 === e.errorCode) {
                            return (0, i.f)(
                                (0, i.eQ)({
                                    content: '完成实名后可继续开播',
                                    cancelText: '取消',
                                    confirmText: '去完成'
                                }),
                                function (e) {
                                    if (e.confirm) {
                                        (0, i.O)({
                                            url: i.L.finance
                                        });
                                    }
                                }
                            );
                        }
                        that.$showToast({
                            title: e.errorMsg || '请稍后重试'
                        });
                    },
                    function () {
                        return {};
                    }
                );
            }
        );
    }),
    _prapareLive: (0, i._)(function () {
        var that = this;
        return (0, i.f)(
            (0, i.cg)().catch(() => {
                (0, i.j)();
                that.$showToast({
                    title: '系统繁忙，请稍后尝试开播',
                    icon: 'none'
                });
            }),
            function (e) {
                return e || {};
            }
        );
    }),
    _startToLivePush: (0, i._)(function (t) {
        var { image: r, title: o, externalSourceId: n, showId: a, roomId: s, isReload: u = false, isContinue: c } = void 0 === t ? {} : t;
        var that = this;
        return (0, i.f)(
            (0, i.ch)({
                image: r,
                title: o,
                externalSourceId: n,
                showId: a
            }).catch((e) => {
                that.$showToast({
                    title: e.msg,
                    icon: 'none'
                });
            }),
            function (t) {
                (0, i.j)();
                (0, i.K)({
                    type: 'start_live',
                    tags: {
                        startLive: 'all'
                    }
                });
                if (t) {
                    i.J.cancel(71);
                    i.J.trigger(71, {
                        showInfo: e(
                            e({}, t),
                            {},
                            {
                                roomId: s
                            }
                        ),
                        externalSourceId: n,
                        liveImage: r,
                        title: o,
                        isContinue: c
                    });
                    u
                        ? (0, i.dz)({
                              url: i.L.livePush
                          })
                        : (0, i.O)({
                              url: i.L.livePush
                          });
                }
            }
        );
    }),
    _cd: (0, i._)(function (e) {
        if (void 0 === e) {
            e = {};
        }
        var that = this;
        var { image: r, title: o, externalSourceId: n, showId: a, needBackLive: s } = e;
        (0, i.i)({
            title: '加载中',
            mask: true
        });
        return (0, i.f)(that._prapareLive(), function (e) {
            var { info: u } = e;
            var { showInfoNow: c, roomId: l } = u || {};
            var f = {
                image: r,
                title: o,
                externalSourceId: n,
                showId: a,
                roomId: l,
                isReload: true,
                isContinue: s
            };
            return (function () {
                if (c) {
                    (0, i.j)();
                    return s
                        ? void that._startToLivePush(f)
                        : (0, i.f)(
                              that.$showModal({
                                  content: '您有一场直播未结束，是否重新创建新的直播',
                                  cancelText: '取消',
                                  confirmText: '重新开播'
                              }),
                              function (e) {
                                  return (0, i.D)(function () {
                                      if (e.confirm) {
                                          return (0, i.f)(
                                              (0, i.ci)({
                                                  showId: c.showId
                                              }).catch(() => {}),
                                              function () {
                                                  that._startToLivePush(f);
                                              }
                                          );
                                      }
                                  });
                              }
                          );
                }
                that._startToLivePush(f);
            })();
        });
    }),
    ce: (0, i._)(function (e) {
        var that = this;
        var { title: r, image: n, informType: a, activityNoList: s, entryType: u = o.CREATE } = e || {};
        return (0, i.f)(
            that._handleCreateLiveShow({
                activityNoList: s,
                title: r,
                image: n,
                informType: a,
                entryType: u
            }),
            function (e) {
                var { externalSourceId: i, kttShowId: o } = e || {};
                if (i) {
                    that._cd({
                        title: r,
                        image: n,
                        externalSourceId: i,
                        showId: o || ''
                    });
                }
            }
        );
    })
};
exports.s = (0, i.b$)({
    m: s,
    d: a
});
exports.m = e(
    e({}, s),
    {},
    {
        data: a
    }
);
