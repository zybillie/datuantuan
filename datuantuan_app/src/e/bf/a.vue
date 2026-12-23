<template>
    <view>
        <v @tap.native="handleFollow">
            <slot></slot>
        </v>
        <cd
            @changeSubscribeGuide="changeSubscribeGuide($event, { tagId: 'subscribeGuideV2' })"
            @subscribe="o2($event, { tagId: 'subscribeGuideV2' })"
            @subscribeInfo="handleSubscribeInfo($event, { tagId: 'subscribeGuideV2' })"
            :bizData="subscribeBizData"
            :followTemplateData="followTemplateData"
            id="subscribeGuideV2"
            :imgSrc="SUBSCRIBE_GIF_MAP.NEW"
            :scene="subscribeScene"
            :templateName="useExternal === '0' ? 'feedsMinaSub' : ''"
            title="点击「允许」，以后不再询问"
            :trigger="triggerSubscribe"
            :useExternal="useExternal"
        ></cd>
        <v @touchmove.native.stop.prevent="emptyFunction" :class="'zy ' + (showSubscribeGuidePanel ? 'h4' : '')">
            <v @tap.native.stop.prevent="switchGuidePanel" class="h5">
                <v @tap.native.stop.prevent="emptyFunction">
                    <g lazyLoad externalClass="ih" mode="widthFix" :src="imgUtil.getCDNImgURL('wx/0388')"></g>
                    <button @tap.stop.prevent="goToSetting" class="b-" style="width: 512rpx">去设置</button>
                </v>
            </v>
        </v>
        <ce @emitter="o0" :depsAry="[hasFollow, lockSubStatusVal]" :keyIdxJSON="keyIdxJSON"></ce>
    </view>
</template>

