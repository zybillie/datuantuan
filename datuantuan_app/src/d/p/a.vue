<template>
    <view>
        <v @tap.native="nf" class="p-" v-if="showSubscribeGuide">
            <v class="s5">{{ title }}</v>
            <a :externalStyle="' height: ' + alertHeightRpx + 'rpx'" mode="heightFix" :src="imgSrc" vClass="a0p" v-if="imgSrc"></a>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
require('../../n/bh/a');
var { platform: s } = (0, t.b4)();
var i = 'android' === s;
var a = (0, t.H)();
var { store: n = {} } = getApp();
var {
    main: { systemInfo: c }
} = n.getState && n.getState();
var r = a.navBarHeight;
var u = {};
(0, t.p)({
    p: {
        imgSrc: [0, ''],
        templateName: [
            0,
            '',
            (0, t._)(function (e, s) {
                var that = this;
                return (0, t.D)(function () {
                    if (e !== s && '' !== e && '0' === that.useExternal) {
                        return (0, t.f)(t.cA.getInstance(), function (s) {
                            var a = (0, t.k)((s = s || {}), 'templateVoMap.' + e) || [];
                            that.templateList = a;
                            that.resetCanSubscribeInfo();
                        });
                    }
                });
            })
        ],
        trigger: [
            2,
            false,
            function (e, t) {
                if (e !== t) {
                    this.subscribe();
                }
            }
        ],
        useExternal: [0, ''],
        scene: [0, ''],
        bizData: [3, {}],
        onShowUpdateSettings: [2, false],
        title: [0, ''],
        followTemplateData: [
            3,
            {},
            function (s) {
                if (!(0, t.aE)(s)) {
                    var { subscribeInfo: i = {}, templateList: a = [], templateName: n } = s;
                    this.s({
                        templateName: n
                    });
                    this.templateList = a;
                    var { canUseRequestSubscribeFunc: c, itemSettings: r } = i;
                    this.canUseRequestSubscribeFunc = c;
                    this.t(
                        'subscribeInfo',
                        e(
                            e({}, i),
                            {},
                            {
                                templateList: this.templateList
                            }
                        )
                    );
                    this.ne(this.templateList, r);
                }
            }
        ]
    },
    templateList: [],
    showingSubscribeMessage: false,
    canUseRequestSubscribeFunc: false,
    isAppHide: false,
    lifetimes: {
        created() {
            this.templateList = [];
            this.showingSubscribeMessage = false;
            this.isAppHide = false;
        },
        attached() {
            if (this.onShowUpdateSettings) {
                this.onAppHide = this.onAppHide.bind(this);
                if (uni.canIUse('onAppHide')) {
                    uni.onAppHide(this.onAppHide);
                }
            }
        },
        detached() {
            if (this.onShowUpdateSettings && uni.canIUse('offAppHide')) {
                uni.offAppHide(this.onAppHide);
            }
        }
    },
    pageLifetimes: {
        show() {
            if (this.isAppHide && this.onShowUpdateSettings) {
                this.resetCanSubscribeInfo();
                this.isAppHide = false;
            }
        }
    },
    d: {
        amountAlertHeight: 784,
        alertHeightRpx: 354,
        showSubscribeGuide: false
    },
    m: {
        onAppHide() {
            this.isAppHide = true;
        },
        resetCanSubscribeInfo: (0, t._)(function () {
            var that = this;
            if (!that.templateList.length) {
                var { templateName: i, scene: a } = that;
                return that.$infoByBatch({
                    msg: 'resetCanSubscribeInfo templateList empty for ' + i + ',scene ' + a
                });
            }
            return (0, t.f)((0, t.F)(that.templateList), function (t) {
                var { canUseRequestSubscribeFunc: i, itemSettings: a } = t;
                that.canUseRequestSubscribeFunc = i;
                that.t(
                    'subscribeInfo',
                    e(
                        e({}, t),
                        {},
                        {
                            templateList: that.templateList
                        }
                    )
                );
                that.ne(that.templateList, a);
            });
        }),
        ne(e, s) {
            var a = e.filter((e) => !s[e.templateId]).length;
            var n = 640;
            if (this.imgSrc === t.cy.NEW) {
                n = 577;
            }
            var u = (0, t.I)(n + (i ? 125 : 114) * a);
            var b = c.windowHeight - u - r;
            var o = (0, t.ab)(b);
            var p = 333;
            if (this.imgSrc === t.cy.NEW) {
                p = 382;
            }
            o = o > p ? p : o;
            this.s({
                alertHeightRpx: o
            });
        },
        nf() {
            this.s({
                showSubscribeGuide: false
            });
            this.t('changeSubscribeGuide', {
                showSubscribeGuide: false
            });
        },
        resetTemplateCnt() {
            if (this.templateList.length) {
                this.templateList.forEach((e) => {
                    var { templateId: t = '' } = e;
                    if (t) {
                        u[t] = 0;
                    }
                });
            }
        },
        subscribe: (0, t._)(function () {
            var that = this;
            var { templateName: i, scene: a, bizData: n = {} } = that;
            var c = '';
            if (0 === that.templateList.length) {
                c = 'subscribe empty templateList';
            }
            if (that.showingSubscribeMessage) {
                c = 'subscribe showingSubscribeMessage';
            }
            that.canUseRequestSubscribeFunc || (c = 'not support canUseRequestSubscribeFunc');
            return (0, t.f)((0, t.F)(that.templateList), function (r) {
                var { mainSwitch: b } = r;
                return b
                    ? c
                        ? (that.$infoByBatch({
                              msg: c + ' for ' + i + ',scene ' + a
                          }),
                          that.t('subscribe', {
                              action: 'error'
                          }))
                        : ((that.showingSubscribeMessage = true),
                          that.templateList.forEach((e) => {
                              var { templateId: t = '' } = e;
                              if (t) {
                                  u[t] = u[t] ? ++u[t] : 1;
                              }
                          }),
                          void (0, t.cz)(
                              e(
                                  e(
                                      {
                                          templateList: that.templateList,
                                          scene: a
                                      },
                                      n
                                  ),
                                  {},
                                  {
                                      onCheckSubscribeAllow: (e) => {
                                          var { allAuth: t } = e;
                                          var i = that.templateList.filter((e) => {
                                              var { templateId: t = '' } = e;
                                              return 1 === u[t];
                                          }).length;
                                          if (!t && i >= 1) {
                                              that.s({
                                                  showSubscribeGuide: true
                                              });
                                              that.t('changeSubscribeGuide', {
                                                  showSubscribeGuide: true
                                              });
                                          }
                                          if (t) {
                                              that.t('subscribe', {
                                                  action: 'allAuth'
                                              });
                                          }
                                      },
                                      onBeforeCheckReject: () => {
                                          that.t('subscribe', {
                                              action: 'allAuthReject'
                                          });
                                      },
                                      onAcceptSuccess: () => {
                                          that.t('subscribe', {
                                              action: 'allAccept'
                                          });
                                      },
                                      onSuccess: (t) => {
                                          that.t(
                                              'subscribe',
                                              e(
                                                  {
                                                      action: 'success'
                                                  },
                                                  t
                                              )
                                          );
                                      },
                                      onComplete: () => {
                                          that.showingSubscribeMessage = false;
                                          that.t('subscribe', {
                                              action: 'complete'
                                          });
                                          if (that.showSubscribeGuide) {
                                              that.s({
                                                  showSubscribeGuide: false
                                              });
                                              that.t('changeSubscribeGuide', {
                                                  showSubscribeGuide: false
                                              });
                                          }
                                      },
                                      onAbort: () => {
                                          that.showingSubscribeMessage = false;
                                          that.t('subscribe', {
                                              action: 'abort'
                                          });
                                      }
                                  }
                              )
                          ))
                    : that.t('subscribe', {
                          action: 'mainSwitchOff'
                      });
            });
        })
    }
});
</script>
<style></style>
