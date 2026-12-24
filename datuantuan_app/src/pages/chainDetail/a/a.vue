<template>
    <view>
        <v @tap.native="start" class="g8- external-class" v-if="allow"></v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var t = require('../../../c');
var e = require('../../$/ab');
(0, t.p)({
    b: [t.cb, e.s],
    externalClasses: ['external-class'],
    p: {
        collectionActivityNo: [0, ''],
        title: [0, ''],
        cover: [0, ''],
        canTransform: [2, false],
        informType: [1, 0],
        userInfo: [3, {}]
    },
    d: {
        allow: false
    },
    lifetimes: {
        attached: (0, t._)(function () {
            var that = this;
            return (0, t.f)((0, t.k4)().catch(t.e), function (i) {
                var { flatList: n } = i || {};
                var r = (n || []).some((t) => 3 === t.type && t.can);
                that.s({
                    allow: r
                });
                if (r) {
                    that.t('fixedIconShow', {
                        liveShow: true
                    });
                }
                that.start = (0, t.bX)(that.start, 1000);
            });
        })
    },
    m: {
        start() {
            if (this.canTransform) {
                this.s({
                    canTransform: false
                });
            } else {
                (0, t.y)({
                    page_el_sn: t.a1.startLiveIconEle
                });
                this.auth();
            }
        },
        authPassed() {
            this.prepare();
        },
        prepare: (0, t._)(function () {
            var that = this;
            if (!that.submiting) {
                that.submiting = true;
                (0, t.i)({
                    title: '加载中',
                    mask: true
                });
                return (0, t.f)(that._prapareLive(), function (i) {
                    var { info: n } = i;
                    var { title: r, cover: o, collectionActivityNo: a } = that;
                    var { showInfoNow: c, roomId: s } = n || {};
                    var { image: u, title: l, externalSourceId: f, showId: d } = c || {};
                    var m = that.ac0(o || u);
                    var h = r || l || '快来看我直播吧';
                    (0, t.j)();
                    return (0, t.D)(function () {
                        return c
                            ? (0, t.f)(
                                  that.$showModal({
                                      title: '您有一场直播未结束，是否为您续播？',
                                      cancelText: '重新开播',
                                      confirmText: '续播',
                                      isInPage: true
                                  }),
                                  function (i) {
                                      return (0, t.D)(function () {
                                          return i.confirm
                                              ? (0, t.f)(
                                                    that.started({
                                                        image: u || m,
                                                        title: l || h,
                                                        showId: d,
                                                        externalSourceId: f,
                                                        roomId: s,
                                                        isContinue: true
                                                    }),
                                                    function () {
                                                        that.submiting = false;
                                                        (0, t.K)({
                                                            type: 'start_live',
                                                            tags: {
                                                                startLive: 'continue'
                                                            }
                                                        });
                                                    }
                                                )
                                              : (0, t.n)(
                                                    (0, t.o)(function () {
                                                        return (0, t.a8)(
                                                            (0, t.ci)({
                                                                showId: d
                                                            })
                                                        );
                                                    }, t.q),
                                                    function () {
                                                        return (0, t.f)(
                                                            that.started({
                                                                image: m,
                                                                title: h,
                                                                collectionActivityNo: a,
                                                                roomId: s
                                                            }),
                                                            function () {
                                                                that.submiting = false;
                                                            }
                                                        );
                                                    }
                                                );
                                      });
                                  }
                              )
                            : (0, t.f)(
                                  that.$showModal({
                                      title: '开启直播带货，赚钱快又多',
                                      content: '倡导绿色直播，严禁任何违法违规等不良行为',
                                      cancelText: '再想想',
                                      confirmText: '确认开播',
                                      isInPage: true
                                  }),
                                  function (i) {
                                      return (0, t.d)(
                                          function () {
                                              if (i.confirm) {
                                                  (0, t.y)({
                                                      page_el_sn: t.a1.confirmStartLiveBtnEle
                                                  });
                                                  return (0, t.a8)(
                                                      that.started({
                                                          image: m,
                                                          title: h,
                                                          collectionActivityNo: a,
                                                          roomId: s
                                                      })
                                                  );
                                              }
                                          },
                                          function () {
                                              if (i.cancel) {
                                                  (0, t.y)({
                                                      page_el_sn: t.a1.cancleStartLiveBtnEle
                                                  });
                                              }
                                              that.submiting = false;
                                          }
                                      );
                                  }
                              );
                    });
                });
            }
        }),
        ac0: function (e) {
            if (void 0 === e) {
                e = '';
            }
            return e && (0, t.k2)(e) === t.k3.TENCENT ? e : '';
        },
        started: (0, t._)(function (e) {
            var i = false;
            var that = this;
            var { collectionActivityNo: r, roomId: o, title: a, image: c, isContinue: s = false } = e || {};
            var { showId: u, externalSourceId: l } = e || {};
            return (0, t.d)(
                function () {
                    if (r) {
                        var { informType: e } = that;
                        return (0, t.f)(
                            that
                                ._handleCreateLiveShow({
                                    activityNoList: [r],
                                    informType: e,
                                    title: a,
                                    image: c,
                                    entryType: (that.ENTRY_TYPE || {}).DETAIL
                                })
                                .catch(t.e),
                            function (t) {
                                if (!(t = t || {}).externalSourceId) {
                                    that.submiting = false;
                                    return void (i = true);
                                }
                                u = t.kttShowId || '';
                                l = t.externalSourceId;
                            }
                        );
                    }
                },
                function (t) {
                    if (i) {
                        return t;
                    }
                    that.submiting = false;
                    that._startToLivePush({
                        image: c,
                        title: a,
                        externalSourceId: l,
                        showId: u,
                        roomId: o,
                        isContinue: s
                    });
                }
            );
        })
    }
});
</script>
<style>
.g8- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c302.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    width: 108rpx;
}
</style>
