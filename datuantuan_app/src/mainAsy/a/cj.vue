<template>
    <view>
        <cd
            @changeSubscribeGuide="changeSubscribeGuide($event, { tagId: 'subscribeGuideV2' })"
            @subscribe="o2($event, { tagId: 'subscribeGuideV2' })"
            @subscribeInfo="handleSubscribeInfo($event, { tagId: 'subscribeGuideV2' })"
            id="subscribeGuideV2"
            :imgSrc="unAuthGuideSrc"
            :scene="scene"
            :templateName="templateName"
            :title="unAuthGuideTitle"
            :trigger="triggerSubscribe"
            useExternal="0"
        ></cd>
        <v @touchmove.native.stop.prevent="emptyFunction" :class="'zy ' + (showSubscribeGuidePanel ? 'h4' : '')">
            <v @tap.native.stop.prevent="switchGuidePanel" class="h5">
                <v @tap.native.stop.prevent="emptyFunction">
                    <g lazyLoad externalClass="ih" mode="widthFix" :src="guideSrc"></g>
                    <button @tap.stop.prevent="goToSetting" class="b-" style="width: 512rpx">去设置</button>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import cd from '../../d/p/a';
import g from '../../e/bz/d';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
require('../../n/bh/a');
var i = 'feedsMinaSub';
(0, t.p)({
    p: {
        triggerSubscribe: [2, false],
        guideSrc: [0, (0, t.u)('wx/4b87')],
        unAuthGuideSrc: [0, t.cy.NEW],
        unAuthGuideTitle: [0, '点击「允许」，以后不再询问'],
        templateName: [0, i],
        checkTemplate: [4, []],
        checkType: [1, 1],
        scene: [0, 'follow']
    },
    d: {
        SUBSCRIBE_GIF_MAP: t.cy,
        showSubscribeGuidePanel: false
    },
    templateList: [],
    subscribeComp: null,
    m: {
        emptyFunction() {},
        switchGuidePanel() {
            var e = !this.showSubscribeGuidePanel;
            this.t('changeSubscribeGuide', {
                showSubscribeGuide: e
            });
            this.s({
                showSubscribeGuidePanel: e
            });
            if (e && this.templateName === i) {
                this.$impr({
                    page_el_sn: t.dG.resubscribeGuidePanelBlock
                });
            }
        },
        handleSubscribeInfo(e) {
            var i = (0, t.g)(e);
            var { templateList: a } = i;
            this.templateList = a;
            this.t('subscribeInfo', i);
        },
        vl: (0, t._)(function (e) {
            if (void 0 === e) {
                e = {};
            }
            var that = this;
            var a = false;
            return (0, t.d)(
                function () {
                    if ((0, t.aE)(e)) {
                        return (0, t.A)(t.F, function (t) {
                            e = t.itemSettings;
                        });
                    }
                },
                function () {
                    var { checkTemplate: s, checkType: c } = that;
                    if (s.length) {
                        a = 1 === c ? s.every((i) => (0, t.fF)(e[i])) : s.some((i) => (0, t.fF)(e[i]));
                    } else {
                        if (0 === (that.templateList || []).length) {
                            return that.$infoByBatch({
                                msg: 'templateList is empty'
                            });
                        }
                        var u = that.templateList.map((e) => e.templateId);
                        a = u.every((i) => (0, t.fF)(e[i]));
                    }
                    return a;
                }
            );
        }),
        o2: (0, t._)(function (a) {
            var s = false;
            var that = this;
            var { action: u, statusMap: l, allAuth: r } = (0, t.g)(a);
            var n = ['error', 'allAuthReject', 'allAuth', 'mainSwitchOff'];
            return (0, t.d)(
                function () {
                    if (n.includes(u)) {
                        if ('error' === u && that.templateName === i) {
                            t.aR.dispatch((0, t.bo)(true));
                            t.aR.dispatch((0, t.bp)(t.cl.ACCEPT));
                            that.t('updateLockSubStatus', {
                                action: u
                            });
                        }
                        return (0, t.f)(that.vl(), function (e) {
                            if ('allAuthReject' === u || !e) {
                                that.showSubscribeGuidePanel || that.switchGuidePanel();
                                return void (s = true);
                            }
                            that.t('onSubscribeChange', {
                                isFollow: true
                            });
                            s = true;
                        });
                    }
                },
                function (a) {
                    return s
                        ? a
                        : (function () {
                              if ('success' === u && !r) {
                                  (0, t.by)();
                                  if (!that.templateList) {
                                      return;
                                  }
                                  return (0, t.f)((0, t.F)(that.templateList), function (a) {
                                      var { allAuth: s, allAccept: u, allReject: r, startActivityAllAccept: n, itemSettings: o } = a;
                                      return (0, t.f)(that.vl(o), function (a) {
                                          that.$click({
                                              page_el_sn: t.dG.accept,
                                              extParams: e(
                                                  {
                                                      scene: that.scene,
                                                      is_show: true,
                                                      all_auth: s,
                                                      all_accept: u,
                                                      all_reject: r,
                                                      templateLen: that.templateList.length
                                                  },
                                                  l
                                              )
                                          });
                                          if (that.templateName === i) {
                                              (0, t.K)({
                                                  type: 'captain_subscribe_message',
                                                  tags: {
                                                      allAuth: s,
                                                      allReject: r,
                                                      allAccept: u
                                                  }
                                              });
                                          }
                                          if (!s) {
                                              var o = that.getSubscribeMsgComp();
                                              if (o) {
                                                  o.resetTemplateCnt();
                                              }
                                              return that.$showToast({
                                                  title: '订阅失败'
                                              });
                                          }
                                          if (that.templateName === i) {
                                              t.aR.dispatch((0, t.bo)(true));
                                              t.aR.dispatch((0, t.bp)(n ? t.cl.ACCEPT : t.cl.REJECT));
                                          }
                                          if (!a) {
                                              return that.$showToast({
                                                  title: '订阅失败'
                                              });
                                          }
                                          that.t('updateLockSubStatus', {
                                              isFollow: true
                                          });
                                      });
                                  });
                              }
                          })();
                }
            );
        }),
        getSubscribeMsgComp() {
            this.subscribeComp || (this.subscribeComp = this.zpSelectComponent('#subscribeGuideV2'));
            return this.subscribeComp;
        },
        goToSetting() {
            t.w.openSetting();
        }
    }
});
</script>
<style>
.zy {
    align-items: center;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: center;
    left: 0;
    opacity: 0;
    position: fixed;
    top: 0;
    transition: opacity 0.3s;
    visibility: hidden;
    width: 100%;
    z-index: 999999;
}
.zy.h4 {
    opacity: 1;
    visibility: visible;
}
.zy .h5 {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: center;
    width: 100%;
}
.zy .h5 .b- {
    background: #07c160;
    border-radius: 4px;
    color: #fff;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 24rpx;
    text-align: center;
    width: 520rpx;
}
.zy .h5 .ih {
    width: 512rpx;
}
</style>