<script>
import cd from '../../d/p/a';
import g from '../bz/d';
import ce from '../cn/a';
import __wtu_imp_a from '../bv/e';
var t = require('../../@babel/runtime/w');
var e = require('../../c');
var { width: s, left: i, top: a, height: o } = (0, e.dE)();
(0, e.p)({
    b: [e.v, e.dF],
    p: {
        isFollow: [
            2,
            false,
            function (t) {
                if (t !== this.hasFollow) {
                    this.s({
                        hasFollow: t
                    });
                }
            }
        ],
        userNo: [
            0,
            '',
            function (t) {
                if (t) {
                    this.s({
                        subscribeBizData: {
                            groupUserNo: t
                        }
                    });
                }
            }
        ],
        followTrackingEle: [1, 0],
        onlyOnce: [2, false],
        autoFollow: [
            2,
            false,
            function (t) {
                if (t) {
                    this._bJ();
                }
            }
        ],
        needPendingAfterFollow: [2, false],
        activityNo: [0, ''],
        refSubCodeNo: [0, ''],
        locationSubscribeMessage: [2, false],
        followTemplateData: [3, {}],
        useExternal: [0, ''],
        loadCaptainInfoFinish: [
            2,
            false,
            function (t) {
                if (t) {
                    this._bJ();
                }
            }
        ],
        showModalToast: [2, false]
    },
    d: {
        arrowPos: {
            top: a + o + 6,
            left: s / 4 + i
        },
        hasFollow: false,
        triggerSubscribe: false,
        subscribeScene: 'follow',
        SUBSCRIBE_GIF_MAP: e.cy,
        showSubscribeGuidePanel: false,
        keyIdxJSON: '{"hasFollow":0,"lockSubStatusVal":1}'
    },
    curFollowStatus: false,
    isAfterInitFunc: false,
    subscribeComp: null,
    templateList: [],
    requestSubscribeCnt: 1,
    lifetimes: {
        created() {
            this.requestSubscribeCnt = 1;
        }
    },
    m: {
        handleFollow() {
            var { onlyOnce: t, locationSubscribeMessage: s, SUBSCRIBE_STATUS: i, userNo: a } = this;
            var {
                biz: { lockSubStatus: o, lockSubStatusVal: l }
            } = e.aR.getState && e.aR.getState();
            var { hasFollow: u } = this;
            if (s) {
                u = u && l === i.ACCEPT;
                if (void 0 === o) {
                    u = this.curFollowStatus;
                }
            }
            (u && t) ||
                (u
                    ? (this.o1(), a && (0, e.cr)(a))
                    : s
                    ? o
                        ? l === i.ACCEPT
                            ? this.triggerSubscribe()
                            : this.switchGuidePanel()
                        : this.triggerSubscribe()
                    : this.handleAddSubscribe());
        },
        emptyFunction() {},
        o0(t) {
            var { hasFollow: s, lockSubStatusVal: i } = (0, e.g)(t);
            this.curFollowStatus = s && i === this.SUBSCRIBE_STATUS.ACCEPT;
        },
        switchGuidePanel() {
            var t;
            var s;
            var i;
            var a = !this.showSubscribeGuidePanel;
            this.t('changeSubscribeGuide', {
                showSubscribeGuide: a
            });
            this.s({
                showSubscribeGuidePanel: a
            });
            a
                ? (null === (t = this.$currentPage) || void 0 === t || t.$eventChannel.cancel(352),
                  null === (s = this.$currentPage) ||
                      void 0 === s ||
                      s.$eventChannel.once(352, () => {
                          var { showSubscribeGuidePanel: t, isFollow: e, showModalToast: s } = this;
                          if (t) {
                              this.t('updateLockSubStatus', {
                                  isFollow: true
                              });
                              e
                                  ? (s ||
                                        this.$showToast({
                                            title: '订阅成功'
                                        }),
                                    this.t('onSubscribeChange', {
                                        isFollow: true,
                                        showModalToast: s
                                    }))
                                  : this.handleAddSubscribe();
                              this.switchGuidePanel();
                          }
                      }),
                  this.$impr({
                      page_el_sn: e.dG.resubscribeGuidePanelBlock
                  }))
                : null === (i = this.$currentPage) || void 0 === i || i.$eventChannel.cancel(352);
        },
        _bJ() {
            if (this.autoFollow && !this.hasFollow && this.userNo && this.loadCaptainInfoFinish && !this.isAfterInitFunc) {
                this.handleAddSubscribe(0);
                this.isAfterInitFunc = true;
            }
        },
        handleAddSubscribe(s) {
            var { userNo: i, followTrackingEle: a, refSubCodeNo: o, showModalToast: l } = this;
            if (a) {
                (0, e.y)({
                    page_el_sn: a
                });
            }
            if (i) {
                var u = {
                    user_no: i,
                    type: 1
                };
                if (o) {
                    u.refSubCodeNo = o;
                }
                var r = 0 === s;
                if (r) {
                    u.subscribe_scene = s;
                }
                (0, e.b)(
                    t(
                        t({}, e.z),
                        {},
                        {
                            noErrorToast: r,
                            data: u
                        }
                    )
                )
                    .then(() => {
                        this.s({
                            hasFollow: true
                        });
                        l ||
                            this.$showToast({
                                title: '订阅成功'
                            });
                        this.t('onSubscribeChange', {
                            isFollow: true,
                            isAuto: 0 === s,
                            showModalToast: l
                        });
                    })
                    .catch((t) => {
                        var { errorCode: e } = t || {};
                        if (900001 === e) {
                            this.$info({
                                e: t,
                                msg: 'invite auto subscribe fail'
                            });
                        }
                    });
            }
        },
        o1() {
            var { userNo: s } = this;
            if (s) {
                (0, e.b)(
                    t(
                        t({}, e.z),
                        {},
                        {
                            data: {
                                user_no: s,
                                type: 2
                            }
                        }
                    )
                )
                    .then(() => {
                        this.s({
                            hasFollow: false
                        });
                        this.t('onSubscribeChange', {
                            isFollow: false
                        });
                        this.showToast('已退订');
                    })
                    .catch(e.e);
            }
        },
        showToast(t) {
            (0, e.h)({
                title: t,
                icon: 'none'
            });
        },
        o2: (0, e._)(function (s) {
            var that = this;
            var { SUBSCRIBE_STATUS: a } = that;
            var { action: o, statusMap: l, allAuth: u } = (0, e.g)(s);
            var {
                biz: { lockSubStatus: r, lockSubStatusVal: c }
            } = e.aR.getState && e.aR.getState();
            return ['error', 'allAuthReject', 'allAuth', 'mainSwitchOff'].includes(o)
                ? ('error' !== o ||
                      r ||
                      (e.aR.dispatch((0, e.bo)(true)),
                      e.aR.dispatch((0, e.bp)(a.ACCEPT)),
                      that.t('updateLockSubStatus', {
                          action: o
                      })),
                  'allAuthReject' === o || c !== a.ACCEPT
                      ? void (that.showSubscribeGuidePanel || that.switchGuidePanel())
                      : void (that.isFollow
                            ? that.t('onSubscribeChange', {
                                  isFollow: true
                              })
                            : that.handleAddSubscribe()))
                : (function () {
                      if ('success' === o && !u) {
                          return (function () {
                              if (!r) {
                                  (0, e.by)();
                                  if (!that.templateList) {
                                      return;
                                  }
                                  return (0, e.f)((0, e.F)(that.templateList), function (s) {
                                      var { allAuth: o, allAccept: u, allReject: r, startActivityAllAccept: c } = s;
                                      that.$click({
                                          page_el_sn: e.dG.accept,
                                          extParams: t(
                                              {
                                                  scene: that.subscribeScene,
                                                  is_show: true,
                                                  all_auth: o,
                                                  all_accept: u,
                                                  all_reject: r,
                                                  templateLen: that.templateList.length
                                              },
                                              l
                                          )
                                      });
                                      (0, e.K)({
                                          type: 'captain_subscribe_message',
                                          tags: {
                                              allAuth: o,
                                              allReject: r,
                                              allAccept: u
                                          }
                                      });
                                      if (!o) {
                                          that.requestSubscribeCnt++;
                                          var n = that.getSubscribeMsgComp();
                                          if (n) {
                                              n.resetTemplateCnt();
                                          }
                                          return that.$showToast({
                                              title: '订阅失败'
                                          });
                                      }
                                      e.aR.dispatch((0, e.bo)(true));
                                      if (!c) {
                                          e.aR.dispatch((0, e.bp)(a.REJECT));
                                          return that.$showToast({
                                              title: '订阅失败'
                                          });
                                      }
                                      var { isFollow: h } = that;
                                      e.aR.dispatch((0, e.bp)(a.ACCEPT));
                                      that.t('updateLockSubStatus', {
                                          isFollow: true
                                      });
                                      h
                                          ? that.t('onSubscribeChange', {
                                                isFollow: true
                                            })
                                          : that.handleAddSubscribe();
                                  });
                              }
                              that.handleAddSubscribe();
                          })();
                      }
                  })();
        }),
        handleSubscribeInfo(t) {
            var { templateList: s } = (0, e.g)(t);
            this.templateList = s;
        },
        getSubscribeMsgComp() {
            this.subscribeComp || (this.subscribeComp = this.zpSelectComponent('#subscribeGuideV2'));
            return this.subscribeComp;
        },
        changeSubscribeGuide(t) {
            var { showSubscribeGuide: s } = (0, e.g)(t);
            this.t('changeSubscribeGuide', {
                showSubscribeGuide: s
            });
        },
        triggerSubscribe() {
            this.s({
                triggerSubscribe: !this.triggerSubscribe
            });
        },
        goToSetting() {
            e.w.openSetting();
        }
    }
});
</script>
<style></style>
